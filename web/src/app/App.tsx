// Akar aplikasi: penyedia data global + router.
import { RouterProvider } from 'react-router';
import { PengaturanProvider } from '@/shared/lib/pengaturan';
import { ProfilProvider } from '@/features/profil/ProfilContext';
import { AkunProvider } from '@/features/akun/AkunContext';
import { router } from './router';
import { pasangKembaliKeApk } from '@/features/akun/kembaliKeApk';

// APK: setelah masuk Google di Chrome, aplikasi dibuka lagi lewat alamat khusus.
pasangKembaliKeApk((alamat) => void router.navigate(alamat));

export function App() {
  return (
    <PengaturanProvider>
      <AkunProvider>
        <ProfilProvider>
          <RouterProvider router={router} />
        </ProfilProvider>
      </AkunProvider>
    </PengaturanProvider>
  );
}
