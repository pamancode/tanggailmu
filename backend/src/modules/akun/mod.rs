//! Modul Akun: daftar & masuk dengan email + kata sandi, masuk dengan Google, keluar, hapus akun.
//!
//! Data yang disimpan hanya: email, hash kata sandi (atau ID Google), dan tanda "didaftarkan
//! orang tua untuk anak". Sesi memakai token acak; di database hanya tersimpan hash-nya.

mod google;
mod handler;
mod kata_sandi;
mod sesi;

use axum::{
    routing::{get, post},
    Router,
};

use crate::app::AppState;

/// Dipakai modul lain untuk halaman yang wajib masuk: `AkunMasuk { id, .. }`.
pub use sesi::AkunMasuk;

pub fn router() -> Router<AppState> {
    Router::new()
        .route("/konfigurasi", get(handler::konfigurasi))
        .route("/daftar", post(handler::daftar))
        .route("/masuk", post(handler::masuk))
        .route("/keluar", post(handler::keluar))
        .route("/saya", get(handler::saya).delete(handler::hapus_akun))
        .route("/google", get(google::mulai))
        .route("/google/kembali", get(google::kembali))
}
