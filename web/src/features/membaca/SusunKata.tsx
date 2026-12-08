// Soal/permainan "Susun Kata": ketuk potongan (suku kata atau kata) sesuai urutan yang benar.
import { useMemo, useState } from 'react';
import { acak } from '@/shared/lib/angka';
import { useSuara } from '@/shared/lib/suara';
import { suaraSusunSelesai } from '@/shared/lib/teks-suara';

interface Props {
  gambar: string;
  suku: string[]; // urutan benar
  pemisah?: string;
  tanya?: string;
  /** Dipanggil saat tersusun benar; argumen = benar pada percobaan pertama? */
  onBenar: (percobaanPertama: boolean) => void;
  onSalah?: () => void;
}

export function SusunKata({ gambar, suku, pemisah = '', tanya = 'Susun suku kata sesuai gambar!', onBenar, onSalah }: Props) {
  // Acak sampai urutannya berbeda dari jawaban (agar tidak langsung benar).
  const kepingan = useMemo(() => {
    const indeks = suku.map((_, i) => i);
    let hasil = acak(indeks);
    for (let n = 0; n < 5 && suku.length > 1 && hasil.every((v, i) => v === i); n++) hasil = acak(indeks);
    return hasil;
  }, [suku]);

  const [terpilih, setTerpilih] = useState<number[]>([]);
  const [status, setStatus] = useState<'main' | 'benar' | 'salah'>('main');
  const [pernahSalah, setPernahSalah] = useState(false);
  const { ucapkan } = useSuara();

  function ketuk(i: number) {
    if (status === 'benar') return;
    ucapkan(suku[i]);
    const baru = [...terpilih, i];
    setTerpilih(baru);
    setStatus('main');
    if (baru.length === suku.length) {
      // Bandingkan teksnya (bukan indeks) agar potongan kembar tetap dianggap benar.
      const jawaban = baru.map((x) => suku[x]).join(pemisah);
      if (jawaban === suku.join(pemisah)) {
        setStatus('benar');
        ucapkan(suaraSusunSelesai(suku, pemisah));
        onBenar(!pernahSalah);
      } else {
        setStatus('salah');
        setPernahSalah(true);
        onSalah?.();
        setTimeout(() => setTerpilih([]), 900);
      }
    }
  }

  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <p className="text-xl font-bold text-stone-700">{tanya}</p>
      <span className="text-8xl" aria-hidden>
        {gambar}
      </span>

      {/* Kotak jawaban */}
      <div
        className={`flex min-h-20 flex-wrap items-center justify-center gap-2 rounded-3xl border-4 border-dashed px-4 py-3 transition
          ${status === 'benar' ? 'border-emerald-400 bg-emerald-50' : status === 'salah' ? 'animate-goyang border-rose-300 bg-rose-50' : 'border-stone-300 bg-white'}`}
        aria-live="polite"
      >
        {suku.map((_, posisi) => {
          const i = terpilih[posisi];
          return (
            <button
              key={posisi}
              type="button"
              disabled={i === undefined || status === 'benar'}
              onClick={() => setTerpilih(terpilih.filter((_, p) => p !== posisi))}
              aria-label={i === undefined ? 'Kotak kosong' : `Hapus ${suku[i]}`}
              className={`grid min-h-14 min-w-16 place-items-center rounded-2xl px-3 text-3xl font-extrabold
                ${i === undefined ? 'bg-stone-100 text-transparent' : 'bg-ilmu-500 text-white'}`}
            >
              {i === undefined ? '_' : suku[i]}
            </button>
          );
        })}
      </div>

      {/* Kepingan pilihan */}
      <div className="flex flex-wrap justify-center gap-3">
        {kepingan.map((i) => {
          const dipakai = terpilih.includes(i);
          return (
            <button
              key={i}
              type="button"
              disabled={dipakai || status === 'benar'}
              onClick={() => ketuk(i)}
              className="min-h-16 min-w-20 rounded-2xl bg-orange-100 px-4 text-3xl font-extrabold text-orange-700 shadow-[0_5px_0_#fdba74] transition active:translate-y-1 active:shadow-none disabled:opacity-30 focus-visible:outline-4 focus-visible:outline-amber-400"
            >
              {suku[i]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
