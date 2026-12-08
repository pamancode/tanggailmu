//! Pembatas percobaan sederhana (di memori) untuk mencegah tebak-tebakan kata sandi.

use std::{collections::HashMap, sync::Mutex, time::{Duration, Instant}};

pub struct Pembatas {
    batas: u32,
    jendela: Duration,
    catatan: Mutex<HashMap<String, (u32, Instant)>>,
}

impl Pembatas {
    pub fn new(batas: u32, jendela: Duration) -> Self {
        Self { batas, jendela, catatan: Mutex::new(HashMap::new()) }
    }

    /// true jika masih boleh mencoba.
    pub fn boleh(&self, kunci: &str) -> bool {
        let mut c = self.catatan.lock().unwrap();
        let kini = Instant::now();
        if c.len() > 10_000 {
            c.retain(|_, (_, mulai)| kini.duration_since(*mulai) < self.jendela);
        }
        let entri = c.entry(kunci.to_string()).or_insert((0, kini));
        if kini.duration_since(entri.1) >= self.jendela {
            *entri = (0, kini);
        }
        entri.0 += 1;
        entri.0 <= self.batas
    }
}
