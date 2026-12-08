// Daftar lencana dan syaratnya.
// Ada dua jenis:
//   1. Lencana umum (ditulis di sini), mis. "Langkah Pertama".
//   2. Lencana dari konten: mapel/bab yang punya "lencana" di _info.json →
//      didapat otomatis saat semua pelajarannya selesai (tanpa ubah kode).

import type { Progres } from '@/shared/db/db';
import { lencanaDariKonten, pelajaranDi, semuaPelajaran } from '@/features/katalog/konten';

export interface Lencana {
  id: string;
  nama: string;
  ikon: string;
  keterangan: string;
  syarat: (k: KonteksLencana) => boolean;
}

export interface KonteksLencana {
  progres: Progres[];
  selesai: Set<string>; // kunci pelajaran yang sudah selesai
  totalBintang: number;
}

const LENCANA_UMUM: Lencana[] = [
  { id: 'langkah-pertama', ikon: '👣', nama: 'Langkah Pertama', keterangan: 'Menyelesaikan pelajaran pertama', syarat: (k) => k.selesai.size >= 1 },
  { id: 'sempurna', ikon: '🌟', nama: 'Sempurna!', keterangan: 'Mendapat 5 bintang di satu pelajaran', syarat: (k) => k.progres.some((p) => p.jenis === 'pelajaran' && p.bintang >= 5) },
  { id: 'bintang-20', ikon: '⭐', nama: 'Pengumpul Bintang', keterangan: 'Mengumpulkan 20 bintang', syarat: (k) => k.totalBintang >= 20 },
  { id: 'bintang-50', ikon: '💫', nama: 'Bintang Terang', keterangan: 'Mengumpulkan 50 bintang', syarat: (k) => k.totalBintang >= 50 },
  { id: 'bintang-200', ikon: '🌠', nama: 'Bintang Kejora', keterangan: 'Mengumpulkan 200 bintang', syarat: (k) => k.totalBintang >= 200 },
  { id: 'rajin-5', ikon: '📚', nama: 'Rajin Belajar', keterangan: 'Menyelesaikan 5 pelajaran', syarat: (k) => k.selesai.size >= 5 },
  { id: 'rajin-15', ikon: '🏅', nama: 'Semangat Juara', keterangan: 'Menyelesaikan 15 pelajaran', syarat: (k) => k.selesai.size >= 15 },
  { id: 'pemain', ikon: '🎮', nama: 'Pemain Hebat', keterangan: 'Memainkan 3 permainan berbeda', syarat: (k) => k.progres.filter((p) => p.jenis === 'permainan').length >= 3 },
];

const LENCANA_KONTEN: Lencana[] = lencanaDariKonten().map((l) => ({
  ...l,
  syarat: (k) => {
    const daftar = pelajaranDi(l.kunci);
    return daftar.length > 0 && daftar.every((p) => k.selesai.has(p.id));
  },
}));

export const SEMUA_LENCANA: Lencana[] = [...LENCANA_UMUM, ...LENCANA_KONTEN];

export function buatKonteks(progres: Progres[]): KonteksLencana {
  const idPelajaran = new Set(semuaPelajaran().map((p) => p.id));
  return {
    progres,
    selesai: new Set(progres.filter((p) => p.jenis === 'pelajaran' && idPelajaran.has(p.kunci)).map((p) => p.kunci)),
    totalBintang: progres.reduce((n, p) => n + p.bintang, 0),
  };
}
