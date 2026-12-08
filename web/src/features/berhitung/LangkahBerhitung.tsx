// Tampilan langkah materi modul Berhitung: angka, benda visual, puluhan, papan seratus.
import { useState } from 'react';
import { TombolSuara } from '@/shared/components/TombolSuara';
import { useSuara } from '@/shared/lib/suara';
import { suaraNilaiTempat, suaraOperasi, terbilang } from '@/shared/lib/teks-suara';

/** Barisan benda (emoji). "dicoret" = jumlah benda terakhir yang dicoret (untuk pengurangan). */
export function BarisBenda({ benda, jumlah, dicoret = 0, warnaLatar = 'bg-white' }: { benda: string; jumlah: number; dicoret?: number; warnaLatar?: string }) {
  return (
    <div className={`flex max-w-md flex-wrap justify-center gap-1 rounded-2xl p-3 ${warnaLatar}`} role="img" aria-label={`${jumlah} benda`}>
      {Array.from({ length: jumlah }, (_, i) => {
        const coret = i >= jumlah - dicoret;
        return (
          <span key={i} className={`relative text-3xl sm:text-4xl ${coret ? 'opacity-40' : ''}`} aria-hidden>
            {benda}
            {coret && <span className="absolute inset-0 grid place-items-center text-4xl text-rose-600">✕</span>}
          </span>
        );
      })}
    </div>
  );
}

/** Kartu angka: angka besar + kata + benda yang bisa diketuk satu per satu untuk dihitung. */
export function KartuAngka({ angka, benda = '🔵' }: { angka: number; benda?: string }) {
  const { ucapkan } = useSuara();
  const [terhitung, setTerhitung] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <span className="text-[6rem] leading-none font-extrabold text-emerald-500 sm:text-[8rem]">{angka}</span>
      <span className="text-3xl font-bold text-stone-700">{terbilang(angka)}</span>
      <div className="flex max-w-md flex-wrap justify-center gap-2">
        {Array.from({ length: angka }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              const n = Math.min(terhitung + 1, angka);
              setTerhitung(n);
              ucapkan(terbilang(n));
            }}
            aria-label={`Hitung benda ke-${i + 1}`}
            className={`relative grid size-14 place-items-center rounded-2xl text-3xl transition sm:size-16 sm:text-4xl focus-visible:outline-4 focus-visible:outline-amber-400 ${i < terhitung ? 'scale-105 bg-emerald-100 ring-2 ring-emerald-400' : 'bg-white ring-1 ring-stone-200'}`}
          >
            <span aria-hidden>{benda}</span>
            {i < terhitung && <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-emerald-500 text-xs font-bold text-white">{i + 1}</span>}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <TombolSuara teks={`${terbilang(angka)}`} />
        {terhitung > 0 && (
          <button type="button" onClick={() => setTerhitung(0)} className="rounded-full px-4 text-stone-500 underline">
            Hitung ulang
          </button>
        )}
      </div>
    </div>
  );
}

/** Penjumlahan/pengurangan dengan benda. */
export function HitungBenda({ benda, kiri, operasi, kanan, sembunyikanHasil }: { benda: string; kiri: number; operasi: '+' | '-'; kanan: number; sembunyikanHasil?: boolean }) {
  const hasil = operasi === '+' ? kiri + kanan : kiri - kanan;
  const tanda = operasi === '+' ? '+' : '−';
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      {operasi === '+' ? (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <BarisBenda benda={benda} jumlah={kiri} warnaLatar="bg-sky-50" />
          <span className="text-5xl font-extrabold text-stone-400">+</span>
          <BarisBenda benda={benda} jumlah={kanan} warnaLatar="bg-amber-50" />
        </div>
      ) : (
        <BarisBenda benda={benda} jumlah={kiri} dicoret={kanan} warnaLatar="bg-sky-50" />
      )}
      <p className="text-5xl font-extrabold text-stone-800 sm:text-6xl" aria-label={sembunyikanHasil ? undefined : suaraOperasi(kiri, operasi, kanan)}>
        <span className="text-sky-600">{kiri}</span> {tanda} <span className={operasi === '+' ? 'text-amber-600' : 'text-rose-600'}>{kanan}</span> ={' '}
        <span className="text-emerald-600">{sembunyikanHasil ? '?' : hasil}</span>
      </p>
      {!sembunyikanHasil && <TombolSuara teks={suaraOperasi(kiri, operasi, kanan)} besar />}
    </div>
  );
}

/** Nilai tempat: ikatan sepuluhan (batang) + satuan (kotak lepas). */
export function NilaiTempat({ angka }: { angka: number }) {
  const puluhan = Math.floor(angka / 10);
  const satuan = angka % 10;
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <div className="flex flex-wrap items-end justify-center gap-6">
        <div className="flex flex-wrap justify-center gap-1.5" aria-label={`${puluhan} puluhan`}>
          {Array.from({ length: puluhan }, (_, i) => (
            <div key={i} className="flex flex-col gap-0.5 rounded-md bg-sky-200 p-0.5">
              {Array.from({ length: 10 }, (_, j) => (
                <span key={j} className="block size-4 rounded-sm bg-sky-500" />
              ))}
            </div>
          ))}
        </div>
        {satuan > 0 && (
          <div className="grid grid-cols-3 gap-1" aria-label={`${satuan} satuan`}>
            {Array.from({ length: satuan }, (_, i) => (
              <span key={i} className="block size-4 rounded-sm bg-amber-400" />
            ))}
          </div>
        )}
      </div>
      <p className="text-6xl font-extrabold">
        <span className="text-sky-600">{puluhan}</span>
        <span className="text-amber-500">{satuan}</span>
      </p>
      <p className="text-xl text-stone-700">
        <b className="text-sky-600">{puluhan} puluhan</b> + <b className="text-amber-600">{satuan} satuan</b> = <b>{angka}</b> ({terbilang(angka)})
      </p>
      <TombolSuara teks={suaraNilaiTempat(angka)} besar />
    </div>
  );
}

/** Papan angka 1–N; ketuk angka untuk mendengar cara membacanya. */
export function PapanAngka({ sampai }: { sampai: number }) {
  const { ucapkan } = useSuara();
  const [dipilih, setDipilih] = useState<number | null>(null);
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="h-10 text-3xl font-extrabold text-emerald-600" aria-live="polite">
        {dipilih !== null ? `${dipilih} · ${terbilang(dipilih)}` : ''}
      </p>
      <div className="grid w-full max-w-lg grid-cols-10 gap-1">
        {Array.from({ length: sampai }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => {
              setDipilih(n);
              ucapkan(terbilang(n));
            }}
            className={`aspect-square rounded-md text-xs font-bold sm:text-sm focus-visible:outline-4 focus-visible:outline-amber-400
              ${n === dipilih ? 'scale-110 bg-emerald-500 text-white' : n % 10 === 0 ? 'bg-sky-200 text-sky-900' : Math.floor((n - 1) / 10) % 2 ? 'bg-stone-100' : 'bg-white ring-1 ring-stone-200'}`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
