// Permainan "Pecahkan Balon": dengarkan perintah, lalu ketuk balon yang benar.
import { useEffect, useMemo, useState } from 'react';
import { acak } from '@/shared/lib/angka';
import { useSuara } from '@/shared/lib/suara';
import { TombolSuara } from '@/shared/components/TombolSuara';
import { pujian, semangat } from '@/features/latihan/umpanBalik';

interface Ronde {
  suara: string;
  audio?: string;
  benar: string;
  salah: string[];
}

const WARNA_BALON = ['#f43f5e', '#3b82f6', '#f59e0b', '#10b981', '#a855f7'];

export function PecahkanBalon({ ronde, onSelesai }: { ronde: Ronde[]; onSelesai: (benar: number, total: number) => void }) {
  const urutan = useMemo(() => acak(ronde), [ronde]);
  const [nomor, setNomor] = useState(0);
  const [benarPertama, setBenarPertama] = useState(0);
  const [salahIni, setSalahIni] = useState<Set<string>>(new Set());
  const [pecah, setPecah] = useState<string | null>(null);
  const [pesan, setPesan] = useState('');
  const { ucapkan, tersedia } = useSuara();

  const r = urutan[nomor];
  const balon = useMemo(() => (r ? acak([r.benar, ...r.salah]) : []), [r]);

  useEffect(() => {
    if (!r) return;
    const t = setTimeout(() => ucapkan(r.suara, r.audio), 400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nomor]);

  function ketuk(isi: string) {
    if (pecah || salahIni.has(isi)) return;
    if (isi === r.benar) {
      const pertama = salahIni.size === 0;
      const total = benarPertama + (pertama ? 1 : 0);
      setBenarPertama(total);
      setPecah(isi);
      const p = pujian();
      setPesan(p);
      ucapkan(p);
      setTimeout(() => {
        setPecah(null);
        setSalahIni(new Set());
        setPesan('');
        if (nomor + 1 >= urutan.length) onSelesai(total, urutan.length);
        else setNomor(nomor + 1);
      }, 1100);
    } else {
      setSalahIni(new Set(salahIni).add(isi));
      const s = semangat();
      setPesan(s);
      ucapkan(s);
    }
  }

  if (!r) return null;

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <p className="font-bold text-stone-500">
        Ronde {nomor + 1} dari {urutan.length}
      </p>
      {tersedia(r.suara, r.audio) ? (
        <TombolSuara teks={r.suara} audio={r.audio} besar label="Dengarkan" />
      ) : (
        <p className="text-3xl font-extrabold text-stone-800">{r.suara}</p>
      )}

      <div className="relative flex min-h-64 w-full items-end justify-center gap-2 overflow-hidden rounded-3xl bg-gradient-to-b from-sky-200 to-sky-50 px-1 pt-6 pb-4 sm:min-h-72 sm:gap-8">
        <span className="absolute top-4 left-6 text-4xl opacity-80" aria-hidden>☁️</span>
        <span className="absolute top-10 right-8 text-3xl opacity-70" aria-hidden>☁️</span>
        {balon.map((isi, i) => {
          const salah = salahIni.has(isi);
          const ini = pecah === isi;
          return (
            <button
              key={`${nomor}-${isi}`}
              type="button"
              onClick={() => ketuk(isi)}
              disabled={salah}
              aria-label={`Balon ${isi}`}
              className={`relative flex flex-col items-center focus-visible:outline-4 focus-visible:outline-amber-400 ${ini ? 'animate-pecah' : salah ? 'opacity-30' : 'animate-melayang'}`}
              style={{ animationDelay: `${i * 0.4}s` }}
            >
              <span
                className="grid h-24 w-20 place-items-center rounded-[50%] text-3xl font-extrabold text-white shadow-[inset_-10px_-10px_0_rgba(0,0,0,0.12)] sm:h-32 sm:w-28 sm:text-4xl"
                style={{ backgroundColor: WARNA_BALON[i % WARNA_BALON.length] }}
              >
                {isi}
              </span>
              <span className="h-12 w-0.5 bg-stone-400 sm:h-16" aria-hidden />
            </button>
          );
        })}
      </div>
      <p className="h-8 text-2xl font-extrabold text-ilmu-800" aria-live="polite">
        {pesan}
      </p>
    </div>
  );
}
