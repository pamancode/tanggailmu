// ⚡ Kuis Kilat: adu cepat menjawab sebanyak-banyaknya dalam waktu terbatas.
// Gaya game kekinian: combo berantai, pengali skor, nyawa, dan rekor pribadi (disimpan di perangkat saja).
import { useEffect, useRef, useState } from 'react';
import type { BankSoal, ResepSoal } from '@/features/katalog/tipe';
import { Tombol } from '@/shared/components/Tombol';
import { bacaRekor, simpanRekor, soalGameAcak, type SoalGame } from './soalGame';

interface Props { idRekor: string; resep: ResepSoal[]; bank?: BankSoal; detik?: number; onSelesai: (benar: number, total: number) => void }

export function KuisKilat({ idRekor, resep, bank, detik = 60, onSelesai }: Props) {
  const sudah = useRef(new Set<string>());
  const [mulai, setMulai] = useState(false);
  const [sisa, setSisa] = useState(detik);
  const [nyawa, setNyawa] = useState(3);
  const [skor, setSkor] = useState(0);
  const [combo, setCombo] = useState(0);
  const [benar, setBenar] = useState(0);
  const [total, setTotal] = useState(0);
  const [soal, setSoal] = useState<SoalGame | null>(null);
  const [kilas, setKilas] = useState<{ i: number; ok: boolean } | null>(null);
  const [tambah, setTambah] = useState<string | null>(null);
  const rekorLama = useRef(bacaRekor(idRekor));
  const habis = mulai && (sisa <= 0 || nyawa <= 0);

  useEffect(() => {
    if (!mulai || habis) return;
    const t = setInterval(() => setSisa((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [mulai, habis]);

  useEffect(() => {
    if (!habis) return;
    simpanRekor(idRekor, skor);
    const t = setTimeout(() => onSelesai(benar, Math.max(total, 1)), 1600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [habis]);

  const berikut = () => setSoal(soalGameAcak(resep, bank, sudah.current));

  function jawab(i: number) {
    if (!soal || kilas || habis) return;
    const ok = i === soal.jawaban;
    setKilas({ i, ok });
    setTotal((n) => n + 1);
    if (ok) {
      const pengali = 1 + Math.min(4, Math.floor(combo / 3));
      setSkor((s) => s + 10 * pengali);
      setCombo((c) => c + 1);
      setBenar((n) => n + 1);
      setTambah(`+${10 * pengali}${pengali > 1 ? ` ×${pengali}` : ''}`);
    } else {
      setCombo(0);
      setNyawa((n) => n - 1);
      setTambah('💔');
    }
    setTimeout(() => { setKilas(null); setTambah(null); berikut(); }, ok ? 350 : 900);
  }

  if (!mulai)
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <span className="text-7xl animate-melompat" aria-hidden>⚡</span>
        <p className="text-2xl font-extrabold text-stone-800">Jawab secepat kilat!</p>
        <ul className="text-left text-stone-600">
          <li>⏱️ Waktu {detik} detik</li>
          <li>🔥 Benar berturut-turut = combo, skor dikali sampai ×5</li>
          <li>❤️ Salah 3 kali, permainan selesai</li>
        </ul>
        {rekorLama.current > 0 && <p className="font-bold text-amber-600">🏆 Rekormu: {rekorLama.current}</p>}
        <Tombol ukuran="besar" varian="sukses" onClick={() => { setMulai(true); berikut(); }}>Mulai! 🚀</Tombol>
      </div>
    );

  if (habis)
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center animate-muncul">
        <span className="text-7xl" aria-hidden>{skor > rekorLama.current ? '🏆' : '🏁'}</span>
        <p className="text-3xl font-extrabold">{sisa <= 0 ? 'Waktu habis!' : 'Nyawa habis!'}</p>
        <p className="text-xl">Skor: <b>{skor}</b> {skor > rekorLama.current && <span className="text-amber-600">— REKOR BARU!</span>}</p>
      </div>
    );

  const persen = (sisa / detik) * 100;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-lg font-extrabold">
        <span aria-label={`Nyawa ${nyawa}`}>{'❤️'.repeat(nyawa)}{'🤍'.repeat(3 - nyawa)}</span>
        <span className={combo >= 3 ? 'text-orange-500 animate-melompat' : 'text-stone-400'}>🔥 {combo}</span>
        <span className="text-ilmu-700">⭐ {skor}</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-stone-200" role="progressbar" aria-valuenow={sisa} aria-valuemax={detik}>
        <div className={`h-full transition-all duration-1000 ease-linear ${sisa <= 10 ? 'bg-rose-500' : 'bg-gradient-to-r from-amber-400 to-orange-500'}`} style={{ width: `${persen}%` }} />
      </div>
      {soal ? (
        <div key={soal.id} className="relative flex flex-col gap-4 animate-masuk">
          {tambah && <span className="pointer-events-none absolute -top-2 right-2 text-2xl font-extrabold text-emerald-500 animate-muncul">{tambah}</span>}
          <div className="rounded-2xl bg-gradient-to-br from-ilmu-500 to-violet-600 p-5 text-center text-white shadow-lg">
            {soal.gambar && <div className="text-5xl">{soal.gambar}</div>}
            <p className={`font-extrabold ${soal.tanya.length > 70 ? 'text-lg' : 'text-2xl'}`}>{soal.tanya}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {soal.pilihan.map((p, i) => {
              const tampil = kilas && (i === soal.jawaban ? 'bg-emerald-500 text-white ring-emerald-600' : kilas.i === i ? 'bg-rose-500 text-white ring-rose-600 animate-goyang' : 'opacity-50');
              return (
                <button key={i} type="button" onClick={() => jawab(i)} className={`min-h-14 rounded-2xl bg-white px-4 py-3 text-lg font-bold text-stone-800 shadow-[0_4px_0_#d6d3d1] ring-2 ring-stone-200 transition active:translate-y-1 active:shadow-none ${tampil || 'hover:bg-ilmu-50'}`}>
                  {p}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-center text-stone-500">Soal belum tersedia untuk permainan ini.</p>
      )}
    </div>
  );
}
