// Alat bantu angka & acak.
// terbilang() dan adaEmoji() tinggal di teks-suara.ts (dipakai juga oleh suara).
export { terbilang, adaEmoji } from './teks-suara';

/** Mengacak urutan array (salinan baru). */
export function acak<T>(daftar: readonly T[]): T[] {
  const a = [...daftar];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const pilihAcak = <T,>(daftar: readonly T[]): T => daftar[Math.floor(Math.random() * daftar.length)];
