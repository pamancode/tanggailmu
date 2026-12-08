//! Validasi konten saat startup: server menolak jalan jika konten rusak,
//! sehingga kesalahan penulis materi ketahuan sejak awal.

use std::collections::HashSet;

use super::domain::Level;

pub fn validate(levels: &[Level]) -> Result<(), String> {
    let mut errors = Vec::new();
    let mut ids = HashSet::new();

    let mut unique = |id: &str, errors: &mut Vec<String>| {
        if id.trim().is_empty() {
            errors.push("ditemukan id kosong".into());
        } else if !ids.insert(id.to_string()) {
            errors.push(format!("id duplikat: {id}"));
        }
    };

    for level in levels {
        unique(&level.id, &mut errors);
        for subject in &level.subjects {
            unique(&subject.id, &mut errors);
            for lesson in &subject.lessons {
                unique(&lesson.id, &mut errors);
                if lesson.blocks.is_empty() {
                    errors.push(format!("{}: materi tidak punya isi", lesson.id));
                }
                for (i, q) in lesson.quiz.iter().enumerate() {
                    if q.options.len() < 2 {
                        errors.push(format!("{} soal #{}: minimal 2 pilihan", lesson.id, i + 1));
                    }
                    if q.answer >= q.options.len() {
                        errors.push(format!("{} soal #{}: indeks jawaban di luar pilihan", lesson.id, i + 1));
                    }
                }
            }
        }
    }

    if errors.is_empty() {
        Ok(())
    } else {
        Err(format!("konten tidak valid:\n  - {}", errors.join("\n  - ")))
    }
}
