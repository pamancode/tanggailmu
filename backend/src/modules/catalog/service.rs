//! Logika bisnis katalog. Handler HTTP hanya memanggil fungsi di sini.

use std::collections::HashMap;

use super::{
    domain::{Level, LessonDetail, LevelSummary, SearchHit},
    repository::FileCatalogRepository,
};

pub struct CatalogService {
    repo: FileCatalogRepository,
    /// lesson_id → (indeks level, indeks subject, indeks lesson)
    lesson_index: HashMap<String, (usize, usize, usize)>,
}

pub struct CatalogStats {
    pub levels: usize,
    pub lessons: usize,
}

impl CatalogService {
    pub fn new(repo: FileCatalogRepository) -> Self {
        let mut lesson_index = HashMap::new();
        for (li, level) in repo.levels().iter().enumerate() {
            for (si, subject) in level.subjects.iter().enumerate() {
                for (xi, lesson) in subject.lessons.iter().enumerate() {
                    lesson_index.insert(lesson.id.clone(), (li, si, xi));
                }
            }
        }
        Self { repo, lesson_index }
    }

    pub fn content_version(&self) -> &str {
        self.repo.version()
    }

    pub fn stats(&self) -> CatalogStats {
        CatalogStats { levels: self.repo.levels().len(), lessons: self.lesson_index.len() }
    }

    pub fn list_levels(&self) -> Vec<LevelSummary> {
        self.repo.levels().iter().map(LevelSummary::from).collect()
    }

    /// Satu jenjang lengkap (beserta seluruh materi) — dipakai frontend untuk
    /// mengunduh satu paket agar bisa dibaca offline.
    pub fn get_level(&self, id: &str) -> Option<&Level> {
        self.repo.levels().iter().find(|l| l.id == id)
    }

    pub fn get_lesson(&self, id: &str) -> Option<LessonDetail> {
        let &(li, si, xi) = self.lesson_index.get(id)?;
        let level = &self.repo.levels()[li];
        let subject = &level.subjects[si];
        Some(LessonDetail {
            level_id: level.id.clone(),
            subject_id: subject.id.clone(),
            lesson: subject.lessons[xi].clone(),
        })
    }

    pub fn search(&self, query: &str, limit: usize) -> Vec<SearchHit> {
        let q = query.to_lowercase();
        let mut hits = Vec::new();
        for level in self.repo.levels() {
            for subject in &level.subjects {
                for lesson in &subject.lessons {
                    let haystack =
                        format!("{} {} {}", lesson.title, lesson.summary, subject.name).to_lowercase();
                    if haystack.contains(&q) {
                        hits.push(SearchHit {
                            level_id: level.id.clone(),
                            level_name: level.name.clone(),
                            subject_name: subject.name.clone(),
                            lesson_id: lesson.id.clone(),
                            title: lesson.title.clone(),
                            summary: lesson.summary.clone(),
                        });
                        if hits.len() >= limit {
                            return hits;
                        }
                    }
                }
            }
        }
        hits
    }
}
