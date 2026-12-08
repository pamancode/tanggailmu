// Mengubah soal acak dari bank soal menjadi bentuk sederhana untuk permainan cepat:
// satu pertanyaan bertulisan + pilihan bertulisan. Soal yang tidak cocok (mis. susun kata) dilewati.
import type { BankSoal, ResepSoal, Soal } from '@/features/katalog/tipe';
import { buatSoal } from '@/features/bank-soal/generator';
import { acakPilihan } from '@/features/bank-soal/susunLatihan';
import { pilihAcak } from '@/shared/lib/angka';

export interface SoalGame {
  id: string;
  tanya: string;
  gambar?: string;
  pilihan: string[];
  jawaban: number;
}

function ubah(s: Soal): SoalGame | null {
  const id = s.id ?? Math.random().toString(36);
  switch (s.jenis) {
    case 'pilihan-ganda':
      return { id, tanya: s.tanya, gambar: s.gambar, pilihan: s.pilihan.map(String), jawaban: s.jawaban };
    case 'dengar-pilih':
      return { id, tanya: s.suara, pilihan: s.pilihan.map(String), jawaban: s.jawaban };
    case 'pilih-gambar':
      return { id, tanya: s.kata ? `${s.tanya} "${s.kata}"` : s.tanya, pilihan: s.pilihan.map((p) => p.gambar), jawaban: s.jawaban };
    case 'hitung-benda': {
      const kanan = s.operasi ? ` ${s.operasi === '+' ? '+' : '−'} ${s.benda.repeat(s.kanan ?? 0)}` : '';
      return { id, tanya: `Ada berapa? ${s.benda.repeat(s.kiri)}${kanan}`, pilihan: s.pilihan.map(String), jawaban: s.jawaban };
    }
    default:
      return null;
  }
}

/** Ambil satu soal game acak yang belum pernah keluar di sesi ini. */
export function soalGameAcak(resep: ResepSoal[], bank: BankSoal | undefined, sudah: Set<string>): SoalGame | null {
  if (!resep.length) return null;
  for (let i = 0; i < 60; i++) {
    const mentah = buatSoal(pilihAcak(resep), bank ?? ({} as BankSoal));
    if (!mentah) continue;
    const g = ubah(acakPilihan(mentah));
    if (!g || g.pilihan.length < 2 || new Set(g.pilihan).size !== g.pilihan.length) continue;
    if (sudah.has(g.id) && i < 50) continue;
    sudah.add(g.id);
    return g;
  }
  return null;
}

const KUNCI_REKOR = 'tanggailmu-rekor';
export function bacaRekor(kunci: string): number {
  try { return JSON.parse(localStorage.getItem(KUNCI_REKOR) ?? '{}')[kunci] ?? 0; } catch { return 0; }
}
/** Simpan rekor lokal di perangkat (tidak dikirim ke mana pun). Mengembalikan true jika rekor baru. */
export function simpanRekor(kunci: string, skor: number): boolean {
  try {
    const semua = JSON.parse(localStorage.getItem(KUNCI_REKOR) ?? '{}');
    if (skor <= (semua[kunci] ?? 0)) return false;
    semua[kunci] = skor;
    localStorage.setItem(KUNCI_REKOR, JSON.stringify(semua));
    return true;
  } catch { return false; }
}
