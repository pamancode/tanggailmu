// Beranda: sapaan + lanjutkan belajar + pilih jenjang (PAUD → Dewasa) + Belajar Bahasa.
// HP: satu kolom, kartu sapaan di atas. Laptop: dua kolom, panel ringkasan di kanan.
import { Link } from 'react-router';
import { Layar } from '@/shared/components/Layar';
import { alamatPelajaran, cariMapel, cariPelajaran, daftarJenjang, pelajaranBerikutnya } from '@/features/katalog/konten';
import { useProfilAktif } from '@/features/profil/ProfilContext';
import { AvatarBulat } from '@/features/profil/AvatarBulat';
import { useLencanaDimiliki, useProgres, useTotalBintang } from '@/features/hadiah/progres';
import type { Jenjang, Pelajaran } from '@/features/katalog/tipe';

const gradasi = (warna: string) => `linear-gradient(140deg, ${warna}, color-mix(in oklab, ${warna} 62%, #1e1b4b))`;

function sapaanWaktu() {
  const jam = new Date().getHours();
  if (jam < 11) return 'Selamat pagi';
  if (jam < 15) return 'Selamat siang';
  if (jam < 18) return 'Selamat sore';
  return 'Selamat malam';
}

export function PilihJenjangPage() {
  const profil = useProfilAktif();
  const progres = useProgres(profil.id);
  const bintang = useTotalBintang(profil.id);
  const lencana = useLencanaDimiliki(profil.id);

  // Pelajaran terakhir yang dibuka → sarankan pelajaran berikutnya (atau ulangi yang sama jika sudah habis).
  let lanjut: Pelajaran | undefined;
  let selesai = 0;
  if (progres) {
    const terakhir = [...progres.values()].filter((p) => p.jenis === 'pelajaran').sort((a, b) => b.terakhir - a.terakhir)[0];
    const p = cariPelajaran(terakhir?.kunci);
    if (p) lanjut = pelajaranBerikutnya(p) ?? p;
    selesai = [...progres.values()].filter((p) => p.jenis === 'pelajaran').length;
  }
  const mapelLanjut = lanjut ? cariMapel(lanjut.jenjangId, lanjut.jalurId, lanjut.mapelId) : undefined;

  const bahasa = daftarJenjang.filter((j) => j.info.terpisah);
  const sekolah = daftarJenjang.filter((j) => !j.info.terpisah);

  const kartuLanjut = lanjut ? (
    <Link
      to={alamatPelajaran(lanjut)}
      className="flex items-center gap-3 rounded-2xl bg-white p-3 text-left text-stone-800 shadow-sm transition hover:shadow-md active:scale-[0.98] focus-visible:outline-4 focus-visible:outline-amber-400"
    >
      <span
        className="grid size-12 shrink-0 place-items-center rounded-xl text-2xl"
        style={{ backgroundColor: `color-mix(in oklab, ${mapelLanjut?.info.warna ?? '#0b63e5'} 15%, white)` }}
        aria-hidden
      >
        {lanjut.ikon ?? mapelLanjut?.info.ikon ?? '📘'}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-bold tracking-wide text-ilmu-600 uppercase">Lanjutkan</span>
        <span className="block truncate font-extrabold">{lanjut.judul}</span>
        {mapelLanjut && <span className="block truncate text-sm text-stone-500">{mapelLanjut.info.nama}</span>}
      </span>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ilmu-500 text-lg text-white" aria-hidden>
        ▶
      </span>
    </Link>
  ) : null;

  return (
    <Layar lebar="penuh">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-8">
        {/* ---------- Kolom utama ---------- */}
        <div className="flex min-w-0 flex-col gap-6">
          {/* Kartu sapaan */}
          <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ilmu-500 via-ilmu-600 to-indigo-700 p-5 text-white shadow-lg sm:p-7">
            <div aria-hidden className="pointer-events-none absolute -top-16 -right-10 size-56 rounded-full bg-white/10" />
            <div aria-hidden className="pointer-events-none absolute -bottom-20 right-24 size-40 rounded-full bg-white/10" />
            <div className="relative flex items-center gap-4">
              <span className="rounded-full bg-white/25 p-1">
                <AvatarBulat profil={profil} ukuran="sedang" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-white/80 sm:text-base">{sapaanWaktu()} 👋</p>
                <h1 className="truncate text-2xl font-extrabold sm:text-3xl">Halo, {profil.nama}!</h1>
              </div>
            </div>
            <p className="relative mt-3 text-base text-white/90 sm:text-lg">
              {lanjut ? 'Yuk, lanjutkan belajarmu hari ini.' : 'Mau belajar apa hari ini? Pilih jenjang di bawah.'}
            </p>

            {/* Ringkasan kecil (HP) */}
            <div className="relative mt-4 flex gap-2 lg:hidden">
              <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-bold">⭐ {bintang} bintang</span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-bold">🏅 {lencana.length} lencana</span>
            </div>
            {kartuLanjut && <div className="relative mt-4 lg:hidden">{kartuLanjut}</div>}
          </section>

          {/* Belajar Bahasa */}
          {bahasa.map((j) => (
            <Link
              key={j.id}
              to={`/belajar/${j.id}`}
              className="group relative flex items-center gap-4 overflow-hidden rounded-3xl p-4 text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] focus-visible:outline-4 focus-visible:outline-amber-400 sm:p-5"
              style={{ background: `linear-gradient(120deg, ${j.info.warna ?? '#0ea5e9'}, #6366f1 60%, #a855f7)` }}
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/25 text-4xl sm:size-16" aria-hidden>
                {j.info.ikon}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="text-xl font-extrabold sm:text-2xl">{j.info.nama}</span>
                <span className="line-clamp-2 text-sm text-white/90 sm:text-base">{j.info.keterangan}</span>
              </span>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/25 text-xl transition group-hover:translate-x-1" aria-hidden>
                ➜
              </span>
            </Link>
          ))}

          {/* Jenjang sekolah */}
          <section>
            <h2 className="mb-3 text-lg font-extrabold text-stone-800 sm:text-xl">🏫 Pilih jenjang</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
              {sekolah.map((j) => (
                <li key={j.id}>
                  <KartuJenjang jenjang={j} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* ---------- Panel kanan (laptop) ---------- */}
        <aside className="hidden flex-col gap-4 lg:flex">
          <div className="sticky top-24 flex flex-col gap-4">
            {kartuLanjut ? (
              <div className="rounded-3xl bg-ilmu-100/70 p-3">{kartuLanjut}</div>
            ) : (
              <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-100">
                <p className="text-3xl" aria-hidden>
                  🚀
                </p>
                <p className="mt-2 font-extrabold text-stone-800">Belum ada pelajaran</p>
                <p className="text-sm text-stone-500">Pilih jenjang, lalu mulai pelajaran pertamamu. Progresnya akan muncul di sini.</p>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 rounded-3xl bg-white p-4 text-center shadow-sm ring-1 ring-stone-100">
              <Angka ikon="⭐" nilai={bintang} label="bintang" />
              <Angka ikon="🏅" nilai={lencana.length} label="lencana" />
              <Angka ikon="✅" nilai={selesai} label="selesai" />
            </div>

            <Link
              to="/lencana"
              className="flex items-center gap-3 rounded-3xl bg-gradient-to-r from-amber-400 to-orange-400 p-4 font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="text-3xl" aria-hidden>
                🏆
              </span>
              <span className="flex-1">Lihat koleksi lencana</span>
              <span aria-hidden>➜</span>
            </Link>

            <p className="rounded-3xl bg-white/60 p-4 text-sm text-stone-500 ring-1 ring-stone-100">
              💡 <b className="text-stone-700">Tips:</b> belajar sebentar tapi rutin, misalnya 10 menit setiap hari, lebih ampuh daripada lama tapi jarang.
            </p>
          </div>
        </aside>
      </div>
    </Layar>
  );
}

function KartuJenjang({ jenjang: j }: { jenjang: Jenjang }) {
  const aktif = j.info.status === 'aktif';
  const warna = j.info.warna ?? '#0b63e5';
  const isi = (
    <>
      <span aria-hidden className="pointer-events-none absolute -top-6 -right-6 size-24 rounded-full bg-white/15" />
      <span className="grid size-14 place-items-center rounded-2xl bg-white/90 text-4xl shadow-sm sm:size-16 sm:text-5xl" aria-hidden>
        {j.info.ikon}
      </span>
      <span className="mt-auto">
        <span className="block text-xl font-extrabold sm:text-2xl">{j.info.nama}</span>
        {j.info.keterangan && <span className="line-clamp-2 block text-xs text-white/85 sm:text-sm">{j.info.keterangan}</span>}
      </span>
      {!aktif && <span className="self-start rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-stone-600">🔒 Segera hadir</span>}
    </>
  );
  const kelas = 'relative flex h-full min-h-44 flex-col gap-3 overflow-hidden rounded-3xl p-4 text-left text-white transition sm:min-h-48 sm:p-5';
  return aktif ? (
    <Link
      to={`/belajar/${j.id}`}
      className={`${kelas} shadow-md hover:-translate-y-1 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-amber-400 active:scale-95`}
      style={{ background: gradasi(warna) }}
    >
      {isi}
    </Link>
  ) : (
    <div className={`${kelas} cursor-not-allowed opacity-60 grayscale`} style={{ background: gradasi(warna) }} aria-disabled="true">
      {isi}
    </div>
  );
}

function Angka({ ikon, nilai, label }: { ikon: string; nilai: number; label: string }) {
  return (
    <div>
      <div className="text-xl" aria-hidden>
        {ikon}
      </div>
      <div className="text-2xl font-extrabold text-stone-800">{nilai}</div>
      <div className="text-xs text-stone-500">{label}</div>
    </div>
  );
}
