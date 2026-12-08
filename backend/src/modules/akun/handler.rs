//! Handler HTTP daftar / masuk / keluar / hapus akun.

use std::net::SocketAddr;

use axum::{
    extract::{ConnectInfo, State},
    http::HeaderMap,
    Json,
};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

use super::{kata_sandi, sesi, AkunMasuk};
use crate::{
    app::AppState,
    shared::{error::{AppError, AppResult}, waktu::sekarang},
};

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct InfoAkun {
    pub email: String,
    pub untuk_anak: bool,
    pub pakai_google: bool,
    pub pakai_kata_sandi: bool,
}

#[derive(Serialize)]
pub struct HasilMasuk {
    pub token: String,
    pub akun: InfoAkun,
}

#[derive(sqlx::FromRow)]
pub struct BarisAkun {
    pub id: Uuid,
    pub email: String,
    pub kata_sandi_hash: Option<String>,
    pub google_sub: Option<String>,
    pub untuk_anak: bool,
}

impl BarisAkun {
    pub fn info(&self) -> InfoAkun {
        InfoAkun {
            email: self.email.clone(),
            untuk_anak: self.untuk_anak,
            pakai_google: self.google_sub.is_some(),
            pakai_kata_sandi: self.kata_sandi_hash.is_some(),
        }
    }
}

pub const KOLOM_AKUN: &str = "id, email, kata_sandi_hash, google_sub, untuk_anak";

/// IP pengguna: dari Nginx (X-Real-IP) atau langsung dari koneksi.
fn alamat_ip(headers: &HeaderMap, koneksi: SocketAddr) -> String {
    headers.get("x-real-ip").and_then(|v| v.to_str().ok()).map(str::to_string).unwrap_or_else(|| koneksi.ip().to_string())
}

fn rapikan_email(email: &str) -> AppResult<String> {
    let email = email.trim().to_lowercase();
    let (lokal, domain) = email.split_once('@').unwrap_or(("", ""));
    if lokal.is_empty() || !domain.contains('.') || domain.starts_with('.') || domain.ends_with('.') || email.len() > 254 || email.contains(' ') {
        return Err(AppError::BadRequest("Alamat email belum benar. Contoh: nama@gmail.com".into()));
    }
    Ok(email)
}

pub async fn konfigurasi(State(s): State<AppState>) -> Json<serde_json::Value> {
    Json(serde_json::json!({ "google": s.config.google.is_some() }))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DataDaftar {
    email: String,
    kata_sandi: String,
    #[serde(default)]
    untuk_anak: bool,
}

pub async fn daftar(
    State(s): State<AppState>,
    ConnectInfo(koneksi): ConnectInfo<SocketAddr>,
    headers: HeaderMap,
    Json(d): Json<DataDaftar>,
) -> AppResult<Json<HasilMasuk>> {
    if !s.pembatas.boleh(&format!("daftar:{}", alamat_ip(&headers, koneksi))) {
        return Err(AppError::TooManyRequests);
    }
    let email = rapikan_email(&d.email)?;
    let panjang = d.kata_sandi.chars().count();
    if panjang < 8 {
        return Err(AppError::BadRequest("Kata sandi minimal 8 huruf/angka ya.".into()));
    }
    if panjang > 128 {
        return Err(AppError::BadRequest("Kata sandi terlalu panjang (maks. 128).".into()));
    }
    let sudah: Option<Uuid> = sqlx::query_scalar("SELECT id FROM akun WHERE email = $1").bind(&email).fetch_optional(&s.db).await?;
    if sudah.is_some() {
        return Err(AppError::Conflict("Email ini sudah terdaftar. Silakan pilih \"Masuk\".".into()));
    }
    let hash = kata_sandi::buat_hash(d.kata_sandi).await?;
    let akun: BarisAkun = sqlx::query_as(&format!(
        "INSERT INTO akun (id, email, kata_sandi_hash, untuk_anak, dibuat) VALUES ($1, $2, $3, $4, $5) RETURNING {KOLOM_AKUN}"
    ))
    .bind(Uuid::new_v4())
    .bind(&email)
    .bind(hash)
    .bind(d.untuk_anak)
    .bind(sekarang())
    .fetch_one(&s.db)
    .await
    .map_err(|e| match e {
        sqlx::Error::Database(ref d) if d.is_unique_violation() => AppError::Conflict("Email ini sudah terdaftar. Silakan pilih \"Masuk\".".into()),
        e => e.into(),
    })?;
    let token = sesi::buat(&s.db, akun.id).await?;
    tracing::info!("akun baru terdaftar");
    Ok(Json(HasilMasuk { token, akun: akun.info() }))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct DataMasuk {
    email: String,
    kata_sandi: String,
}

pub async fn masuk(
    State(s): State<AppState>,
    ConnectInfo(koneksi): ConnectInfo<SocketAddr>,
    headers: HeaderMap,
    Json(d): Json<DataMasuk>,
) -> AppResult<Json<HasilMasuk>> {
    let email = rapikan_email(&d.email)?;
    if !s.pembatas.boleh(&format!("masuk:{}:{email}", alamat_ip(&headers, koneksi))) {
        return Err(AppError::TooManyRequests);
    }
    let salah = || AppError::Unauthorized("Email atau kata sandi belum cocok. Coba periksa lagi ya.".into());
    let akun: Option<BarisAkun> = sqlx::query_as(&format!("SELECT {KOLOM_AKUN} FROM akun WHERE email = $1")).bind(&email).fetch_optional(&s.db).await?;
    let Some(akun) = akun else {
        // Tetap hitung hash agar waktu jawabnya sama (tidak membocorkan email mana yang terdaftar).
        let _ = kata_sandi::buat_hash(d.kata_sandi).await;
        return Err(salah());
    };
    let Some(hash) = akun.kata_sandi_hash.clone() else {
        return Err(AppError::Unauthorized("Akun ini dibuat dengan Google. Silakan tekan \"Masuk dengan Google\".".into()));
    };
    if !kata_sandi::cocok(d.kata_sandi, hash).await {
        return Err(salah());
    }
    let token = sesi::buat(&s.db, akun.id).await?;
    Ok(Json(HasilMasuk { token, akun: akun.info() }))
}

pub async fn saya(State(s): State<AppState>, akun: AkunMasuk) -> AppResult<Json<InfoAkun>> {
    let baris: BarisAkun = sqlx::query_as(&format!("SELECT {KOLOM_AKUN} FROM akun WHERE id = $1")).bind(akun.id).fetch_one(&s.db).await?;
    Ok(Json(baris.info()))
}

pub async fn keluar(State(s): State<AppState>, akun: AkunMasuk) -> AppResult<Json<serde_json::Value>> {
    sqlx::query("DELETE FROM sesi WHERE token_hash = $1").bind(&akun.token_hash).execute(&s.db).await?;
    Ok(Json(serde_json::json!({ "ok": true })))
}

/// Menghapus akun beserta SEMUA profil, progres, lencana, dan sesinya (ON DELETE CASCADE).
pub async fn hapus_akun(State(s): State<AppState>, akun: AkunMasuk) -> AppResult<Json<serde_json::Value>> {
    sqlx::query("DELETE FROM akun WHERE id = $1").bind(akun.id).execute(&s.db).await?;
    tracing::info!("satu akun dihapus oleh pemiliknya");
    Ok(Json(serde_json::json!({ "ok": true })))
}
