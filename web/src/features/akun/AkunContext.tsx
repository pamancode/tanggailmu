// Status akun: sudah masuk atau belum, dan status sinkron progres.
// Akun itu PILIHAN. Tanpa akun, aplikasi tetap jalan penuh (data hanya di perangkat ini).
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { api, GalatApi, KUNCI_TOKEN } from '@/shared/lib/api';
import { hapusDataPerangkat, sinkronkan } from './sinkron';

export interface InfoAkun {
  email: string;
  untukAnak: boolean;
  pakaiGoogle: boolean;
  pakaiKataSandi: boolean;
}

type StatusSinkron = 'diam' | 'menyinkron' | 'berhasil' | 'offline' | 'gagal';

interface NilaiKonteks {
  akun: InfoAkun | null;
  status: StatusSinkron;
  terakhirSinkron: number | null;
  pesanGagal: string | null;
  /** Dipanggil setelah daftar/masuk berhasil. */
  simpanSesi: (token: string, akun?: InfoAkun) => Promise<void>;
  sinkronSekarang: () => Promise<void>;
  keluar: (hapusData: boolean) => Promise<void>;
  hapusAkun: () => Promise<void>;
}

const KUNCI_AKUN = 'tanggailmu.akun';
const KUNCI_WAKTU = 'tanggailmu.terakhirSinkron';
const Konteks = createContext<NilaiKonteks | null>(null);

const bacaAkun = (): InfoAkun | null => {
  try {
    return localStorage.getItem(KUNCI_TOKEN) ? JSON.parse(localStorage.getItem(KUNCI_AKUN) ?? 'null') : null;
  } catch {
    return null;
  }
};

export function AkunProvider({ children }: { children: ReactNode }) {
  const [akun, setAkun] = useState<InfoAkun | null>(bacaAkun);
  const [status, setStatus] = useState<StatusSinkron>('diam');
  const [pesanGagal, setPesanGagal] = useState<string | null>(null);
  const [terakhirSinkron, setTerakhir] = useState<number | null>(() => Number(localStorage.getItem(KUNCI_WAKTU)) || null);
  const sedangJalan = useRef(false);
  const ulangi = useRef(false);

  const bersihkanSesi = useCallback(() => {
    localStorage.removeItem(KUNCI_TOKEN);
    localStorage.removeItem(KUNCI_AKUN);
    localStorage.removeItem(KUNCI_WAKTU);
    setAkun(null);
    setTerakhir(null);
    setStatus('diam');
  }, []);

  const sinkronSekarang = useCallback(async () => {
    if (!localStorage.getItem(KUNCI_TOKEN)) return;
    if (!navigator.onLine) return setStatus('offline');
    if (sedangJalan.current) {
      ulangi.current = true; // ada perubahan baru saat sinkron berjalan → ulangi setelahnya
      return;
    }
    sedangJalan.current = true;
    setStatus('menyinkron');
    try {
      await sinkronkan();
      const kini = Date.now();
      localStorage.setItem(KUNCI_WAKTU, String(kini));
      setTerakhir(kini);
      setStatus('berhasil');
      setPesanGagal(null);
    } catch (e) {
      if (e instanceof GalatApi && e.status === 401) bersihkanSesi();
      else {
        setStatus(e instanceof GalatApi && e.status === 0 ? 'offline' : 'gagal');
        setPesanGagal(e instanceof Error ? e.message : String(e));
      }
    } finally {
      sedangJalan.current = false;
      if (ulangi.current) {
        ulangi.current = false;
        setTimeout(() => void sinkronSekarang(), 500);
      }
    }
  }, [bersihkanSesi]);

  // Sinkron otomatis: saat aplikasi dibuka, saat internet kembali, dan setelah ada progres baru.
  useEffect(() => {
    let jeda: ReturnType<typeof setTimeout>;
    const minta = () => {
      clearTimeout(jeda);
      jeda = setTimeout(() => void sinkronSekarang(), 1500);
    };
    const offline = () => localStorage.getItem(KUNCI_TOKEN) && setStatus('offline');
    window.addEventListener('tangga:sinkron', minta);
    window.addEventListener('online', minta);
    window.addEventListener('offline', offline);
    minta();
    return () => {
      clearTimeout(jeda);
      window.removeEventListener('tangga:sinkron', minta);
      window.removeEventListener('online', minta);
      window.removeEventListener('offline', offline);
    };
  }, [sinkronSekarang]);

  const simpanSesi = useCallback(
    async (token: string, info?: InfoAkun) => {
      localStorage.setItem(KUNCI_TOKEN, token);
      const data = info ?? (await api<InfoAkun>('/akun/saya'));
      localStorage.setItem(KUNCI_AKUN, JSON.stringify(data));
      setAkun(data);
      await sinkronSekarang();
    },
    [sinkronSekarang],
  );

  const keluar = useCallback(
    async (hapusData: boolean) => {
      await sinkronSekarang(); // simpan progres terakhir dulu
      await api('/akun/keluar', { data: {} }).catch(() => undefined);
      bersihkanSesi();
      if (hapusData) {
        await hapusDataPerangkat();
        localStorage.removeItem('tanggailmu.profilAktif');
      }
    },
    [sinkronSekarang, bersihkanSesi],
  );

  const hapusAkun = useCallback(async () => {
    await api('/akun/saya', { metode: 'DELETE' });
    bersihkanSesi();
  }, [bersihkanSesi]);

  return (
    <Konteks.Provider value={{ akun, status, terakhirSinkron, pesanGagal, simpanSesi, sinkronSekarang, keluar, hapusAkun }}>{children}</Konteks.Provider>
  );
}

export function useAkun() {
  const k = useContext(Konteks);
  if (!k) throw new Error('useAkun harus di dalam <AkunProvider>');
  return k;
}

/** "baru saja", "5 menit lalu", "2 jam lalu", … */
export function waktuLalu(ms: number | null): string {
  if (!ms) return 'belum pernah';
  const detik = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if (detik < 60) return 'baru saja';
  if (detik < 3600) return `${Math.floor(detik / 60)} menit lalu`;
  if (detik < 86400) return `${Math.floor(detik / 3600)} jam lalu`;
  return `${Math.floor(detik / 86400)} hari lalu`;
}
