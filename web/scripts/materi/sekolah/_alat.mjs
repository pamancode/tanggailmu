// Alat bersama untuk menulis data kelas (sekolah/*.mjs). File berawalan "_" tidak dibangun sebagai kelas.
import fs from 'node:fs';
import path from 'node:path';
import { bacaInggris } from '../lafal-inggris.mjs';

const DATA = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'data');
export const bankSD = JSON.parse(fs.readFileSync(path.join(DATA, 'bank-sd-dasar.json'), 'utf8'));
export const permainanSD = JSON.parse(fs.readFileSync(path.join(DATA, 'permainan-sd.json'), 'utf8')).permainan;
export const bankDasar = { kata: bankSD.kata, benda: bankSD.benda, nama: bankSD.nama, barang: bankSD.barang, kalimat: bankSD.kalimat };

// ---- Langkah materi
export const t = (isi, judul) => (judul ? { jenis: 'teks', judul, isi } : { jenis: 'teks', isi });
export const c = (judul, isi) => ({ jenis: 'contoh', judul, isi });
export const d = (judul, butir) => ({ jenis: 'daftar', judul, butir });
export const tp = (isi) => ({ jenis: 'tips', isi });
export const kt = (kata, suku, gambar) => ({ jenis: 'kata', kata, suku, gambar });
export const kl = (kalimat, gambar) => ({ jenis: 'kalimat', kalimat, ...(gambar ? { gambar } : {}) });
export const ka = (angka, benda) => ({ jenis: 'kartu-angka', angka, benda });
export const hb = (benda, kiri, operasi, kanan) => ({ jenis: 'hitung-benda', benda, kiri, operasi, kanan });
export const nt = (angka) => ({ jenis: 'nilai-tempat', angka });

// ---- Resep soal acak
/** Pernyataan benar/salah. Setiap daftar minimal 4 butir. */
export const P = (topik, benar, salah) => ({ jenis: 'pernyataan', topik, benar, salah });
/** Tabel pasangan [a, b]. tanyaB memakai {a}; tanyaA (opsional) memakai {b}. */
export const T = (baris, tanyaB, tanyaA) => ({ jenis: 'tabel', baris, tanyaB, ...(tanyaA ? { tanyaA } : {}) });
/** Sikap baik/tidak baik → dua resep: pernyataan + tabel penggolongan. */
export const SIKAP = (topik, baik, buruk) => [
  P(topik, baik, buruk),
  T([...baik.map((x) => [x, 'sikap yang baik']), ...buruk.map((x) => [x, 'sikap yang tidak baik'])], ['"{a}" termasuk…']),
];

/** Frasa bahasa Inggris + cara baca otomatis dari kamus lafal (gagal jika ada kata yang belum ada di kamus). */
export function en(asing, arti) {
  const { baca, kurang } = bacaInggris(asing);
  if (kurang) throw new Error(`lafal Inggris belum ada untuk kata "${kurang}" (dari "${asing}") — tambahkan di lafal-inggris.mjs`);
  return { jenis: 'frasa', asing, baca, arti, lang: 'en-US' };
}
/** Tabel bahasa asing: soal tidak dibacakan suara bahasa Indonesia. */
export const TA = (baris, tanyaB, tanyaA) => ({ ...T(baris, tanyaB, tanyaA), tanpaSuara: true });
