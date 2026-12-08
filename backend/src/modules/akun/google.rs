//! Masuk dengan Google (OAuth 2.0 "authorization code" di sisi server).
//!
//! Aplikasi TIDAK memuat skrip Google apa pun: tombol "Masuk dengan Google" hanya membuka
//! /api/v1/akun/google → halaman Google → kembali ke /api/v1/akun/google/kembali.
//! Jadi Google tidak ikut "mengintip" aplikasi kecuali saat pengguna sendiri memilih masuk.

use axum::{
    extract::{Query, State},
    http::{header, HeaderMap, HeaderValue},
    response::{IntoResponse, Redirect, Response},
};
use base64::{engine::general_purpose::URL_SAFE_NO_PAD, Engine};
use rand::RngCore;
use serde::Deserialize;
use uuid::Uuid;

use super::{handler::{BarisAkun, KOLOM_AKUN}, sesi};
use crate::{app::AppState, shared::waktu::sekarang};

const KUKI: &str = "ti_google";
/// Alamat untuk kembali ke aplikasi Android (didaftarkan di AndroidManifest.xml).
const ALAMAT_APK: &str = "id.tanggailmu.app://masuk";

fn alamat_kembali(s: &AppState) -> String {
    format!("{}/api/v1/akun/google/kembali", s.config.public_url)
}

fn kuki(s: &AppState, isi: &str, umur: u32) -> HeaderValue {
    let aman = if s.config.public_url.starts_with("https://") { "; Secure" } else { "" };
    HeaderValue::from_str(&format!("{KUKI}={isi}; HttpOnly; SameSite=Lax; Path=/api/v1/akun/google; Max-Age={umur}{aman}")).unwrap()
}

/// Kembali ke aplikasi dengan pesan galat yang ramah.
fn gagal(s: &AppState, kode: &str) -> Response {
    gagal_ke(s, kode, false)
}

/// Seperti `gagal`, tetapi bisa kembali ke aplikasi Android (jika login dimulai dari APK).
fn gagal_ke(s: &AppState, kode: &str, ke_apk: bool) -> Response {
    let tujuan = if ke_apk { format!("{ALAMAT_APK}?galat={kode}") } else { format!("/akun?galat={kode}") };
    ([(header::SET_COOKIE, kuki(s, "", 0))], Redirect::to(&tujuan)).into_response()
}

#[derive(Deserialize)]
pub struct ParamMulai {
    #[serde(default)]
    anak: Option<String>,
    /// "1" = dimulai dari aplikasi Android: setelah selesai, kembali ke aplikasi.
    #[serde(default)]
    app: Option<String>,
}

pub async fn mulai(State(s): State<AppState>, Query(p): Query<ParamMulai>) -> Response {
    let Some(g) = &s.config.google else { return gagal(&s, "google-belum-diatur") };
    let mut acak = [0u8; 24];
    rand::rngs::OsRng.fill_bytes(&mut acak);
    // state = acak + penanda "untuk anak" (dipakai jika akun baru dibuat) + penanda "dari APK"
    let bendera = |x: &Option<String>| if x.as_deref() == Some("1") { 1 } else { 0 };
    let state = format!("{}.{}.{}", URL_SAFE_NO_PAD.encode(acak), bendera(&p.anak), bendera(&p.app));
    let mut url = url::Url::parse("https://accounts.google.com/o/oauth2/v2/auth").unwrap();
    url.query_pairs_mut()
        .append_pair("client_id", &g.client_id)
        .append_pair("redirect_uri", &alamat_kembali(&s))
        .append_pair("response_type", "code")
        .append_pair("scope", "openid email") // hanya email, tanpa nama/foto/kontak
        .append_pair("state", &state)
        .append_pair("prompt", "select_account");
    ([(header::SET_COOKIE, kuki(&s, &state, 600))], Redirect::to(url.as_str())).into_response()
}

#[derive(Deserialize)]
pub struct ParamKembali {
    code: Option<String>,
    state: Option<String>,
    error: Option<String>,
}

#[derive(Deserialize)]
struct JawabanToken {
    id_token: String,
}

#[derive(Deserialize)]
struct KlaimGoogle {
    sub: String,
    email: Option<String>,
    #[serde(default)]
    email_verified: bool,
    aud: String,
    iss: String,
}

