//! Tangga Ilmu — server akun & sinkron progres.
//!
//! Arsitektur: modular monolith. Setiap modul di `modules/` punya logika dan HTTP handler
//! sendiri, lalu dirangkai menjadi satu aplikasi di `app.rs`.
//! Aplikasi web tetap berjalan penuh tanpa server ini (mode offline); server hanya dipakai
//! jika pengguna memilih masuk ke akun agar progresnya tersimpan & ikut pindah perangkat.

mod app;
mod config;
mod modules;
mod shared;

use std::time::Duration;

use config::Config;
use sqlx::postgres::PgPoolOptions;

#[tokio::main]
async fn main() {
    // `tangga-ilmu healthcheck` dipakai oleh HEALTHCHECK Docker (image tidak punya curl).
    if std::env::args().nth(1).as_deref() == Some("healthcheck") {
        std::process::exit(shared::healthcheck::run());
    }

    tracing_subscriber::fmt()
        .with_env_filter(
            tracing_subscriber::EnvFilter::try_from_default_env().unwrap_or_else(|_| "tangga_ilmu=info,tower_http=warn".into()),
        )
        .init();

    let config = Config::from_env();

    // Tunggu database siap (saat semua container baru dinyalakan bersamaan).
    let mut percobaan = 0;
    let db = loop {
        match PgPoolOptions::new().max_connections(20).acquire_timeout(Duration::from_secs(5)).connect(&config.database_url).await {
            Ok(db) => break db,
            Err(e) if percobaan < 30 => {
                percobaan += 1;
                tracing::warn!("menunggu database… ({e})");
                tokio::time::sleep(Duration::from_secs(2)).await;
            }
            Err(e) => panic!("tidak bisa tersambung ke database: {e}"),
        }
    };
    sqlx::migrate!("./migrations").run(&db).await.expect("gagal menjalankan migrasi database");
    tracing::info!(google = config.google.is_some(), "database siap");

    let addr = config.addr();
    let router = app::build(config, db);
    let listener = tokio::net::TcpListener::bind(addr).await.expect("gagal membuka port");
    tracing::info!("server Tangga Ilmu berjalan di http://{addr}");

    axum::serve(listener, router.into_make_service_with_connect_info::<std::net::SocketAddr>())
        .with_graceful_shutdown(shared::shutdown::signal())
        .await
        .expect("server berhenti dengan error");
}
