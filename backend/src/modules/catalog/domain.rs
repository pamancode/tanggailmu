//! Model data konten. Bentuknya sama persis dengan file JSON di folder `content/`.

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Level {
    pub id: String,
    pub name: String,
    pub tagline: String,
    pub description: String,
    pub icon: String,
    pub color: String,
    pub order: u32,
    pub subjects: Vec<Subject>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Subject {
    pub id: String,
    pub name: String,
    pub icon: String,
    pub lessons: Vec<Lesson>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Lesson {
    pub id: String,
    pub title: String,
    pub summary: String,
    pub minutes: u32,
    pub blocks: Vec<Block>,
    #[serde(default)]
    pub quiz: Vec<Question>,
}

/// Blok isi materi. Sengaja berupa data terstruktur (bukan HTML) agar aman,
/// ringan, dan mudah dirender di web maupun aplikasi Android nanti.
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "type", rename_all = "lowercase", deny_unknown_fields)]
pub enum Block {
    Heading { text: String },
    Paragraph { text: String },
    List { items: Vec<String> },
    Tip { text: String },
    Example { title: String, text: String },
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Question {
    pub question: String,
    pub options: Vec<String>,
    /// Indeks jawaban benar di `options` (mulai dari 0).
    pub answer: usize,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub explanation: Option<String>,
}

// ---------- Proyeksi untuk respons API ----------

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct LevelSummary {
    pub id: String,
    pub name: String,
    pub tagline: String,
    pub description: String,
    pub icon: String,
    pub color: String,
    pub order: u32,
    pub subject_count: usize,
    pub lesson_count: usize,
}

impl From<&Level> for LevelSummary {
    fn from(l: &Level) -> Self {
        Self {
            id: l.id.clone(),
            name: l.name.clone(),
            tagline: l.tagline.clone(),
            description: l.description.clone(),
            icon: l.icon.clone(),
            color: l.color.clone(),
            order: l.order,
            subject_count: l.subjects.len(),
            lesson_count: l.subjects.iter().map(|s| s.lessons.len()).sum(),
        }
    }
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct LessonDetail {
    pub level_id: String,
    pub subject_id: String,
    pub lesson: Lesson,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SearchHit {
    pub level_id: String,
    pub level_name: String,
    pub subject_name: String,
    pub lesson_id: String,
    pub title: String,
    pub summary: String,
}
