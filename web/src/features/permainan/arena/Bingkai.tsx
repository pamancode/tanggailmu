// Bagian tampilan yang sama untuk game kanvas: layar mulai, papan skor, kotak soal, layar selesai.
import type { ReactNode } from 'react';
import { Tombol } from '@/shared/components/Tombol';
import type { SoalGame } from '../soalGame';
import { WARNA_PILIHAN } from './alat';

export function LayarMulai({ ikon, judul, cara, rekor, onMulai, latar }: { ikon: string; judul: string; cara: ReactNode[]; rekor: number; onMulai: () => void; latar: string }) {
  return (
    <div className={`relative flex flex-col items-center gap-4 overflow-hidden rounded-3xl px-5 py-8 text-center text-white ${latar}`}>
      <span className="animate-melayang text-7xl drop-shadow-lg" aria-hidden>
        {ikon}
      </span>
      <p className="text-3xl font-extrabold drop-shadow">{judul}</p>
      <ul className="flex w-full max-w-sm flex-col gap-2 text-left">
        {cara.map((c, i) => (
          <li key={i} className="flex items-start gap-3 rounded-2xl bg-white/20 px-4 py-2.5 text-base font-semibold backdrop-blur">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white text-sm font-black text-stone-800">{i + 1}</span>
            <span>{c}</span>
          </li>
        ))}
      </ul>
      {rekor > 0 && <p className="rounded-full bg-amber-300 px-4 py-1 font-extrabold text-amber-900">🏆 Rekormu: {rekor} benar</p>}
      <Tombol ukuran="besar" varian="sukses" onClick={onMulai} className="text-2xl">
        Mulai! 🚀
      </Tombol>
    </div>
  );
}

export function PapanSkor({ nyawa, maksNyawa = 3, level, benar, bintang }: { nyawa: number; maksNyawa?: number; level: number; benar: number; bintang: number }) {
  const n = Math.max(0, nyawa);
  return (
    <div className="flex items-center justify-between gap-2 text-base font-extrabold sm:text-lg">
      <span aria-label={`${n} nyawa`}>
        {'❤️'.repeat(n)}
        {'🤍'.repeat(maksNyawa - n)}
      </span>
      <span className="rounded-full bg-violet-100 px-3 py-0.5 text-violet-700">Level {level}</span>
      <span className="flex gap-3">
        <span className="text-emerald-600">✅ {benar}</span>
        <span className="text-amber-500">⭐ {bintang}</span>
      </span>
    </div>
  );
}

export function KotakSoal({ soal }: { soal: SoalGame | null }) {
  // Soal selalu terlihat utuh. Pesan benar/salah tampil di arena (PesanArena), bukan menutupi soal.
  return (
    <div className="relative min-h-20 overflow-hidden rounded-2xl bg-ilmu-900 p-2.5 text-center text-white shadow sm:p-4" aria-live="polite">
      {soal ? (
        <>
          {soal.gambar && <div className="text-3xl sm:text-4xl">{soal.gambar}</div>}
          <p className={`font-extrabold ${soal.tanya.length > 80 ? 'text-sm sm:text-base' : soal.tanya.length > 45 ? 'text-sm sm:text-lg' : 'text-base sm:text-xl'}`}>{soal.tanya}</p>
          {/* Pilihan berwarna = warna gerbang/papan di arena, supaya jawaban panjang tetap mudah dibaca */}
          <ul className={`mt-2 grid gap-1.5 ${soal.pilihan.length === 2 ? 'grid-cols-2' : soal.pilihan.every((p) => p.length <= 16) ? 'grid-cols-3' : 'grid-cols-1 sm:grid-cols-3'}`}>
            {soal.pilihan.map((p, i) => (
              <li key={i} className="rounded-xl px-2 py-1 text-xs leading-snug font-bold text-white shadow-sm sm:text-base" style={{ backgroundColor: WARNA_PILIHAN[i % WARNA_PILIHAN.length] }}>
                {p}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="py-3 text-lg font-bold opacity-80">Bersiap…</p>
      )}
    </div>
  );
}

/** Pesan benar/salah yang melayang di bagian atas arena. */
export function PesanArena({ pesan }: { pesan: { ok: boolean; teks: string } | null }) {
  if (!pesan) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-center px-3" aria-live="assertive">
      <p className={`animate-muncul rounded-2xl px-4 py-2 text-center text-base font-extrabold text-white shadow-lg sm:text-xl ${pesan.ok ? 'bg-emerald-600' : 'bg-rose-600'}`}>{pesan.teks}</p>
    </div>
  );
}

export function LayarAkhir({ benar, rekorLama, bintang, level }: { benar: number; rekorLama: number; bintang: number; level: number }) {
  const rekorBaru = benar > rekorLama;
  return (
    <div className="flex animate-muncul flex-col items-center gap-3 py-10 text-center">
      <span className="text-7xl" aria-hidden>
        {rekorBaru ? '🏆' : '🏁'}
      </span>
      <p className="text-3xl font-extrabold">Permainan selesai!</p>
      <p className="text-xl">
        {benar} jawaban benar · ⭐ {bintang} · Level {level}
      </p>
      {rekorBaru && <p className="rounded-full bg-amber-300 px-4 py-1 font-extrabold text-amber-900">REKOR BARU!</p>}
    </div>
  );
}
