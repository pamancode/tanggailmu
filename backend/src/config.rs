use std::{env, net::SocketAddr};

/// Konfigurasi server dari environment variable (lihat .env.example di akar proyek).
#[derive(Debug, Clone)]
pub struct Config {
    pub host: String,
    pub port: u16,
    pub database_url: String,
    /// Alamat publik aplikasi, mis. http://localhost:9080 atau https://tanggailmu.id
    /// (dipakai untuk alamat kembali dari Google).
    pub public_url: String,
    /// Diisi dari Google Cloud Console. Kosong = tombol "Masuk dengan Google" disembunyikan.
    pub google: Option<GoogleConfig>,
}

#[derive(Debug, Clone)]
pub struct GoogleConfig {
    pub client_id: String,
    pub client_secret: String,
}

impl Config {
    pub fn from_env() -> Self {
        let isi = |k: &str| env::var(k).ok().map(|v| v.trim().to_string()).filter(|v| !v.is_empty());
        let google = match (isi("GOOGLE_CLIENT_ID"), isi("GOOGLE_CLIENT_SECRET")) {
            (Some(client_id), Some(client_secret)) => Some(GoogleConfig { client_id, client_secret }),
            _ => None,
        };
        Self {
            host: isi("HOST").unwrap_or_else(|| "0.0.0.0".into()),
            port: isi("PORT").and_then(|p| p.parse().ok()).unwrap_or(8080),
            database_url: isi("DATABASE_URL").expect("DATABASE_URL wajib diisi"),
            public_url: isi("PUBLIC_URL").unwrap_or_else(|| "http://localhost:9080".into()).trim_end_matches('/').to_string(),
            google,
        }
    }

    pub fn addr(&self) -> SocketAddr {
        format!("{}:{}", self.host, self.port).parse().expect("HOST/PORT tidak valid")
    }
}
