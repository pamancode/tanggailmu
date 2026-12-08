//! Modul Sinkron: menggabungkan progres dari perangkat dengan yang tersimpan di server.
//!
//! Cara kerja (offline dulu, sinkron belakangan):
//!   - Aplikasi mengirim SEMUA profil, progres, dan lencana miliknya.
//!   - Server menggabungkan: bintang/skor/jumlah main diambil yang TERBAIK, lencana digabung,
//!     profil diambil versi yang paling baru diubah. Tidak ada progres yang hilang.
//!   - Server mengembalikan keadaan lengkap akun, lalu aplikasi menyimpannya.

use std::collections::HashSet;

use axum::{extract::State, routing::post, Json, Router};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

use super::akun::AkunMasuk;
use crate::{app::AppState, shared::error::{AppError, AppResult}};

pub fn router() -> Router<AppState> {
    Router::new().route("/", post(sinkron))
}

#[derive(Deserialize, Serialize, sqlx::FromRow)]
#[serde(rename_all = "camelCase")]
pub struct Profil {
    id: Uuid,
    nama: String,
    avatar: String,
    warna: String,
    dibuat: i64,
    diubah: i64,
}

#[derive(Deserialize, Serialize, sqlx::FromRow)]
#[serde(rename_all = "camelCase")]
pub struct Progres {
    profil_id: Uuid,
    kunci: String,
    jenis: String,
    bintang: i32,
    skor: i32,
    total: i32,
    jumlah_main: i32,
    terakhir: i64,
}

#[derive(Deserialize, Serialize, sqlx::FromRow)]
#[serde(rename_all = "camelCase")]
pub struct Lencana {
    profil_id: Uuid,
    lencana_id: String,
    didapat: i64,
}

#[derive(Deserialize, Serialize)]
pub struct Data {
    #[serde(default)]
    profil: Vec<Profil>,
    /// ID profil yang dihapus di perangkat (ikut dihapus di server).
    #[serde(default)]
    hapus: Vec<Uuid>,
    #[serde(default)]
    progres: Vec<Progres>,
    #[serde(default)]
    lencana: Vec<Lencana>,
}

fn periksa(d: &Data) -> AppResult<()> {
    let tolak = |m: &str| Err(AppError::BadRequest(m.into()));
    if d.profil.len() > 50 || d.hapus.len() > 200 || d.progres.len() > 20_000 || d.lencana.len() > 5_000 {
        return tolak("Data terlalu banyak.");
    }
    for p in &d.profil {
        let n = p.nama.trim().chars().count();
        if n == 0 || n > 20 || p.avatar.chars().count() > 16 || p.warna.len() > 32 {
            return tolak("Data profil tidak valid.");
        }
    }
    for p in &d.progres {
        if p.kunci.is_empty() || p.kunci.len() > 200 || !matches!(p.jenis.as_str(), "pelajaran" | "permainan") || !(0..=5).contains(&p.bintang) || p.skor < 0 || p.total < 0 || p.total > 1000 || p.jumlah_main < 0 {
            return tolak("Data progres tidak valid.");
        }
    }
    if d.lencana.iter().any(|l| l.lencana_id.is_empty() || l.lencana_id.len() > 200) {
        return tolak("Data lencana tidak valid.");
    }
    Ok(())
}

