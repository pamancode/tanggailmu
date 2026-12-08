//! Endpoint HTTP modul katalog (di-mount pada /api/v1/catalog).

use std::sync::Arc;

use axum::{
    extract::{Path, Query, State},
    routing::get,
    Json, Router,
};
use serde::Deserialize;

use super::{
    domain::{Level, LessonDetail, LevelSummary, SearchHit},
    service::CatalogService,
};
use crate::shared::error::{AppError, AppResult};

pub fn router(service: Arc<CatalogService>) -> Router {
    Router::new()
        .route("/levels", get(list_levels))
        .route("/levels/{id}", get(get_level))
        .route("/lessons/{id}", get(get_lesson))
        .route("/search", get(search))
        .with_state(service)
}

async fn list_levels(State(svc): State<Arc<CatalogService>>) -> Json<Vec<LevelSummary>> {
    Json(svc.list_levels())
}

async fn get_level(
    State(svc): State<Arc<CatalogService>>,
    Path(id): Path<String>,
) -> AppResult<Json<Level>> {
    svc.get_level(&id)
        .cloned()
        .map(Json)
        .ok_or_else(|| AppError::NotFound(format!("jenjang '{id}' tidak ditemukan")))
}

async fn get_lesson(
    State(svc): State<Arc<CatalogService>>,
    Path(id): Path<String>,
) -> AppResult<Json<LessonDetail>> {
    svc.get_lesson(&id)
        .map(Json)
        .ok_or_else(|| AppError::NotFound(format!("materi '{id}' tidak ditemukan")))
}

#[derive(Deserialize)]
struct SearchParams {
    q: String,
    limit: Option<usize>,
}

async fn search(
    State(svc): State<Arc<CatalogService>>,
    Query(params): Query<SearchParams>,
) -> AppResult<Json<Vec<SearchHit>>> {
    let q = params.q.trim();
    if q.chars().count() < 2 {
        return Err(AppError::BadRequest("kata kunci minimal 2 huruf".into()));
    }
    Ok(Json(svc.search(q, params.limit.unwrap_or(20).min(100))))
}
