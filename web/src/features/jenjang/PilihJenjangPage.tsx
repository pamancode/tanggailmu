// Pilih jenjang: PAUD → TK → SD → SMP → SMA → SMK → Kuliah → Dewasa.
// Jenjang berstatus "segera" tampil terkunci.
import { Link } from 'react-router';
import { Layar } from '@/shared/components/Layar';
import { daftarJenjang } from '@/features/katalog/konten';
import { useProfilAktif } from '@/features/profil/ProfilContext';

export function PilihJenjangPage() {
  const profil = useProfilAktif();
  return (
    <Layar judul={`Halo, ${profil.nama}! 👋`} subjudul="Mau belajar di jenjang apa?" lebar="lebar">
      {/* Bagian khusus (mis. Belajar Bahasa) tampil terpisah dari jenjang sekolah */}
      {daftarJenjang
        .filter((j) => j.info.terpisah)
        .map((j) => (
          <Link
            key={j.id}
            to={`/belajar/${j.id}`}
            className="mb-5 flex items-center gap-4 rounded-3xl p-4 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-amber-400 sm:p-5"
            style={{ background: `linear-gradient(135deg, ${j.info.warna ?? '#0ea5e9'}, #6366f1)` }}
          >
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white/25 text-4xl" aria-hidden>
              {j.info.ikon}
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-xl font-extrabold sm:text-2xl">{j.info.nama}</span>
              <span className="text-sm text-white/90 sm:text-base">{j.info.keterangan}</span>
            </span>
            <span className="text-3xl" aria-hidden>➜</span>
          </Link>
        ))}

      <h2 className="mb-3 text-lg font-extrabold text-stone-700">🏫 Jenjang pendidikan</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {daftarJenjang.filter((j) => !j.info.terpisah).map((j) => {
          const aktif = j.info.status === 'aktif';
          const isi = (
            <>
              <span className="text-5xl sm:text-6xl" aria-hidden>
                {j.info.ikon}
              </span>
              <span className="text-xl font-extrabold">{j.info.nama}</span>
              {j.info.keterangan && <span className="text-xs opacity-80 sm:text-sm">{j.info.keterangan}</span>}
              {!aktif && (
                <span className="mt-1 rounded-full bg-stone-200 px-3 py-1 text-xs font-bold text-stone-600">🔒 Segera hadir</span>
              )}
            </>
          );
          const kelas =
            'flex h-full min-h-40 flex-col items-center justify-center gap-1 rounded-3xl p-3 text-center transition sm:min-h-44 sm:p-4';
          return (
            <li key={j.id}>
              {aktif ? (
                <Link
                  to={`/belajar/${j.id}`}
                  className={`${kelas} bg-white text-stone-800 shadow-md ring-4 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-amber-400`}
                  style={{ ['--tw-ring-color' as string]: j.info.warna ?? '#0b63e5' }}
                >
                  {isi}
                </Link>
              ) : (
                <div className={`${kelas} cursor-not-allowed bg-stone-100 text-stone-500 opacity-75 grayscale`} aria-disabled="true">
                  {isi}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Layar>
  );
}
