// Kumpulan tombol pilihan jawaban.
// Jawaban salah → tombol bergoyang & dinonaktifkan, anak bisa mencoba lagi (tanpa hukuman).
// Bisa dipakai dengan keyboard: tombol Tab, atau angka 1–9 untuk memilih.
import { useEffect, useState, type ReactNode } from 'react';

interface Props {
  pilihan: ReactNode[];
  jawaban: number;
  onBenar: (percobaanPertama: boolean) => void;
  onSalah?: () => void;
  kolom?: 1 | 2 | 3 | 4;
  label?: (i: number) => string;
}

const KOLOM = { 1: 'grid-cols-1 sm:grid-cols-2', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-2 sm:grid-cols-4' };

export function PilihanJawaban({ pilihan, jawaban, onBenar, onSalah, kolom, label }: Props) {
  const [salah, setSalah] = useState<Set<number>>(new Set());
  const [benar, setBenar] = useState(false);
  const [goyang, setGoyang] = useState<number | null>(null);

  function pilih(i: number) {
    if (benar || salah.has(i)) return;
    if (i === jawaban) {
      setBenar(true);
      onBenar(salah.size === 0);
    } else {
      setSalah(new Set(salah).add(i));
      setGoyang(i);
      setTimeout(() => setGoyang(null), 500);
      onSalah?.();
    }
  }

  // Pintasan keyboard: tekan 1, 2, 3, ... untuk memilih.
  useEffect(() => {
    const tekan = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= pilihan.length) pilih(n - 1);
    };
    window.addEventListener('keydown', tekan);
    return () => window.removeEventListener('keydown', tekan);
  });

  const jumlahKolom = kolom ?? (pilihan.length === 4 ? 4 : pilihan.length >= 3 ? 3 : 2);

  return (
    <div className={`grid gap-2 sm:gap-3 ${KOLOM[jumlahKolom]}`} role="group" aria-label="Pilihan jawaban">
      {pilihan.map((isi, i) => {
        const tandaSalah = salah.has(i);
        const tandaBenar = benar && i === jawaban;
        return (
          <button
            key={i}
            type="button"
            onClick={() => pilih(i)}
            disabled={tandaSalah || (benar && !tandaBenar)}
            aria-label={label?.(i)}
            className={`relative flex min-h-20 min-w-0 flex-col items-center justify-center gap-1 rounded-3xl p-2 text-3xl font-extrabold break-words transition sm:min-h-24 sm:p-3
              focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber-400
              ${tandaBenar ? 'animate-melompat bg-emerald-500 text-white shadow-[0_5px_0_#047857]' : ''}
              ${tandaSalah ? 'bg-stone-100 text-stone-400' : ''}
              ${!tandaBenar && !tandaSalah ? 'bg-white text-stone-800 shadow-[0_5px_0_#d6d3d1] ring-2 ring-stone-200 hover:ring-ilmu-400 active:translate-y-1 active:shadow-none' : ''}
              ${goyang === i ? 'animate-goyang' : ''}
              ${benar && !tandaBenar ? 'opacity-40' : ''}`}
          >
            <span className="absolute top-2 left-3 hidden text-xs font-bold text-stone-400 lg:block" aria-hidden>
              {i + 1}
            </span>
            {isi}
            {tandaSalah && <span className="absolute top-2 right-3 text-lg" aria-hidden>✕</span>}
          </button>
        );
      })}
    </div>
  );
}
