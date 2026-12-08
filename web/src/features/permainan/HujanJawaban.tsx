// 🌧️ Hujan Jawaban: pilihan jawaban berjatuhan dari langit. Ketuk yang benar sebelum jatuh ke tanah!
// Makin lama makin cepat (level naik setiap 5 jawaban benar).
import { useEffect, useRef, useState } from 'react';
import type { BankSoal, ResepSoal } from '@/features/katalog/tipe';
import { Tombol } from '@/shared/components/Tombol';
import { acak } from '@/shared/lib/angka';
import { bacaRekor, simpanRekor, soalGameAcak, type SoalGame } from './soalGame';

interface Props { idRekor: string; resep: ResepSoal[]; bank?: BankSoal; onSelesai: (benar: number, total: number) => void }
const WARNA = ['from-sky-400 to-blue-500', 'from-pink-400 to-rose-500', 'from-amber-400 to-orange-500', 'from-emerald-400 to-teal-500'];

export function HujanJawaban({ idRekor, resep, bank, onSelesai }: Props) {
  const sudah = useRef(new Set<string>());
  const [mulai, setMulai] = useState(false);
  const [soal, setSoal] = useState<SoalGame | null>(null);
  const [kolom, setKolom] = useState<number[]>([]); // posisi kolom tiap pilihan
  const [ronde, setRonde] = useState(0);
  const [nyawa, setNyawa] = useState(3);
  const [benar, setBenar] = useState(0);
  const [total, setTotal] = useState(0);
  const [hasil, setHasil] = useState<{ i: number; ok: boolean } | null>(null);
  const rekor = useRef(bacaRekor(idRekor));
  const level = 1 + Math.floor(benar / 5);
  const durasi = Math.max(3.2, 8 - level * 0.7); // detik sampai jatuh ke tanah
  const selesai = nyawa <= 0;

  function berikut() {
    const s = soalGameAcak(resep, bank, sudah.current);
    setSoal(s);
    setKolom(acak([0, 1, 2, 3]).slice(0, s?.pilihan.length ?? 0));
    setRonde((r) => r + 1);
    setHasil(null);
  }

  // Jatuh ke tanah tanpa dijawab = kehilangan 1 nyawa.
  useEffect(() => {
    if (!mulai || !soal || hasil || selesai) return;
    const t = setTimeout(() => { setHasil({ i: -1, ok: false }); setNyawa((n) => n - 1); setTotal((n) => n + 1); setTimeout(berikut, 1100); }, durasi * 1000 + 600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ronde, mulai]);

  useEffect(() => {
    if (!selesai) return;
    simpanRekor(idRekor, benar);
    const t = setTimeout(() => onSelesai(benar, Math.max(total, 1)), 1600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selesai]);

  function ketuk(i: number) {
    if (!soal || hasil || selesai) return;
    const ok = i === soal.jawaban;
    setHasil({ i, ok });
    setTotal((n) => n + 1);
    if (ok) setBenar((n) => n + 1); else setNyawa((n) => n - 1);
    setTimeout(berikut, ok ? 500 : 1100);
  }

  if (!mulai)
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <span className="text-7xl animate-melayang" aria-hidden>🌧️</span>
        <p className="text-2xl font-extrabold">Tangkap jawaban yang benar!</p>
        <p className="text-stone-600">Jawaban berjatuhan dari langit. Ketuk yang benar sebelum menyentuh tanah. Makin lama makin cepat!</p>
        {rekor.current > 0 && <p className="font-bold text-amber-600">🏆 Rekormu: {rekor.current} benar</p>}
        <Tombol ukuran="besar" varian="sukses" onClick={() => { setMulai(true); berikut(); }}>Mulai! 🚀</Tombol>
      </div>
    );

  if (selesai)
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center animate-muncul">
        <span className="text-7xl" aria-hidden>{benar > rekor.current ? '🏆' : '🏁'}</span>
        <p className="text-3xl font-extrabold">Permainan selesai!</p>
        <p className="text-xl">{benar} jawaban benar · Level {level} {benar > rekor.current && <span className="text-amber-600">— REKOR BARU!</span>}</p>
      </div>
    );

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between text-lg font-extrabold">
        <span>{'❤️'.repeat(Math.max(0, nyawa))}{'🤍'.repeat(3 - Math.max(0, nyawa))}</span>
        <span className="text-violet-600">Level {level}</span>
        <span className="text-ilmu-700">✅ {benar}</span>
      </div>
      {soal && (
        <>
          <div className="rounded-2xl bg-ilmu-900 p-4 text-center text-white shadow">
            {soal.gambar && <div className="text-4xl">{soal.gambar}</div>}
            <p className={`font-extrabold ${soal.tanya.length > 70 ? 'text-base' : 'text-xl'}`}>{soal.tanya}</p>
          </div>
          <div className="relative h-[26rem] overflow-hidden rounded-3xl bg-gradient-to-b from-indigo-900 via-sky-700 to-sky-300">
            <span className="absolute top-3 left-4 text-3xl opacity-70" aria-hidden>☁️</span>
            <span className="absolute top-8 right-6 text-4xl opacity-60" aria-hidden>☁️</span>
            {soal.pilihan.map((p, i) => {
              const efek = hasil && (i === soal.jawaban ? 'ring-4 ring-emerald-300 scale-110' : hasil.i === i ? 'animate-pecah' : 'opacity-40');
              return (
                <button
                  key={`${ronde}-${i}`}
                  type="button"
                  onClick={() => ketuk(i)}
                  className={`absolute top-0 w-[23%] rounded-2xl bg-gradient-to-br px-1 py-3 text-sm font-extrabold break-words text-white shadow-lg sm:text-base ${WARNA[i % 4]} ${efek || ''}`}
                  style={{ left: `${kolom[i] * 25 + 1}%`, animation: `jatuh ${durasi}s linear ${i * 0.15}s both`, animationPlayState: hasil ? 'paused' : 'running' }}
                >
                  {p}
                </button>
              );
            })}
            <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-emerald-700 to-emerald-500" aria-hidden />
          </div>
        </>
      )}
    </div>
  );
}