async fn sinkron(State(s): State<AppState>, akun: AkunMasuk, Json(d): Json<Data>) -> AppResult<Json<Data>> {
    periksa(&d)?;
    let mut tx = s.db.begin().await?;

    sqlx::query("DELETE FROM profil WHERE akun_id = $1 AND id = ANY($2)").bind(akun.id).bind(&d.hapus).execute(&mut *tx).await?;

    let dihapus: HashSet<Uuid> = d.hapus.iter().copied().collect();
    for p in d.profil.iter().filter(|p| !dihapus.contains(&p.id)) {
        // Versi yang paling baru diubah yang menang. Profil milik akun lain tidak akan tersentuh.
        sqlx::query(
            "INSERT INTO profil (id, akun_id, nama, avatar, warna, dibuat, diubah) VALUES ($1, $2, $3, $4, $5, $6, $7)
             ON CONFLICT (id) DO UPDATE SET nama = EXCLUDED.nama, avatar = EXCLUDED.avatar, warna = EXCLUDED.warna, diubah = EXCLUDED.diubah
             WHERE profil.akun_id = EXCLUDED.akun_id AND EXCLUDED.diubah > profil.diubah",
        )
        .bind(p.id)
        .bind(akun.id)
        .bind(p.nama.trim())
        .bind(&p.avatar)
        .bind(&p.warna)
        .bind(p.dibuat)
        .bind(p.diubah)
        .execute(&mut *tx)
        .await?;
    }

    // Hanya profil yang benar-benar milik akun ini yang boleh menerima progres.
    let milik: HashSet<Uuid> = sqlx::query_scalar::<_, Uuid>("SELECT id FROM profil WHERE akun_id = $1").bind(akun.id).fetch_all(&mut *tx).await?.into_iter().collect();

    let pr: Vec<&Progres> = d.progres.iter().filter(|p| milik.contains(&p.profil_id)).collect();
    if !pr.is_empty() {
        sqlx::query(
            "INSERT INTO progres (profil_id, kunci, jenis, bintang, skor, total, jumlah_main, terakhir)
             SELECT * FROM UNNEST($1::uuid[], $2::text[], $3::text[], $4::int[], $5::int[], $6::int[], $7::int[], $8::bigint[])
             ON CONFLICT (profil_id, kunci) DO UPDATE SET
               bintang = GREATEST(progres.bintang, EXCLUDED.bintang),
               skor = GREATEST(progres.skor, EXCLUDED.skor),
               jumlah_main = GREATEST(progres.jumlah_main, EXCLUDED.jumlah_main),
               total = CASE WHEN EXCLUDED.terakhir > progres.terakhir THEN EXCLUDED.total ELSE progres.total END,
               terakhir = GREATEST(progres.terakhir, EXCLUDED.terakhir)",
        )
        .bind(pr.iter().map(|p| p.profil_id).collect::<Vec<_>>())
        .bind(pr.iter().map(|p| p.kunci.clone()).collect::<Vec<_>>())
        .bind(pr.iter().map(|p| p.jenis.clone()).collect::<Vec<_>>())
        .bind(pr.iter().map(|p| p.bintang).collect::<Vec<_>>())
        .bind(pr.iter().map(|p| p.skor).collect::<Vec<_>>())
        .bind(pr.iter().map(|p| p.total).collect::<Vec<_>>())
        .bind(pr.iter().map(|p| p.jumlah_main).collect::<Vec<_>>())
        .bind(pr.iter().map(|p| p.terakhir).collect::<Vec<_>>())
        .execute(&mut *tx)
        .await?;
    }

    let le: Vec<&Lencana> = d.lencana.iter().filter(|l| milik.contains(&l.profil_id)).collect();
    if !le.is_empty() {
        sqlx::query(
            "INSERT INTO lencana (profil_id, lencana_id, didapat)
             SELECT * FROM UNNEST($1::uuid[], $2::text[], $3::bigint[])
             ON CONFLICT (profil_id, lencana_id) DO UPDATE SET didapat = LEAST(lencana.didapat, EXCLUDED.didapat)",
        )
        .bind(le.iter().map(|l| l.profil_id).collect::<Vec<_>>())
        .bind(le.iter().map(|l| l.lencana_id.clone()).collect::<Vec<_>>())
        .bind(le.iter().map(|l| l.didapat).collect::<Vec<_>>())
        .execute(&mut *tx)
        .await?;
    }

    let hasil = Data {
        profil: sqlx::query_as("SELECT id, nama, avatar, warna, dibuat, diubah FROM profil WHERE akun_id = $1 ORDER BY dibuat").bind(akun.id).fetch_all(&mut *tx).await?,
        hapus: vec![],
        progres: sqlx::query_as(
            "SELECT pr.profil_id, pr.kunci, pr.jenis, pr.bintang, pr.skor, pr.total, pr.jumlah_main, pr.terakhir
             FROM progres pr JOIN profil p ON p.id = pr.profil_id WHERE p.akun_id = $1",
        )
        .bind(akun.id)
        .fetch_all(&mut *tx)
        .await?,
        lencana: sqlx::query_as("SELECT l.profil_id, l.lencana_id, l.didapat FROM lencana l JOIN profil p ON p.id = l.profil_id WHERE p.akun_id = $1")
            .bind(akun.id)
            .fetch_all(&mut *tx)
            .await?,
    };
    tx.commit().await?;
    Ok(Json(hasil))
}
