// Menyimpan profil yang sedang aktif (siapa yang sedang belajar di perangkat ini).
import { createContext, useContext, useState, type ReactNode } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Profil } from '@/shared/db/db';

const KUNCI = 'tanggailmu.profilAktif';

interface NilaiKonteks {
  /** undefined = masih memuat, null = belum ada profil yang dipilih */
  profil: Profil | null | undefined;
  pilihProfil: (id: number) => void;
  keluar: () => void;
}

const Konteks = createContext<NilaiKonteks | null>(null);

export function ProfilProvider({ children }: { children: ReactNode }) {
  const [idAktif, setIdAktif] = useState<number | null>(() => Number(localStorage.getItem(KUNCI)) || null);

  // Hasil query menyertakan id yang diminta. Saat id baru saja berganti, useLiveQuery masih
  // mengembalikan hasil lama sesaat — itu kita anggap "masih memuat" agar halaman tidak
  // salah mengira belum ada profil lalu melempar pengguna ke halaman pembuka.
  const hasil = useLiveQuery(
    async () => ({ id: idAktif, profil: idAktif ? ((await db.profil.get(idAktif)) ?? null) : null }),
    [idAktif],
  );
  const profil = hasil && hasil.id === idAktif ? hasil.profil : undefined;

  const pilihProfil = (id: number) => {
    localStorage.setItem(KUNCI, String(id));
    setIdAktif(id);
  };
  const keluar = () => {
    localStorage.removeItem(KUNCI);
    setIdAktif(null);
  };

  return <Konteks.Provider value={{ profil, pilihProfil, keluar }}>{children}</Konteks.Provider>;
}

export function useProfil() {
  const k = useContext(Konteks);
  if (!k) throw new Error('useProfil harus di dalam <ProfilProvider>');
  return k;
}

/** Untuk halaman yang pasti sudah punya profil (dibungkus <WajibProfil>). */
export function useProfilAktif(): Profil {
  const { profil } = useProfil();
  if (!profil) throw new Error('Belum ada profil aktif');
  return profil;
}
