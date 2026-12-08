// Kerangka aplikasi untuk halaman yang butuh profil:
//   - Header atas: logo, pencarian materi (laptop), bintang, profil.
//   - Menu bawah (HP): Belajar · Main · Lencana · Profil.
import { useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useMatches, useNavigate } from 'react-router';
import { useProfilAktif, useProfil } from '@/features/profil/ProfilContext';
import { AvatarBulat } from '@/features/profil/AvatarBulat';
import { useTotalBintang } from '@/features/hadiah/progres';
import { alamatPelajaran, cariMateri, jalurAktifPertama } from '@/features/katalog/konten';

export function TataLetak() {
  const profil = useProfilAktif();
  const bintang = useTotalBintang(profil.id);
  const utama = jalurAktifPertama();
  const dasarBelajar = utama ? `/belajar/${utama.jenjang.id}/${utama.jalur.id}` : '/jenjang';
  // Mode fokus (belajar/latihan/bermain): menu bawah disembunyikan.
  const fokus = useMatches().some((m) => (m.handle as { fokus?: boolean } | undefined)?.fokus);

  return (
    <div className="min-h-dvh bg-ilmu-50">
      <header className="sticky top-0 z-20 border-b border-ilmu-100 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3 sm:h-16 sm:gap-3 sm:px-4">
          <Link to="/jenjang" className="flex min-h-11 min-w-11 items-center gap-2 rounded-xl focus-visible:outline-4 focus-visible:outline-amber-400">
            <img src={`${import.meta.env.BASE_URL}ikon/ikon-192.png`} alt="" width={40} height={40} className="size-9 sm:size-10" />
            <span className="hidden text-xl font-extrabold text-ilmu-800 sm:block">Tangga Ilmu</span>
          </Link>

          <PencarianMateri />

          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Menu utama">
            <TautanAtas ke="/jenjang">🏠 Jenjang</TautanAtas>
            <TautanAtas ke={`${dasarBelajar}/main`}>🎮 Main</TautanAtas>
            <TautanAtas ke="/lencana">🏅 Lencana</TautanAtas>
            <TautanAtas ke="/orang-tua">👪 Orang tua</TautanAtas>
          </nav>

          <span className="ml-auto flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1.5 font-extrabold text-amber-700 lg:ml-2" aria-label={`${bintang} bintang`}>
            ⭐ {bintang}
          </span>
          <MenuProfil />
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      {/* Menu bawah untuk HP */}
      <nav
        className={`fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 gap-1 border-t border-stone-100 bg-white/95 px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden ${fokus ? 'hidden' : ''}`}
        aria-label="Menu bawah"
      >
        <TautanBawah ke="/jenjang" ikon="🏠" label="Belajar" />
        <TautanBawah ke={`${dasarBelajar}/main`} ikon="🎮" label="Main" />
        <TautanBawah ke="/lencana" ikon="🏅" label="Lencana" />
        <TautanBawah ke="/" ikon={profil.avatar} label="Profil" akhir />
      </nav>
    </div>
  );
}

function TautanAtas({ ke, children }: { ke: string; children: ReactNode }) {
  return (
    <NavLink
      to={ke}
      className={({ isActive }) => `rounded-lg px-3 py-2 font-semibold transition ${isActive ? 'bg-ilmu-100 text-ilmu-800' : 'text-stone-600 hover:bg-stone-100'}`}
    >
      {children}
    </NavLink>
  );
}

function TautanBawah({ ke, ikon, label, akhir }: { ke: string; ikon: string; label: string; akhir?: boolean }) {
  return (
    <NavLink to={ke} end={akhir} className={({ isActive }) => `group flex h-16 flex-col items-center justify-center gap-0.5 text-xs font-bold transition active:scale-90 ${isActive ? 'text-ilmu-700' : 'text-stone-500'}`}>
      {({ isActive }) => (
        <>
          <span className={`grid h-8 w-14 place-items-center rounded-full text-2xl transition ${isActive ? 'bg-ilmu-100' : ''}`} aria-hidden>
            {ikon}
          </span>
          {label}
        </>
      )}
    </NavLink>
  );
}

function MenuProfil() {
  const profil = useProfilAktif();
  const { keluar } = useProfil();
  const navigasi = useNavigate();
  return (
    <button
      type="button"
      onClick={() => {
        keluar();
        navigasi('/');
      }}
      title="Ganti profil"
      className="hidden items-center gap-2 rounded-full py-1 pr-3 pl-1 hover:bg-stone-100 focus-visible:outline-4 focus-visible:outline-amber-400 lg:flex"
    >
      <AvatarBulat profil={profil} ukuran="kecil" />
      <span className="max-w-28 truncate font-bold text-stone-700">{profil.nama}</span>
    </button>
  );
}

/** Kotak pencarian materi (bekerja offline). Di HP muncul sebagai tombol 🔍. */
function PencarianMateri() {
  const [kata, setKata] = useState('');
  const [buka, setBuka] = useState(false);
  const navigasi = useNavigate();
  const hasil = cariMateri(kata);

  return (
    <div className="relative min-w-0 flex-1 lg:max-w-md">
      <button type="button" onClick={() => setBuka(true)} aria-label="Cari materi" className={`grid size-11 place-items-center rounded-full text-xl hover:bg-stone-100 sm:hidden ${buka ? 'hidden' : ''}`}>
        🔍
      </button>
      <div className={`${buka ? 'flex' : 'hidden'} items-center sm:flex`}>
        <input
          type="search"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          onBlur={() => setTimeout(() => setBuka(false), 150)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && hasil[0]) {
              navigasi(alamatPelajaran(hasil[0].pelajaran));
              setKata('');
            }
          }}
          placeholder="🔍 Cari materi, mis. huruf, tambah…"
          aria-label="Cari materi"
          className="h-11 w-full rounded-full border-2 border-stone-200 bg-stone-50 px-4 text-base focus:border-ilmu-400 focus:bg-white focus:outline-none"
        />
      </div>
      {kata.trim().length >= 2 && (
        <ul className="absolute top-12 right-0 left-0 z-30 max-h-80 overflow-y-auto rounded-2xl bg-white p-2 shadow-xl ring-1 ring-stone-200" role="listbox">
          {hasil.length === 0 && <li className="p-3 text-stone-500">Tidak ditemukan.</li>}
          {hasil.map(({ pelajaran, mapel, bab }) => (
            <li key={pelajaran.id}>
              <Link
                to={alamatPelajaran(pelajaran)}
                onClick={() => setKata('')}
                className="flex items-center gap-3 rounded-xl p-2 hover:bg-ilmu-50"
              >
                <span className="text-2xl" aria-hidden>
                  {pelajaran.ikon ?? mapel.info.ikon}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-bold text-stone-800">{pelajaran.judul}</span>
                  <span className="block truncate text-sm text-stone-500">
                    {mapel.info.nama} › {bab.info.nama}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
