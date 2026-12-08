//! Modul Sistem: health check (dipakai Docker) dan info versi.

use axum::{routing::get, Json, Router};

use crate::app::AppState;

pub fn router() -> Router<AppState> {
    Router::new()
        .route("/health", get(|| async { Json(serde_json::json!({ "status": "ok" })) }))
        .route("/info", get(|| async { Json(serde_json::json!({ "nama": "Tangga Ilmu", "versi": env!("CARGO_PKG_VERSION") })) }))
}
