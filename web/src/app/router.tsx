// Daftar halaman (routing).
import { createBrowserRouter, Navigate, Outlet } from 'react-router';
import { useProfil } from '@/features/profil/ProfilContext';
import { Memuat } from '@/shared/components/Layar';
import { TataLetak } from './TataLetak';
import { PembukaPage } from '@/features/profil/PembukaPage';
import { BuatProfilPage } from '@/features/profil/BuatProfilPage';
import { PilihJenjangPage } from '@/features/jenjang/PilihJenjangPage';
import { PilihJalurPage } from '@/features/jenjang/PilihJalurPage';
import { TataLetakBelajar } from '@/features/belajar/TataLetakBelajar';
import { PilihMapelPage } from '@/features/belajar/PilihMapelPage';
import { SilabusPage } from '@/features/belajar/SilabusPage';
import { TanggaPage } from '@/features/belajar/TanggaPage';
import { PelajaranPage } from '@/features/pelajaran/PelajaranPage';
import { LatihanPage } from '@/features/latihan/LatihanPage';
import { TantanganPage } from '@/features/latihan/TantanganPage';
import { DaftarPermainanPage } from '@/features/permainan/DaftarPermainanPage';
import { MainPage } from '@/features/permainan/MainPage';
import { LencanaPage } from '@/features/hadiah/LencanaPage';
import { OrangTuaPage } from '@/features/orang-tua/OrangTuaPage';
import { AkunPage } from '@/features/akun/AkunPage';
import { SelesaiGooglePage } from '@/features/akun/SelesaiGooglePage';

/** Halaman di dalamnya hanya bisa dibuka jika sudah memilih profil. */
function WajibProfil() {
  const { profil } = useProfil();
  if (profil === undefined) return <Memuat />;
  if (profil === null) return <Navigate to="/" replace />;
  return <Outlet />;
}

export const router = createBrowserRouter([
  { path: '/', element: <PembukaPage /> },
  { path: '/profil/baru', element: <BuatProfilPage /> },
  { path: '/orang-tua', element: <OrangTuaPage /> },
  { path: '/akun', element: <AkunPage /> },
  { path: '/akun/selesai', element: <SelesaiGooglePage /> },
  {
    element: <WajibProfil />,
    children: [
      {
        element: <TataLetak />,
        children: [
          { path: '/jenjang', element: <PilihJenjangPage /> },
          { path: '/lencana', element: <LencanaPage /> },
          { path: '/belajar/:jenjang', element: <PilihJalurPage /> },
          {
            path: '/belajar/:jenjang/:jalur',
            element: <TataLetakBelajar />,
            children: [
              { index: true, element: <PilihMapelPage /> },
              { path: 'silabus', element: <SilabusPage /> },
              { path: 'main', element: <DaftarPermainanPage /> },
              // handle.fokus = menu bawah HP disembunyikan agar layar lega saat belajar/bermain.
              { path: 'main/:permainan', element: <MainPage />, handle: { fokus: true } },
              { path: ':mapel', element: <TanggaPage /> },
              { path: ':mapel/tantangan', element: <TantanganPage />, handle: { fokus: true } },
              { path: ':mapel/:bab/:pelajaran', element: <PelajaranPage />, handle: { fokus: true } },
              { path: ':mapel/:bab/:pelajaran/latihan', element: <LatihanPage />, handle: { fokus: true } },
            ],
          },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' });
