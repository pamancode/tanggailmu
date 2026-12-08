//! Hash & verifikasi kata sandi dengan Argon2 (standar yang direkomendasikan saat ini).
//! Dijalankan di thread terpisah karena sengaja dibuat lambat agar sulit ditebak.

use argon2::{
    password_hash::{rand_core::OsRng, PasswordHash, PasswordHasher, PasswordVerifier, SaltString},
    Argon2,
};

use crate::shared::error::{AppError, AppResult};

pub async fn buat_hash(kata_sandi: String) -> AppResult<String> {
    tokio::task::spawn_blocking(move || {
        let garam = SaltString::generate(&mut OsRng);
        Argon2::default()
            .hash_password(kata_sandi.as_bytes(), &garam)
            .map(|h| h.to_string())
            .map_err(|e| AppError::Internal(format!("hash kata sandi: {e}")))
    })
    .await
    .map_err(|e| AppError::Internal(e.to_string()))?
}

pub async fn cocok(kata_sandi: String, hash: String) -> bool {
    tokio::task::spawn_blocking(move || {
        PasswordHash::new(&hash).map(|h| Argon2::default().verify_password(kata_sandi.as_bytes(), &h).is_ok()).unwrap_or(false)
    })
    .await
    .unwrap_or(false)
}
