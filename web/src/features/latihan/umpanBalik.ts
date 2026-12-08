// Kalimat umpan balik yang ramah — tanpa hukuman.
import { pilihAcak } from '@/shared/lib/angka';
import { PUJIAN, SEMANGAT } from '@/shared/lib/teks-suara';

export const pujian = () => pilihAcak(PUJIAN);
export const semangat = () => pilihAcak(SEMANGAT);

export function pesanHasil(bintang: number) {
  if (bintang >= 5) return 'Sempurna! Semua benar! 🏆';
  if (bintang === 4) return 'Luar biasa! Hampir sempurna! 🌟';
  if (bintang === 3) return 'Bagus sekali! Terus berlatih, ya! 💪';
  if (bintang === 2) return 'Sudah ada kemajuan! Ayo coba lagi! 🚀';
  return 'Kamu sudah berusaha! Coba lagi untuk dapat lebih banyak bintang 🌈';
}
