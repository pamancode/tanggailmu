// Pembungkus isi halaman: lebar maksimal, judul, dan tombol kembali.
import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface Props {
  judul?: ReactNode;
  subjudul?: ReactNode;
  kembaliKe?: string;
  lebar?: 'sempit' | 'normal' | 'lebar' | 'penuh';
  children: ReactNode;
}

const LEBAR = { sempit: 'max-w-xl', normal: 'max-w-3xl', lebar: 'max-w-5xl', penuh: 'max-w-7xl' };

export function Layar({ judul, subjudul, kembaliKe, lebar = 'normal', children }: Props) {
  return (
    <div className={`mx-auto w-full ${LEBAR[lebar]} px-3 pt-3 pb-28 sm:px-4 sm:pt-4 lg:pb-10`}>
      {(judul || kembaliKe) && (
        <div className="mb-4 flex items-center gap-3 sm:mb-5">
          {kembaliKe && (
            <Link
              to={kembaliKe}
              aria-label="Kembali"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-2xl shadow ring-1 ring-stone-200 hover:bg-ilmu-50 focus-visible:outline-4 focus-visible:outline-amber-400 sm:size-12"
            >
              ←
            </Link>
          )}
          <div className="min-w-0">
            {judul && <h1 className="text-xl leading-tight font-extrabold text-ilmu-900 sm:text-3xl">{judul}</h1>}
            {subjudul && <p className="text-sm text-stone-600 sm:text-base">{subjudul}</p>}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

export function Memuat() {
  return (
    <div className="grid min-h-[50dvh] place-items-center text-5xl" role="status" aria-label="Memuat">
      <span className="animate-bounce">🪜</span>
    </div>
  );
}
