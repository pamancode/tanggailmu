// Halaman pembuka: logo + pilih profil ("Siapa yang mau belajar?").
import { Link, useNavigate } from 'react-router';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/shared/db/db';
import { TombolLink } from '@/shared/components/Tombol';
import { useProfil } from './ProfilContext';
import { AvatarBulat } from './AvatarBulat';
import { KartuAkun } from '@/features/akun/KartuAkun';
import { useAkun } from '@/features/akun/AkunContext';

export function PembukaPage() {
  const daftar = useLiveQuery(() => db.profil.orderBy('id').toArray(), []);
  const { pilihProfil } = useProfil();
  const navigasi = useNavigate();
  const { akun } = useAkun();

  return (
    <main className="min-h-dvh bg-gradient-to-b from-white via-ilmu-50 to-ilmu-100">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-8 text-center">
        <img
          src={`${import.meta.env.BASE_URL}logo-tangga-ilmu.webp`}
          alt="Tangga Ilmu — Naik Bersama Pengetahuan"
          width={960}
          height={640}
          className="h-auto w-full max-w-md"
        />
        <p className="mt-2 max-w-md text-lg text-stone-600">
          Belajar gratis untuk semua, di mana saja, kapan saja. Tanpa iklan.
        </p>

        {daftar === undefined ? null : daftar.length === 0 ? (
          <div className="mt-8 flex flex-col items-center gap-4">
            <TombolLink to="/profil/baru" ukuran="besar" className="text-2xl">
              🚀 Mulai Belajar
            </TombolLink>
          </div>
        ) : (
          <section className="mt-8 w-full">
            <h1 className="mb-4 text-2xl font-extrabold text-ilmu-900">Siapa yang mau belajar?</h1>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {daftar.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => {
                      pilihProfil(p.id);
                      navigasi('/jenjang');
                    }}
                    className="flex w-full flex-col items-center gap-2 rounded-3xl bg-white p-5 shadow-md ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-4 focus-visible:outline-amber-400"
                  >
                    <AvatarBulat profil={p} ukuran="besar" />
                    <span className="max-w-full truncate text-xl font-bold text-stone-800">{p.nama}</span>
                  </button>
                </li>
              ))}
              <li>
                <Link
                  to="/profil/baru"
                  className="flex h-full min-h-44 w-full flex-col items-center justify-center gap-2 rounded-3xl border-4 border-dashed border-ilmu-200 p-5 text-ilmu-700 transition hover:bg-white focus-visible:outline-4 focus-visible:outline-amber-400"
                >
                  <span className="text-5xl" aria-hidden>➕</span>
                  <span className="text-lg font-bold">Tambah profil</span>
                </Link>
              </li>
            </ul>
          </section>
        )}

        <div className="mt-8 w-full max-w-md">
          <KartuAkun />
        </div>

        <Link to="/orang-tua" className="mt-6 rounded-lg px-3 py-2 text-base font-semibold text-stone-500 underline-offset-4 hover:underline">
          👪 Halaman orang tua
        </Link>
        <p className="mt-2 text-sm text-stone-400">
          {akun ? 'Progres tersimpan di perangkat ini dan di akunmu.' : 'Tanpa akun, semua data hanya tersimpan di perangkat ini.'}
        </p>
      </div>
    </main>
  );
}
