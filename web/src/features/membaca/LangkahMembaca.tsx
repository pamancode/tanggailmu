// Tampilan langkah materi modul Membaca: huruf → suku kata → kata → kalimat.
import { TombolSuara } from '@/shared/components/TombolSuara';
import { useSuara } from '@/shared/lib/suara';
import { kataDalamKalimat, suaraDeretSuku, suaraKartuHuruf, suaraKata } from '@/shared/lib/teks-suara';

export function KartuHuruf({ huruf, gambar, kata, suara, audio }: { huruf: string; gambar: string; kata: string; suara?: string; audio?: string }) {
  const teks = suara ?? suaraKartuHuruf(huruf, kata);
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex items-end gap-3 font-extrabold text-orange-500">
        <span className="text-[5.5rem] leading-none sm:text-[9rem]">{huruf.toUpperCase()}</span>
        <span className="text-[3.5rem] leading-none text-orange-300 sm:text-[5rem]">{huruf.toLowerCase()}</span>
      </div>
      <span className="text-7xl sm:text-8xl" aria-hidden>
        {gambar}
      </span>
      <p className="text-3xl font-bold text-stone-800 sm:text-4xl">
        <span className="text-orange-500">{kata.charAt(0)}</span>
        {kata.slice(1)}
      </p>
      <TombolSuara teks={teks} audio={audio} besar />
    </div>
  );
}

/** Deretan suku kata; setiap kotak bisa diketuk untuk didengar. */
export function DeretSukuKata({ judul, suku }: { judul?: string; suku: string[] }) {
  const { ucapkan } = useSuara();
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      {judul && <p className="text-2xl font-bold text-stone-700">{judul}</p>}
      <div className="flex flex-wrap justify-center gap-3">
        {suku.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => ucapkan(s)}
            className="grid min-h-20 min-w-20 place-items-center rounded-3xl bg-orange-100 px-3 text-4xl font-extrabold sm:min-h-24 sm:min-w-24 sm:text-5xl text-orange-700 shadow-[0_5px_0_#fdba74] transition active:translate-y-1 active:shadow-none focus-visible:outline-4 focus-visible:outline-amber-400"
          >
            {s}
          </button>
        ))}
      </div>
      <TombolSuara teks={suaraDeretSuku(suku)} label="Baca semua" />
    </div>
  );
}

export function KataBergambar({ kata, suku, gambar }: { kata: string; suku: string[]; gambar: string }) {
  const { ucapkan } = useSuara();
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <span className="text-8xl" aria-hidden>
        {gambar}
      </span>
      <div className="flex items-center gap-2">
        {suku.map((s, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <span className="text-3xl text-stone-300" aria-hidden>·</span>}
            <button
              type="button"
              onClick={() => ucapkan(s)}
              className="rounded-2xl bg-orange-100 px-3 py-2 text-3xl font-extrabold text-orange-700 sm:px-4 sm:text-4xl focus-visible:outline-4 focus-visible:outline-amber-400"
            >
              {s}
            </button>
          </span>
        ))}
      </div>
      <p className="text-4xl font-extrabold text-stone-800 sm:text-5xl">{kata}</p>
      <TombolSuara teks={suaraKata(suku, kata)} besar />
    </div>
  );
}

export function Kalimat({ kalimat, gambar }: { kalimat: string; gambar?: string }) {
  const { ucapkan } = useSuara();
  const kata = kalimat.split(' ');
  const ucapanKata = kataDalamKalimat(kalimat);
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      {gambar && (
        <span className="text-8xl" aria-hidden>
          {gambar}
        </span>
      )}
      <p className="flex flex-wrap justify-center gap-x-2 gap-y-2 text-3xl font-extrabold text-stone-800 sm:gap-x-3 sm:text-5xl">
        {kata.map((k, i) => (
          <button key={i} type="button" onClick={() => ucapkan(ucapanKata[i])} className="rounded-xl px-1 hover:bg-orange-100 focus-visible:outline-4 focus-visible:outline-amber-400">
            {k}
          </button>
        ))}
      </p>
      <TombolSuara teks={kalimat} label="Baca kalimat" besar />
      <p className="text-sm text-stone-500">Ketuk setiap kata untuk mendengarnya.</p>
    </div>
  );
}
