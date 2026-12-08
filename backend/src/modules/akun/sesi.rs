//! Token sesi: 32 byte acak (dikirim ke aplikasi), di database hanya disimpan SHA-256-nya.
//! Jadi walaupun database bocor, token tidak bisa dipakai.

use axum::{extract::FromRequestParts, http::request::Parts};
use base64::{engine::general_purpose::URL_SAFE_NO_PAD, Engine};
use rand::RngCore;
use sha2::{Digest, Sha256};
use sqlx::PgPool;
use uuid::Uuid;

use crate::{
    app::AppState,
    shared::{error::{AppError, AppResult}, waktu::sekarang},
};

/// Sesi berlaku 180 hari (diperpanjang tidak otomatis; cukup masuk lagi).
const MASA_SESI_MS: i64 = 180 * 24 * 60 * 60 * 1000;

pub fn hash_token(token: &str) -> Vec<u8> {
    Sha256::digest(token.as_bytes()).to_vec()
}

pub async fn buat(db: &PgPool, akun_id: Uuid) -> AppResult<String> {
    let mut acak = [0u8; 32];
    rand::rngs::OsRng.fill_bytes(&mut acak);
    let token = URL_SAFE_NO_PAD.encode(acak);
    let kini = sekarang();
    sqlx::query("INSERT INTO sesi (token_hash, akun_id, dibuat, kedaluwarsa) VALUES ($1, $2, $3, $4)")
        .bind(hash_token(&token))
        .bind(akun_id)
        .bind(kini)
        .bind(kini + MASA_SESI_MS)
        .execute(db)
        .await?;
    // Sesekali bersihkan sesi yang sudah kedaluwarsa.
    sqlx::query("DELETE FROM sesi WHERE kedaluwarsa < $1").bind(kini).execute(db).await?;
    Ok(token)
}

/// Extractor: handler yang memakai `AkunMasuk` otomatis menolak permintaan tanpa sesi yang sah.
pub struct AkunMasuk {
    pub id: Uuid,
    pub token_hash: Vec<u8>,
}

impl FromRequestParts<AppState> for AkunMasuk {
    type Rejection = AppError;

    async fn from_request_parts(parts: &mut Parts, state: &AppState) -> Result<Self, Self::Rejection> {
        let belum = || AppError::Unauthorized("Sesi berakhir. Silakan masuk lagi.".into());
        let token = parts
            .headers
            .get(axum::http::header::AUTHORIZATION)
            .and_then(|v| v.to_str().ok())
            .and_then(|v| v.strip_prefix("Bearer "))
            .ok_or_else(belum)?;
        let token_hash = hash_token(token);
        let id: Option<Uuid> = sqlx::query_scalar("SELECT akun_id FROM sesi WHERE token_hash = $1 AND kedaluwarsa > $2")
            .bind(&token_hash)
            .bind(sekarang())
            .fetch_optional(&state.db)
            .await?;
        Ok(AkunMasuk { id: id.ok_or_else(belum)?, token_hash })
    }
}
