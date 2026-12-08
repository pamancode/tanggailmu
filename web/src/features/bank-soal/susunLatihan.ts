// Menyusun satu sesi latihan: campuran soal tetap + soal acak dari bank, tanpa soal kembar,
// dan urutan pilihan jawaban diacak. Setiap kali dibuka, hasilnya berbeda.
import type { BankSoal, Pelajaran, ResepSoal, Soal } from '@/features/katalog/tipe';
import { acak } from '@/shared/lib/angka';
import { buatSoal } from './generator';

/** Mengacak urutan pilihan jawaban (jawaban benar ikut berpindah). */
export function acakPilihan(soal: Soal): Soal {
  if (soal.jenis === 'susun-kata') return soal;
  const urutan = acak(soal.pilihan.map((_, i) => i));
  const jawaban = urutan.indexOf(soal.jawaban);
  switch (soal.jenis) {
    case 'pilih-gambar':
      return { ...soal, pilihan: urutan.map((i) => soal.pilihan[i]), jawaban };
    case 'hitung-benda':
      return { ...soal, pilihan: urutan.map((i) => soal.pilihan[i]), jawaban };
    default:
      return { ...soal, pilihan: urutan.map((i) => soal.pilihan[i]), jawaban };
  }
}

/** Membuat sejumlah soal acak unik dari daftar resep. */
export function soalDariBank(resep: ResepSoal[], bank: BankSoal | undefined, jumlah: number, sudahAda = new Set<string>()): Soal[] {
  if (!bank || !resep.length) return [];
  const hasil: Soal[] = [];
  // Resep dipakai bergiliran mulai dari posisi acak, agar semua jenis soal kebagian.
  const mulai = Math.floor(Math.random() * resep.length);
  for (let percobaan = 0; hasil.length < jumlah && percobaan < jumlah * 30; percobaan++) {
    const s = buatSoal(resep[(mulai + percobaan) % resep.length], bank);
    if (!s || (s.id && sudahAda.has(s.id))) continue;
    if (s.id) sudahAda.add(s.id);
    hasil.push(s);
  }
  return hasil;
}

/**
 * Latihan satu pelajaran.
 *   - Tanpa bank  : semua soal tetap (urutan pilihan diacak).
 *   - Dengan bank : 2 soal tetap acak + sisanya soal acak dari bank (bawaan 6 soal).
 */
export function susunLatihan(p: Pelajaran, bank: BankSoal | undefined): Soal[] {
  if (!p.bank?.length || !bank) return p.latihan.map(acakPilihan);
  const jumlah = p.jumlahSoal ?? 6;
  const tetap = acak(p.latihan).slice(0, Math.min(2, p.latihan.length));
  const acakan = soalDariBank(p.bank, bank, jumlah - tetap.length);
  return acak([...tetap, ...acakan]).map(acakPilihan);
}

/** Tantangan acak satu mapel: gabungan resep semua pelajarannya. */
export function susunTantangan(daftar: Pelajaran[], bank: BankSoal | undefined, jumlah = 10): Soal[] {
  const resep = daftar.flatMap((p) => p.bank ?? []);
  const soal = soalDariBank(resep, bank, jumlah);
  // Jika bank kurang, tambahkan dari soal tetap.
  if (soal.length < jumlah) soal.push(...acak(daftar.flatMap((p) => p.latihan)).slice(0, jumlah - soal.length));
  return acak(soal).map(acakPilihan);
}
