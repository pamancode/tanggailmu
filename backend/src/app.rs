//! Komposisi aplikasi: state bersama + router setiap modul.
//! File web (PWA) disajikan oleh Nginx; server ini hanya melayani /api/v1.

use std::{sync::Arc, time::Duration};

use axum::Router;
use sqlx::PgPool;
use tower_http::{limit::RequestBodyLimitLayer, trace::TraceLayer};

use crate::{
    config::Config,
    modules::{akun, sinkron, system},
    shared::pembatas::Pembatas,
};

#[derive(Clone)]
pub struct AppState {
    pub db: PgPool,
    pub config: Arc<Config>,
    pub http: reqwest::Client,
    /// Maks. 10 percobaan masuk/daftar per menit per alamat IP + email.
    pub pembatas: Arc<Pembatas>,
}

pub fn build(config: Config, db: PgPool) -> Router {
    let state = AppState {
        db,
        config: Arc::new(config),
        http: reqwest::Client::builder().timeout(Duration::from_secs(10)).build().expect("klien HTTP"),
        pembatas: Arc::new(Pembatas::new(10, Duration::from_secs(60))),
    };
    let api = Router::new()
        .nest("/akun", akun::router())
        .nest("/sinkron", sinkron::router())
        .nest("/system", system::router());

    Router::new()
        .nest("/api/v1", api)
        .layer(RequestBodyLimitLayer::new(2 * 1024 * 1024)) // 2 MB cukup untuk progres
        .layer(TraceLayer::new_for_http())
        .with_state(state)
}
