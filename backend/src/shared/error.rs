use axum::{
    http::StatusCode,
    response::{IntoResponse, Response},
    Json,
};
use serde_json::json;

/// Error HTTP yang seragam. Pesannya ramah dan berbahasa Indonesia karena ditampilkan ke pengguna.
#[derive(Debug)]
pub enum AppError {
    BadRequest(String),
    Unauthorized(String),
    Conflict(String),
    TooManyRequests,
    Internal(String),
}

impl IntoResponse for AppError {
    fn into_response(self) -> Response {
        let (status, pesan) = match self {
            AppError::BadRequest(m) => (StatusCode::BAD_REQUEST, m),
            AppError::Unauthorized(m) => (StatusCode::UNAUTHORIZED, m),
            AppError::Conflict(m) => (StatusCode::CONFLICT, m),
            AppError::TooManyRequests => (StatusCode::TOO_MANY_REQUESTS, "Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi ya.".into()),
            AppError::Internal(m) => {
                tracing::error!("kesalahan server: {m}");
                (StatusCode::INTERNAL_SERVER_ERROR, "Maaf, server sedang bermasalah. Coba lagi nanti.".into())
            }
        };
        (status, Json(json!({ "pesan": pesan }))).into_response()
    }
}

impl From<sqlx::Error> for AppError {
    fn from(e: sqlx::Error) -> Self {
        AppError::Internal(e.to_string())
    }
}

pub type AppResult<T> = Result<T, AppError>;
