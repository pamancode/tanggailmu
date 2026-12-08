// Pengaturan perangkat (suara, ukuran huruf). Disimpan di localStorage.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface Pengaturan {
  suara: boolean;
  hurufBesar: boolean;
  /** Suara bahasa Indonesia pilihan orang tua (voiceURI). Kosong = otomatis yang paling natural. */
  suaraPilihan?: string;
  /** Kecepatan bicara: 0.75 pelan, 0.9 sedang, 1 normal. */
  kecepatanSuara: number;
}

const KUNCI = 'tanggailmu.pengaturan';
const BAWAAN: Pengaturan = { suara: true, hurufBesar: false, kecepatanSuara: 0.9 };

function muat(): Pengaturan {
  try {
    return { ...BAWAAN, ...JSON.parse(localStorage.getItem(KUNCI) ?? '{}') };
  } catch {
    return BAWAAN;
  }
}

const Konteks = createContext<{ pengaturan: Pengaturan; ubah: (p: Partial<Pengaturan>) => void } | null>(null);

export function PengaturanProvider({ children }: { children: ReactNode }) {
  const [pengaturan, setPengaturan] = useState<Pengaturan>(muat);

  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(pengaturan));
    // Ukuran huruf seluruh aplikasi mengikuti ukuran huruf dasar <html>.
    document.documentElement.style.fontSize = pengaturan.hurufBesar ? '21px' : '';
  }, [pengaturan]);

  return (
    <Konteks.Provider value={{ pengaturan, ubah: (p) => setPengaturan((lama) => ({ ...lama, ...p })) }}>
      {children}
    </Konteks.Provider>
  );
}

export function usePengaturan() {
  const k = useContext(Konteks);
  if (!k) throw new Error('usePengaturan harus di dalam <PengaturanProvider>');
  return k;
}
