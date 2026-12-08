// Halaman pembuka.
// HP: ringkas seperti aplikasi (logo, tombol besar, pilih profil).
// Laptop: halaman sambutan dua kolom + penjelasan singkat fitur, agar pengunjung baru langsung paham.
import { Link, useNavigate } from 'react-router';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/shared/db/db';
import { TombolLink } from '@/shared/components/Tombol';
import { useProfil } from './ProfilContext';
import { AvatarBulat } from './AvatarBulat';
import { KartuAkun } from '@/features/akun/KartuAkun';
import { useAkun } from '@/features/akun/AkunContext';
import { daftarJenjang, semuaPelajaran } from '@/features/katalog/konten';

// Angka untuk ditampilkan (dihitung sekali dari materi).
const JUMLAH_PELAJARAN = semuaPelajaran().length;
const JENJANG_SEKOLAH = daftarJenjang.filter((j) => !j.info.terpisah);
const JUMLAH_BAHASA = daftarJenjang.filter((j) => j.info.terpisah).reduce((n, j) => n + j.jalur.length, 0);
const bulatkan = (n: number) => (n >= 100 ? `${Math.floor(n / 100) * 100}+` : String(n));

const ANGKA = [
  { nilai: bulatkan(JUMLAH_PELAJARAN), label: 'pelajaran' },
  { nilai: String(JENJANG_SEKOLAH.length), label: 'jenjang' },
  { nilai: String(JUMLAH_BAHASA), label: 'bahasa' },
  { nilai: '100%', label: 'gratis' },
];

const FITUR = [
  { ikon: '🪜', judul: 'Dari PAUD sampai dewasa', isi: 'Mulai dari mengenal huruf sampai materi kuliah dan keterampilan kerja.' },
  { ikon: '🌍', judul: 'Belajar bahasa asing', isi: 'Inggris, Jepang, Korea, Mandarin, Arab, dan lainnya, lengkap dengan cara baca dan suara.' },
  { ikon: '📴', judul: 'Jalan tanpa internet', isi: 'Cukup dibuka sekali. Setelah itu bisa dipakai di mana saja, bahkan saat sinyal hilang.' },
  { ikon: '🛡️', judul: 'Aman untuk anak', isi: 'Tanpa iklan, tanpa pelacak. Progres tersimpan di perangkat sendiri.' },
];

