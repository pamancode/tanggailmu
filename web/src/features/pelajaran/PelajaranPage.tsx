// Halaman materi pelajaran.
//   - HP     : satu langkah per layar (kartu besar + tombol Lanjut), dibacakan otomatis.
//   - Laptop : semua langkah tampil berurutan seperti artikel dokumentasi.
import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { cariPelajaran, cariJenjang, cariJalur, cariMapel } from '@/features/katalog/konten';
import { Layar } from '@/shared/components/Layar';
import { Tombol, TombolLink } from '@/shared/components/Tombol';
import { hentikanSuara, useSuara } from '@/shared/lib/suara';
import { Remah } from '@/features/belajar/Remah';
import { suaraLangkah } from '@/shared/lib/teks-suara';
import { TampilLangkah } from './TampilLangkah';

export function PelajaranPage() {
  const { jenjang: j, jalur: jl, mapel: m, bab: b, pelajaran: slug } = useParams();
  const pelajaran = cariPelajaran(`${j}.${jl}.${m}.${b}.${slug}`);
  const [indeks, setIndeks] = useState(0);
  const { ucapkan } = useSuara();
  // Materi dibacakan otomatis hanya untuk jenjang anak (PAUD–SD).
  const anak = cariJenjang(j)?.info.gaya === 'anak';

  // Kembali ke langkah pertama saat pindah pelajaran.
  useEffect(() => setIndeks(0), [pelajaran?.id]);
  useEffect(() => hentikanSuara, []);

  const langkah = pelajaran?.langkah[indeks];

  // Bacakan langkah otomatis (hanya di layar kecil, agar laptop tetap tenang seperti membaca dokumen).
  useEffect(() => {
    if (!langkah || !anak || window.matchMedia('(min-width: 1024px)').matches) return;
    const teks = suaraLangkah(langkah);
    if (teks) {
      const t = setTimeout(() => ucapkan(teks, langkah.audio), 350);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [langkah]);

  if (!pelajaran) return <Navigate to={`/belajar/${j}/${jl}`} replace />;

  const jenjang = cariJenjang(j)!;
  const jalur = cariJalur(j, jl)!;
  const mapel = cariMapel(j, jl, m)!;
  const alamatTangga = `/belajar/${j}/${jl}/${m}`;
  const alamatLatihan = `${alamatTangga}/${b}/${slug}/latihan`;
  const total = pelajaran.langkah.length;
  const terakhir = indeks === total - 1;
  // Latihan ada jika ada soal tetap ATAU resep bank soal acak.
  const adaLatihan = pelajaran.latihan.length > 0 || (pelajaran.bank?.length ?? 0) > 0;
  const jumlahSoal = pelajaran.bank?.length ? (pelajaran.jumlahSoal ?? 6) : pelajaran.latihan.length;
  // Posisi pelajaran: bab ke berapa, pelajaran ke berapa.
  const iBab = mapel.bab.findIndex((x) => x.pelajaran.some((p) => p.id === pelajaran.id));
  const bab = mapel.bab[iBab];
  const iPel = bab?.pelajaran.findIndex((p) => p.id === pelajaran.id) ?? 0;
  const kartuTujuan = (
    <div className="mb-4 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-ilmu-100">
      <p className="text-sm font-bold text-ilmu-700">
        📍 {mapel.info.nama} › Bab {iBab + 1}: {bab?.info.nama} › Pelajaran {iPel + 1} dari {bab?.pelajaran.length}
      </p>
      {pelajaran.tujuan?.length ? (
        <div className="mt-2">
          <p className="font-extrabold text-stone-800">🎯 Setelah pelajaran ini kamu bisa:</p>
          <ul className="mt-1 list-disc pl-6 text-stone-700">
            {pelajaran.tujuan.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );

  return (
    <Layar kembaliKe={alamatTangga} judul={`${pelajaran.ikon ?? ''} ${pelajaran.judul}`} subjudul={pelajaran.ringkasan}>
      <Remah
        jejak={[
          { label: jenjang.info.nama, ke: `/belajar/${j}` },
          { label: jalur.info.nama, ke: `/belajar/${j}/${jl}` },
          { label: mapel.info.nama, ke: alamatTangga },
          { label: pelajaran.judul },
        ]}
      />

      {/* ---------- Mode HP: satu langkah per layar ---------- */}
      <div className="lg:hidden">
        {indeks === 0 && kartuTujuan}
        <div className="mb-4 flex gap-1.5" aria-label={`Langkah ${indeks + 1} dari ${total}`}>
          {pelajaran.langkah.map((_, i) => (
            <span key={i} className={`h-2.5 flex-1 rounded-full ${i <= indeks ? 'bg-ilmu-500' : 'bg-stone-200'}`} />
          ))}
        </div>
        <div key={indeks} className="animate-masuk rounded-3xl bg-white p-4 shadow-md sm:p-5">
          {langkah && <TampilLangkah langkah={langkah} />}
        </div>
        <div className="fixed inset-x-0 bottom-0 z-10 flex gap-3 bg-gradient-to-t from-ilmu-50 via-ilmu-50 px-3 pt-4 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <Tombol varian="kedua" ukuran="besar" disabled={indeks === 0} onClick={() => setIndeks((i) => i - 1)} aria-label="Sebelumnya">
            ◀
          </Tombol>
          {!terakhir ? (
            <Tombol ukuran="besar" className="flex-1" onClick={() => setIndeks((i) => i + 1)}>
              Lanjut ▶
            </Tombol>
          ) : adaLatihan ? (
            <TombolLink to={alamatLatihan} varian="sukses" ukuran="besar" className="flex-1">
              Ayo latihan! ✏️
            </TombolLink>
          ) : (
            <TombolLink to={alamatTangga} varian="sukses" ukuran="besar" className="flex-1">
              Selesai ✔
            </TombolLink>
          )}
        </div>
      </div>

      {/* ---------- Mode laptop: semua langkah seperti artikel ---------- */}
      <article className="hidden flex-col gap-6 lg:flex">
        {kartuTujuan}
        {pelajaran.langkah.map((l, i) => (
          <section key={i} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
            <TampilLangkah langkah={l} />
          </section>
        ))}
        <div className="flex items-center justify-between rounded-3xl bg-emerald-50 p-6 ring-1 ring-emerald-200">
          <div>
            <p className="text-xl font-extrabold text-emerald-900">Sudah paham?</p>
            <p className="text-emerald-800">
              {adaLatihan ? `Kerjakan ${jumlahSoal} soal latihan untuk mengumpulkan bintang (soal selalu diacak).` : 'Lanjutkan ke pelajaran berikutnya.'}
            </p>
          </div>
          <TombolLink to={adaLatihan ? alamatLatihan : alamatTangga} varian="sukses" ukuran="besar">
            {adaLatihan ? 'Mulai latihan ✏️' : 'Selesai ✔'}
          </TombolLink>
        </div>
        <Link to={alamatTangga} className="text-center text-stone-500 hover:underline">
          ← Kembali ke daftar {mapel.info.nama}
        </Link>
      </article>
    </Layar>
  );
}
