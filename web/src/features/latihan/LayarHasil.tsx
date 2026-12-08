// Layar hasil setelah latihan/permainan: bintang, pesan, lencana baru.
import type { ReactNode } from 'react';
import { Bintang } from '@/shared/components/Bintang';
import type { HasilSimpan } from '@/features/hadiah/progres';
import { pesanHasil } from './umpanBalik';

export function LayarHasil({ hasil, benar, total, children }: { hasil: HasilSimpan | null; benar: number; total: number; children: ReactNode }) {
  return (
    <div className="animate-masuk flex flex-col items-center gap-5 rounded-3xl bg-white p-6 text-center shadow-lg">
      <span className="text-7xl" aria-hidden>
        🎉
      </span>
      <h2 className="text-3xl font-extrabold text-ilmu-900">Selesai!</h2>
      {hasil && (
        <>
          <Bintang jumlah={hasil.bintang} ukuran="text-6xl" animasi />
          <p className="text-xl text-stone-700">{pesanHasil(hasil.bintang)}</p>
          <p className="text-stone-500">
            Benar pada percobaan pertama: <b>{benar}</b> dari {total}
          </p>
          {hasil.lencanaBaru.length > 0 && (
            <div className="w-full rounded-3xl bg-amber-50 p-4 ring-2 ring-amber-200">
              <p className="mb-2 text-lg font-extrabold text-amber-900">Lencana baru! 🏅</p>
              <ul className="flex flex-wrap justify-center gap-4">
                {hasil.lencanaBaru.map((l) => (
                  <li key={l.id} className="animate-muncul flex flex-col items-center">
                    <span className="text-5xl" aria-hidden>
                      {l.ikon}
                    </span>
                    <span className="font-bold text-stone-800">{l.nama}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">{children}</div>
    </div>
  );
}