export function PembukaPage() {
  const daftar = useLiveQuery(() => db.profil.orderBy('id').toArray(), []);
  const { pilihProfil } = useProfil();
  const navigasi = useNavigate();
  const { akun } = useAkun();

  const pilihan =
    daftar === undefined ? null : daftar.length === 0 ? (
      <div className="flex flex-col items-center gap-2 lg:items-start">
        <TombolLink to="/profil/baru" ukuran="besar" className="text-2xl shadow-lg shadow-ilmu-500/30">
          🚀 Mulai Belajar
        </TombolLink>
        <p className="text-sm text-stone-500">Tanpa daftar. Cukup pilih nama panggilan.</p>
      </div>
    ) : (
      <section className="w-full">
        <h2 className="mb-3 text-xl font-extrabold text-ilmu-900 sm:text-2xl">Siapa yang mau belajar?</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {daftar.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => {
                  pilihProfil(p.id);
                  navigasi('/jenjang');
                }}
                className="flex w-full flex-col items-center gap-2 rounded-3xl bg-white p-4 shadow-md ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-4 focus-visible:outline-amber-400 active:scale-95 sm:p-5"
              >
                <AvatarBulat profil={p} ukuran="besar" />
                <span className="max-w-full truncate text-lg font-bold text-stone-800 sm:text-xl">{p.nama}</span>
              </button>
            </li>
          ))}
          <li>
            <Link
              to="/profil/baru"
              className="flex h-full min-h-40 w-full flex-col items-center justify-center gap-2 rounded-3xl border-4 border-dashed border-ilmu-200 p-4 text-ilmu-700 transition hover:bg-white focus-visible:outline-4 focus-visible:outline-amber-400 active:scale-95"
            >
              <span className="text-5xl" aria-hidden>
                ➕
              </span>
              <span className="text-lg font-bold">Tambah profil</span>
            </Link>
          </li>
        </ul>
      </section>
    );

  return (
    <main className="relative min-h-dvh overflow-hidden bg-gradient-to-b from-white via-ilmu-50 to-ilmu-100">
      {/* Hiasan latar: lingkaran warna lembut */}
      <div aria-hidden className="pointer-events-none absolute -top-32 -left-24 size-96 rounded-full bg-sky-200/50 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-40 -right-24 size-96 rounded-full bg-fuchsia-200/40 blur-3xl" />

      {/* ---------- Bagian utama ---------- */}
      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-4 pt-6 pb-8 text-center lg:min-h-[85dvh] lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-12 lg:text-left">
        {/* Logo: di HP paling atas, di laptop kolom kanan */}
        <div className="relative mx-auto w-full max-w-sm lg:order-2 lg:max-w-none">
          <div className="rounded-[2.5rem] bg-white/70 p-2 shadow-xl ring-1 ring-white backdrop-blur lg:p-6">
            <img
              src={`${import.meta.env.BASE_URL}logo-tangga-ilmu.webp`}
              alt="Tangga Ilmu — Naik Bersama Pengetahuan"
              width={960}
              height={640}
              className="h-auto w-full"
            />
          </div>
          <span aria-hidden className="absolute -top-5 -left-4 hidden animate-melayang text-5xl lg:block">
            📚
          </span>
          <span aria-hidden className="absolute -right-4 -bottom-6 hidden animate-melayang text-5xl [animation-delay:1.2s] lg:block">
            ⭐
          </span>
          <span aria-hidden className="absolute top-1/2 -right-7 hidden animate-melayang text-4xl [animation-delay:0.6s] lg:block">
            🎯
          </span>
        </div>

        <div className="flex flex-col items-center gap-5 lg:order-1 lg:items-start lg:gap-7">
          <span className="hidden rounded-full bg-white px-4 py-1.5 text-sm font-bold text-ilmu-700 shadow-sm ring-1 ring-ilmu-100 sm:inline-block">
            ✨ Gratis · Tanpa iklan · Bisa tanpa internet
          </span>

          <div>
            <h1 className="text-3xl leading-tight font-extrabold tracking-tight text-ilmu-900 sm:text-4xl lg:text-6xl lg:leading-[1.05]">
              Belajar apa saja,{' '}
              <span className="bg-gradient-to-r from-ilmu-500 via-sky-500 to-fuchsia-500 bg-clip-text text-transparent">naik setahap demi setahap.</span>
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-base text-stone-600 sm:text-lg lg:mx-0 lg:mt-4 lg:text-xl">
              Untuk anak, remaja, sampai orang dewasa. Belajar di mana saja dan kapan saja, tanpa biaya.
            </p>
          </div>

          {pilihan}

          {/* Angka singkat */}
          <dl className="grid w-full max-w-lg grid-cols-4 gap-1 rounded-3xl bg-white/80 p-3 shadow-sm ring-1 ring-white backdrop-blur sm:gap-3 sm:p-4">
            {ANGKA.map((a) => (
              <div key={a.label} className="flex flex-col items-center lg:items-start">
                <dt className="order-2 text-xs text-stone-500 sm:text-sm">{a.label}</dt>
                <dd className="order-1 text-xl font-extrabold text-ilmu-700 sm:text-2xl">{a.nilai}</dd>
              </div>
            ))}
          </dl>

          <div className="w-full max-w-lg empty:hidden">
            <KartuAkun />
          </div>
        </div>
      </div>

      {/* ---------- Penjelasan fitur ---------- */}
      <section className="relative mx-auto max-w-6xl px-4 pb-6 lg:px-8 lg:pb-14">
        <h2 className="mb-6 hidden text-center text-3xl font-extrabold text-ilmu-900 lg:block">Kenapa Tangga Ilmu?</h2>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {FITUR.map((f) => (
            <li key={f.judul} className="rounded-3xl bg-white p-4 text-left shadow-sm ring-1 ring-stone-100 transition lg:p-6 lg:hover:-translate-y-1 lg:hover:shadow-lg">
              <span className="grid size-11 place-items-center rounded-2xl bg-ilmu-50 text-2xl lg:size-14 lg:text-3xl" aria-hidden>
                {f.ikon}
              </span>
              <h3 className="mt-3 text-base leading-snug font-extrabold text-stone-800 lg:text-lg">{f.judul}</h3>
              <p className="mt-1 hidden text-sm text-stone-600 sm:block lg:text-base">{f.isi}</p>
            </li>
          ))}
        </ul>

        {/* Deretan jenjang (laptop) */}
        <div className="mt-10 hidden flex-wrap justify-center gap-3 lg:flex">
          {JENJANG_SEKOLAH.map((j) => (
            <span
              key={j.id}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-base font-bold text-white shadow-sm"
              style={{ backgroundColor: j.info.warna ?? '#0b63e5' }}
            >
              <span aria-hidden>{j.info.ikon}</span>
              {j.info.nama}
            </span>
          ))}
        </div>
      </section>

      <footer className="relative flex flex-col items-center gap-1 px-4 pb-10 text-center">
        <Link to="/orang-tua" className="rounded-lg px-3 py-2 text-base font-semibold text-stone-500 underline-offset-4 hover:underline">
          👪 Halaman orang tua
        </Link>
        <p className="text-sm text-stone-400">
          {akun ? 'Progres tersimpan di perangkat ini dan di akunmu.' : 'Tanpa akun, semua data hanya tersimpan di perangkat ini.'}
        </p>
      </footer>
    </main>
  );
}
