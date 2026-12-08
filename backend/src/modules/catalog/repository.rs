//! Sumber data katalog. Saat ini dari file JSON (cocok untuk offline & kontribusi
//! lewat Git). Nanti bisa diganti database tanpa mengubah service/handler.

use std::{fs, path::Path};

use super::{domain::Level, validation};

pub struct FileCatalogRepository {
    levels: Vec<Level>,
    /// Hash isi konten; berubah setiap ada perubahan materi.
    version: String,
}

impl FileCatalogRepository {
    pub fn load(dir: &Path) -> Result<Self, String> {
        let mut paths: Vec<_> = fs::read_dir(dir)
            .map_err(|e| format!("tidak bisa membaca folder: {e}"))?
            .filter_map(|e| e.ok().map(|e| e.path()))
            .filter(|p| p.extension().is_some_and(|ext| ext == "json"))
            .collect();
        paths.sort();

        let mut levels = Vec::with_capacity(paths.len());
        let mut hasher = Fnv1a::new();
        for path in &paths {
            let raw = fs::read(path).map_err(|e| format!("{}: {e}", path.display()))?;
            hasher.write(&raw);
            let level: Level =
                serde_json::from_slice(&raw).map_err(|e| format!("{}: {e}", path.display()))?;
            levels.push(level);
        }

        levels.sort_by_key(|l| l.order);
        validation::validate(&levels)?;

        Ok(Self { levels, version: format!("{:016x}", hasher.finish()) })
    }

    pub fn levels(&self) -> &[Level] {
        &self.levels
    }

    pub fn version(&self) -> &str {
        &self.version
    }
}

/// FNV-1a 64-bit: hash stabil antar build, cukup untuk penanda versi konten.
struct Fnv1a(u64);

impl Fnv1a {
    fn new() -> Self {
        Self(0xcbf29ce484222325)
    }
    fn write(&mut self, bytes: &[u8]) {
        for b in bytes {
            self.0 ^= *b as u64;
            self.0 = self.0.wrapping_mul(0x100000001b3);
        }
    }
    fn finish(&self) -> u64 {
        self.0
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// Memastikan seluruh konten di repo valid (ID unik, jawaban kuis benar, dll).
    #[test]
    fn repository_content_is_valid() {
        let dir = Path::new(env!("CARGO_MANIFEST_DIR")).join("content-draf");
        let repo = FileCatalogRepository::load(&dir).expect("konten harus valid");
        assert!(!repo.levels().is_empty());
    }
}
