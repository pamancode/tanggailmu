// Daftar jenis soal → komponen tampilannya.
// Untuk menambah jenis soal baru: tambahkan tipenya di katalog/tipe.ts, lalu satu "case" di sini.
import { useEffect } from 'react';
import { useParams } from 'react-router';
import { cariJenjang } from '@/features/katalog/konten';
import type { Soal } from '@/features/katalog/tipe';
import { TombolSuara } from '@/shared/components/TombolSuara';
import { TombolLafal } from '@/shared/components/TombolLafal';
import { useSuara } from '@/shared/lib/suara';
import { suaraSoal } from '@/shared/lib/teks-suara';
import { BarisBenda, HitungBenda } from '@/features/berhitung/LangkahBerhitung';
import { SusunKata } from '@/features/membaca/SusunKata';
import { PilihanJawaban } from './PilihanJawaban';

interface Props {
  soal: Soal;
  onBenar: (percobaanPertama: boolean) => void;
  onSalah: () => void;
}

export function TampilSoal({ soal, onBenar, onSalah }: Props) {
  const { ucapkan, tersedia } = useSuara();
  // Soal acak memakai rangkaian potongan kalimat; soal tetap memakai satu kalimat.
  const ucapanSoal = soal.suaraBagian ?? suaraSoal(soal);
  const bisaBersuara = !!ucapanSoal && tersedia(ucapanSoal, soal.audio);

  // Soal dibacakan otomatis hanya untuk jenjang anak; remaja & dewasa cukup tekan tombol suara.
  const anak = cariJenjang(useParams().jenjang)?.info.gaya === 'anak';
  useEffect(() => {
    const teks = ucapanSoal;
    if (!teks || !anak) return;
    const t = setTimeout(() => ucapkan(teks, soal.audio), 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soal]);

  const umum = { onBenar, onSalah };

  switch (soal.jenis) {
    case 'dengar-pilih':
      return (
        <div className="flex flex-col items-center gap-6">
          {bisaBersuara ? (
            <>
              <p className="text-xl font-bold text-stone-700">Dengarkan, lalu pilih yang benar!</p>
              <TombolSuara teks={ucapanSoal ?? soal.suara} audio={soal.audio} besar label="Dengarkan" />
            </>
          ) : (
            // Cadangan jika perangkat tidak bisa bersuara: tampilkan pertanyaannya sebagai tulisan.
            <p className="text-3xl font-extrabold text-stone-800">{soal.suara}</p>
          )}
          <div className="w-full">
            <PilihanJawaban pilihan={soal.pilihan.map((p) => <span className="text-5xl">{p}</span>)} label={(i) => soal.pilihan[i]} jawaban={soal.jawaban} {...umum} />
          </div>
        </div>
      );

    case 'pilih-gambar':
      return (
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="text-2xl font-bold text-stone-700">{soal.tanya}</p>
          {soal.kata && <p className="rounded-3xl bg-orange-50 px-6 py-3 text-5xl font-extrabold text-orange-700">{soal.kata}</p>}
          {!soal.kata && <TombolSuara teks={ucapanSoal ?? soal.tanya} audio={soal.audio} />}
          <div className="w-full">
            <PilihanJawaban
              pilihan={soal.pilihan.map((p) => (
                <>
                  <span className="text-6xl" aria-hidden>
                    {p.gambar}
                  </span>
                  {p.teks && <span className="text-xl">{p.teks}</span>}
                </>
              ))}
              label={(i) => soal.pilihan[i].teks ?? `Gambar ${i + 1}`}
              jawaban={soal.jawaban}
              {...umum}
            />
          </div>
        </div>
      );

    case 'pilihan-ganda': {
      // Ukuran huruf mengikuti pilihan terpanjang, agar semua tombol seragam.
      const terpanjang = Math.max(...soal.pilihan.map((p) => p.length));
      const ukuran = terpanjang > 14 ? 'text-base leading-snug font-bold sm:text-lg' : terpanjang > 6 ? 'text-xl sm:text-2xl' : 'text-4xl';
      return (
        <div className="flex flex-col items-center gap-5 text-center">
          {soal.gambar && (
            <span className="text-7xl" aria-hidden>
              {soal.gambar}
            </span>
          )}
          {/* Soal panjang (SMP ke atas) memakai huruf lebih kecil agar muat di layar HP. */}
          <p className={`font-extrabold text-stone-800 ${soal.tanya.length > 60 ? 'text-lg leading-snug sm:text-2xl' : soal.tanya.length > 25 ? 'text-xl sm:text-3xl' : 'text-3xl'}`}>{soal.tanya}</p>
          {ucapanSoal && <TombolSuara teks={ucapanSoal} audio={soal.audio} />}
          {soal.lafal && <TombolLafal teks={soal.lafal.teks} lang={soal.lafal.lang} />}
          <div className="w-full" dir="auto">
            <PilihanJawaban
              pilihan={soal.pilihan.map((p) => (
                <span className={ukuran}>{p}</span>
              ))}
              kolom={terpanjang > 9 ? 1 : undefined}
              label={(i) => soal.pilihan[i]}
              jawaban={soal.jawaban}
              {...umum}
            />
          </div>
        </div>
      );
    }

    case 'hitung-benda':
      return (
        <div className="flex flex-col items-center gap-5 text-center">
          {soal.operasi && soal.kanan !== undefined ? (
            <HitungBenda benda={soal.benda} kiri={soal.kiri} operasi={soal.operasi} kanan={soal.kanan} sembunyikanHasil />
          ) : (
            <>
              <p className="text-3xl font-extrabold text-stone-800">Ada berapa?</p>
              <BarisBenda benda={soal.benda} jumlah={soal.kiri} warnaLatar="bg-sky-50" />
            </>
          )}
          <div className="w-full">
            <PilihanJawaban pilihan={soal.pilihan.map((p) => <span className="text-5xl">{p}</span>)} label={(i) => String(soal.pilihan[i])} jawaban={soal.jawaban} {...umum} />
          </div>
        </div>
      );

    case 'susun-kata':
      return <SusunKata gambar={soal.gambar} suku={soal.suku} pemisah={soal.pemisah} tanya={soal.tanya} {...umum} />;

    default:
      return <p className="text-stone-500">Jenis soal belum didukung.</p>;
  }
}
