// Daftar jenis langkah materi → komponen tampilannya.
// Untuk menambah jenis langkah baru: tambahkan tipenya di katalog/tipe.ts, lalu satu "case" di sini.
import { TombolLafal } from '@/shared/components/TombolLafal';
import type { Langkah } from '@/features/katalog/tipe';
import { DeretSukuKata, KartuHuruf, KataBergambar, Kalimat } from '@/features/membaca/LangkahMembaca';
import { HitungBenda, KartuAngka, NilaiTempat, PapanAngka } from '@/features/berhitung/LangkahBerhitung';
import { TombolSuara } from '@/shared/components/TombolSuara';
import { isiContoh } from '@/shared/lib/teks-suara';

export function TampilLangkah({ langkah }: { langkah: Langkah }) {
  switch (langkah.jenis) {
    case 'teks':
      return (
        <div className="flex flex-col items-center gap-4 text-center">
          {langkah.judul && <h3 className="text-2xl font-extrabold text-stone-800">{langkah.judul}</h3>}
          <p className={`max-w-xl leading-relaxed text-stone-700 ${langkah.isi.length > 120 ? "text-lg sm:text-xl" : "text-xl sm:text-2xl"}`}>{langkah.isi}</p>
          <TombolSuara teks={langkah.suara ?? langkah.isi} audio={langkah.audio} />
        </div>
      );
    case 'frasa':
      return (
        <div className="flex flex-col items-center gap-3 text-center">
          <p dir="auto" className="text-5xl leading-tight font-extrabold text-stone-900 sm:text-6xl">{langkah.asing}</p>
          {langkah.baca && (
            <div className="rounded-2xl bg-sky-50 px-4 py-2 ring-1 ring-sky-200">
              <p className="text-xs font-bold tracking-wide text-sky-600 uppercase">🗣️ Cara baca</p>
              <p className="text-2xl font-bold text-sky-800 sm:text-3xl">{langkah.baca}</p>
            </div>
          )}
          <p className="rounded-2xl bg-amber-50 px-4 py-2 text-xl text-stone-800 sm:text-2xl">= {langkah.arti}</p>
          <TombolLafal teks={langkah.asing} lang={langkah.lang} />
        </div>
      );
    case 'daftar':
      return (
        <div className="mx-auto w-full max-w-xl">
          {langkah.judul && <h3 className="mb-3 text-xl font-extrabold text-stone-800 sm:text-2xl">{langkah.judul}</h3>}
          <ul className="flex flex-col gap-2">
            {langkah.butir.map((b, i) => (
              <li key={i} className="flex gap-3 rounded-2xl bg-ilmu-50 p-3 text-lg leading-snug text-stone-800 sm:text-xl">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ilmu-500 text-sm font-bold text-white">{i + 1}</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'tips':
      return (
        <div className="mx-auto w-full max-w-xl rounded-3xl border-l-8 border-emerald-400 bg-emerald-50 p-4 text-lg leading-relaxed text-emerald-900 sm:text-xl">
          <span className="font-extrabold">✅ Tips: </span>
          {langkah.isi}
        </div>
      );
    case 'contoh':
      return (
        <div className="mx-auto w-full max-w-xl rounded-3xl border-l-8 border-amber-400 bg-amber-50 p-5">
          <h3 className="mb-2 flex items-center gap-2 text-xl font-extrabold text-amber-900">💡 {langkah.judul}</h3>
          <p className="text-lg leading-relaxed whitespace-pre-line text-stone-800 sm:text-2xl">{langkah.isi}</p>
          <div className="mt-3">
            <TombolSuara teks={langkah.suara ?? isiContoh(langkah.isi)} audio={langkah.audio} />
          </div>
        </div>
      );
    case 'kartu-huruf':
      return <KartuHuruf {...langkah} />;
    case 'suku-kata':
      return <DeretSukuKata judul={langkah.judul} suku={langkah.suku} />;
    case 'kata':
      return <KataBergambar {...langkah} />;
    case 'kalimat':
      return <Kalimat {...langkah} />;
    case 'kartu-angka':
      return <KartuAngka angka={langkah.angka} benda={langkah.benda} />;
    case 'hitung-benda':
      return <HitungBenda {...langkah} />;
    case 'nilai-tempat':
      return <NilaiTempat angka={langkah.angka} />;
    case 'papan-angka':
      return <PapanAngka sampai={langkah.sampai} />;
    default:
      return <p className="text-stone-500">Jenis materi belum didukung.</p>;
  }
}
