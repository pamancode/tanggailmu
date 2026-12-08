// Tombol yang dipakai di seluruh aplikasi: besar, mudah disentuh, terlihat jelas saat difokus keyboard.
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router';

type Varian = 'utama' | 'kedua' | 'sukses' | 'hantu';
type Ukuran = 'besar' | 'sedang' | 'kecil';

const VARIAN: Record<Varian, string> = {
  utama: 'bg-ilmu-500 text-white shadow-[0_4px_0_var(--color-ilmu-700)] hover:bg-ilmu-600',
  kedua: 'bg-white text-ilmu-700 ring-2 ring-ilmu-200 shadow-[0_4px_0_var(--color-ilmu-200)] hover:bg-ilmu-50',
  sukses: 'bg-emerald-500 text-white shadow-[0_4px_0_#047857] hover:bg-emerald-600',
  hantu: 'text-ilmu-700 hover:bg-ilmu-50',
};

const UKURAN: Record<Ukuran, string> = {
  besar: 'min-h-14 px-6 text-xl rounded-2xl',
  sedang: 'min-h-12 px-5 text-lg rounded-xl',
  kecil: 'min-h-10 px-3 text-base rounded-lg',
};

export const kelasTombol = (varian: Varian = 'utama', ukuran: Ukuran = 'sedang', tambahan = '') =>
  `inline-flex items-center justify-center gap-2 font-bold transition select-none
   active:translate-y-1 active:shadow-none disabled:opacity-50 disabled:pointer-events-none
   focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400
   ${VARIAN[varian]} ${UKURAN[ukuran]} ${tambahan}`;

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  varian?: Varian;
  ukuran?: Ukuran;
  children: ReactNode;
}

export function Tombol({ varian, ukuran, className = '', type = 'button', ...sisa }: Props) {
  return <button type={type} className={kelasTombol(varian, ukuran, className)} {...sisa} />;
}

export function TombolLink({
  varian,
  ukuran,
  className = '',
  ...sisa
}: LinkProps & { varian?: Varian; ukuran?: Ukuran }) {
  return <Link className={kelasTombol(varian, ukuran, className)} {...sisa} />;
}
