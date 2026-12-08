// Kartu kecil status akun: ajakan "Simpan progres" atau status sinkron jika sudah masuk.
import { Link } from 'react-router';
import { useAkun, waktuLalu } from './AkunContext';
import { tanpaAkun } from '@/shared/lib/api';

const STATUS = {
  diam: { ikon: '☁️', teks: 'Siap disinkronkan' },
  menyinkron: { ikon: '🔄', teks: 'Sedang menyimpan…' },
  berhasil: { ikon: '✅', teks: 'Progres aman tersimpan' },
  offline: { ikon: '📴', teks: 'Offline — disimpan saat online' },
  gagal: { ikon: '⚠️', teks: 'Belum tersimpan, dicoba lagi nanti' },
} as const;

export function KartuAkun({ ringkas = false }: { ringkas?: boolean }) {
  const { akun, status, terakhirSinkron } = useAkun();

  if (tanpaAkun) return null;

  if (!akun)
    return (
      <Link
        to="/akun"
        className="flex w-full items-center gap-3 rounded-3xl bg-gradient-to-r from-sky-500 to-ilmu-500 p-4 text-left text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-amber-400"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/25 text-3xl" aria-hidden>☁️</span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-lg font-extrabold">Simpan progres di akun</span>
          {!ringkas && <span className="text-sm text-white/90">Ganti HP pun bintang & lencana tidak hilang. Gratis!</span>}
        </span>
        <span className="hidden rounded-full bg-white px-3 py-1 text-sm font-bold text-ilmu-700 sm:inline">Masuk / Daftar</span>
        <span className="text-2xl sm:hidden" aria-hidden>›</span>
      </Link>
    );

  const s = STATUS[status];
  return (
    <Link
      to="/akun"
      className="flex w-full items-center gap-3 rounded-3xl bg-white p-4 text-left shadow-md ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-4 focus-visible:outline-amber-400"
    >
      <span className={`grid size-12 shrink-0 place-items-center rounded-2xl bg-ilmu-50 text-2xl ${status === 'menyinkron' ? 'animate-spin [animation-duration:2s]' : ''}`} aria-hidden>
        {s.ikon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-bold text-stone-800">{akun.email}</span>
        <span className="text-sm text-stone-500">
          {s.teks}
          {status !== 'menyinkron' && terakhirSinkron ? ` · ${waktuLalu(terakhirSinkron)}` : ''}
        </span>
      </span>
      <span className="text-xl text-stone-400" aria-hidden>›</span>
    </Link>
  );
}
