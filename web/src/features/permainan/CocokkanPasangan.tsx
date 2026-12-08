// Permainan "Cocokkan Pasangan" (kartu memori): buka dua kartu, cari pasangannya.
import { useMemo, useState } from 'react';
import { acak, adaEmoji } from '@/shared/lib/angka';
import { useSuara } from '@/shared/lib/suara';

interface Kartu {
  id: number;
  pasangan: number;
  isi: string;
}

/** Hasil: benar = jumlah pasangan, dinilai dari banyaknya percobaan. */
export function CocokkanPasangan({ pasangan, onSelesai }: { pasangan: [string, string][]; onSelesai: (benar: number, total: number) => void }) {
  const kartu = useMemo<Kartu[]>(
    () => acak(pasangan.flatMap(([a, b], i) => [{ id: i * 2, pasangan: i, isi: a }, { id: i * 2 + 1, pasangan: i, isi: b }])),
    [pasangan],
  );
  const [terbuka, setTerbuka] = useState<number[]>([]);
  const [cocok, setCocok] = useState<Set<number>>(new Set());
  const [langkah, setLangkah] = useState(0);
  const { ucapkan } = useSuara();

  function buka(k: Kartu) {
    if (terbuka.length === 2 || terbuka.includes(k.id) || cocok.has(k.pasangan)) return;
    if (!adaEmoji(k.isi)) ucapkan(k.isi);
    const baru = [...terbuka, k.id];
    setTerbuka(baru);
    if (baru.length < 2) return;

    const jumlahLangkah = langkah + 1;
    setLangkah(jumlahLangkah);
    const [a, b] = baru.map((id) => kartu.find((x) => x.id === id)!);
    if (a.pasangan === b.pasangan) {
      const cocokBaru = new Set(cocok).add(a.pasangan);
      setTimeout(() => {
        setCocok(cocokBaru);
        setTerbuka([]);
        ucapkan('Cocok!');
        if (cocokBaru.size === pasangan.length) {
          // Nilai: sempurna jika langkah ≤ 1,5× jumlah pasangan.
          const n = pasangan.length;
          const benar = jumlahLangkah <= n * 1.5 ? n : jumlahLangkah <= n * 2.5 ? Math.ceil(n * 0.6) : 0;
          setTimeout(() => onSelesai(benar, n), 600);
        }
      }, 500);
    } else {
      setTimeout(() => setTerbuka([]), 1000);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-lg font-bold text-stone-600">
        Langkah: {langkah} · Pasangan: {cocok.size}/{pasangan.length}
      </p>
      <div className="grid w-full max-w-xl grid-cols-3 gap-3 sm:grid-cols-4">
        {kartu.map((k) => {
          const tampil = terbuka.includes(k.id) || cocok.has(k.pasangan);
          return (
            <button
              key={k.id}
              type="button"
              onClick={() => buka(k)}
              aria-label={tampil ? k.isi : 'Kartu tertutup'}
              className={`grid aspect-square place-items-center rounded-2xl p-1 font-extrabold transition-all duration-300 focus-visible:outline-4 focus-visible:outline-amber-400
                ${cocok.has(k.pasangan) ? 'scale-95 bg-emerald-100 ring-2 ring-emerald-400' : tampil ? 'bg-white shadow-md ring-2 ring-ilmu-300' : 'bg-gradient-to-br from-ilmu-400 to-ilmu-600 shadow-[0_5px_0_var(--color-ilmu-700)] hover:brightness-110'}`}
            >
              {tampil ? (
                <span className={`break-all text-center leading-tight ${k.isi.length > 4 ? 'text-xl sm:text-2xl' : 'text-5xl'}`}>{k.isi}</span>
              ) : (
                <span className="text-4xl text-white/80" aria-hidden>?</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