pub async fn kembali(State(s): State<AppState>, headers: HeaderMap, Query(p): Query<ParamKembali>) -> Response {
    let Some(g) = s.config.google.clone() else { return gagal(&s, "google-belum-diatur") };
    // Penanda di state: "<acak>.<anak>.<apk>" (Google juga mengirim state saat pengguna membatalkan).
    let ke_apk = p.state.as_deref().and_then(|x| x.split('.').nth(2)) == Some("1");
    let gagal = |s: &AppState, kode: &str| gagal_ke(s, kode, ke_apk);
    if p.error.is_some() {
        return gagal(&s, "google-batal");
    }
    // Cegah pemalsuan: state di URL harus sama dengan yang kita simpan di kuki.
    let kuki_state = headers
        .get(header::COOKIE)
        .and_then(|v| v.to_str().ok())
        .and_then(|c| c.split(';').map(str::trim).find_map(|x| x.strip_prefix(&format!("{KUKI}="))))
        .map(str::to_string);
    let (Some(code), Some(state)) = (p.code, p.state) else { return gagal(&s, "google-gagal") };
    if kuki_state.as_deref() != Some(state.as_str()) {
        return gagal(&s, "google-gagal");
    }
    let untuk_anak = state.split('.').nth(1) == Some("1");

    // Tukar kode dengan ID token (langsung dari server Google lewat HTTPS).
    let jawaban = s
        .http
        .post("https://oauth2.googleapis.com/token")
        .form(&[
            ("code", code.as_str()),
            ("client_id", g.client_id.as_str()),
            ("client_secret", g.client_secret.as_str()),
            ("redirect_uri", alamat_kembali(&s).as_str()),
            ("grant_type", "authorization_code"),
        ])
        .send()
        .await;
    let token: JawabanToken = match jawaban {
        Ok(r) if r.status().is_success() => match r.json().await {
            Ok(t) => t,
            Err(_) => return gagal(&s, "google-gagal"),
        },
        Ok(r) => {
            tracing::warn!("google menolak penukaran kode: {}", r.status());
            return gagal(&s, "google-gagal");
        }
        Err(e) => {
            tracing::warn!("tidak bisa menghubungi google: {e}");
            return gagal(&s, "google-gagal");
        }
    };
    let Some(klaim) = token
        .id_token
        .split('.')
        .nth(1)
        .and_then(|b| URL_SAFE_NO_PAD.decode(b.trim_end_matches('=')).ok())
        .and_then(|b| serde_json::from_slice::<KlaimGoogle>(&b).ok())
    else {
        return gagal(&s, "google-gagal");
    };
    if klaim.aud != g.client_id || !matches!(klaim.iss.as_str(), "https://accounts.google.com" | "accounts.google.com") {
        return gagal(&s, "google-gagal");
    }
    let Some(email) = klaim.email.filter(|_| klaim.email_verified).map(|e| e.to_lowercase()) else {
        return gagal(&s, "google-email");
    };

    match akun_google(&s, &klaim.sub, &email, untuk_anak).await {
        Ok(akun_id) => match sesi::buat(&s.db, akun_id).await {
            Ok(t) => {
                let tujuan = if ke_apk { format!("{ALAMAT_APK}#token={t}") } else { format!("/akun/selesai#token={t}") };
                ([(header::SET_COOKIE, kuki(&s, "", 0))], Redirect::to(&tujuan)).into_response()
            }
            Err(_) => gagal(&s, "google-gagal"),
        },
        Err(e) => {
            tracing::error!("gagal menyimpan akun google: {e}");
            gagal(&s, "google-gagal")
        }
    }
}

/// Cari akun dari ID Google; jika belum ada, sambungkan ke akun ber-email sama atau buat akun baru.
async fn akun_google(s: &AppState, sub: &str, email: &str, untuk_anak: bool) -> Result<Uuid, sqlx::Error> {
    if let Some(id) = sqlx::query_scalar::<_, Uuid>("SELECT id FROM akun WHERE google_sub = $1").bind(sub).fetch_optional(&s.db).await? {
        return Ok(id);
    }
    let ada: Option<BarisAkun> = sqlx::query_as(&format!("SELECT {KOLOM_AKUN} FROM akun WHERE email = $1")).bind(email).fetch_optional(&s.db).await?;
    if let Some(akun) = ada {
        // Email sudah terdaftar manual. Google sudah membuktikan email ini milik pengguna,
        // jadi akun disambungkan ke Google. Demi keamanan, kata sandi lama & semua sesi lama
        // dihapus (siapa tahu email itu dulu didaftarkan orang lain tanpa izin).
        // Pengguna tetap bisa masuk lewat Google seterusnya.
        let mut tx = s.db.begin().await?;
        sqlx::query("UPDATE akun SET google_sub = $1, kata_sandi_hash = NULL WHERE id = $2").bind(sub).bind(akun.id).execute(&mut *tx).await?;
        sqlx::query("DELETE FROM sesi WHERE akun_id = $1").bind(akun.id).execute(&mut *tx).await?;
        tx.commit().await?;
        return Ok(akun.id);
    }
    let id = Uuid::new_v4();
    sqlx::query("INSERT INTO akun (id, email, google_sub, untuk_anak, dibuat) VALUES ($1, $2, $3, $4, $5)")
        .bind(id)
        .bind(email)
        .bind(sub)
        .bind(untuk_anak)
        .bind(sekarang())
        .execute(&s.db)
        .await?;
    tracing::info!("akun baru terdaftar lewat Google");
    Ok(id)
}
