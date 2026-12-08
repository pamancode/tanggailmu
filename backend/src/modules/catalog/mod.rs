//! Modul Katalog: jenjang → mata pelajaran → materi → kuis.
//!
//! API publik modul ini (yang boleh dipakai modul lain / app.rs):
//! `CatalogService`, `FileCatalogRepository`, `router`.

mod domain;
mod http;
mod repository;
mod service;
mod validation;

pub use http::router;
pub use repository::FileCatalogRepository;
pub use service::CatalogService;
