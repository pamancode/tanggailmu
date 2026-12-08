// Pemanggil server Tangga Ilmu (/api/v1). Dipakai HANYA untuk fitur akun & sinkron.
// Semua fitur belajar tetap jalan tanpa server (offline).

import { Capacitor } from '@capacitor/core';

export const KUNCI_TOKEN = 'tanggailmu.sesi';

/** Alamat server. Kosong = server yang sama dengan web. APK butuh alamat server online (VITE_API_URL). */
const DASAR = import.meta.env.VITE_API_URL ?? '';
export const alamatServer = DASAR;
/** Akun & sinkron bisa dipakai? (di APK hanya jika sudah ada server online) */
// VITE_TANPA_AKUN=true → versi demo statis (mis. GitHub Pages) tanpa server: fitur akun disembunyikan.
export const tanpaAkun = import.meta.env.VITE_TANPA_AKUN === 'true';
export const akunTersedia = !tanpaAkun && (!Capacitor.isNativePlatform() || DASAR !== '');

export class GalatApi extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

export async function api<T>(alamat: string, pilihan: { metode?: string; data?: unknown } = {}): Promise<T> {
  if (!akunTersedia) throw new GalatApi('Akun belum tersedia di aplikasi Android. Semua pelajaran tetap bisa dipakai tanpa akun.', 0);
  if (!navigator.onLine) throw new GalatApi('Sedang tidak ada internet. Coba lagi saat sudah tersambung ya.', 0);
  const token = localStorage.getItem(KUNCI_TOKEN);
  let jawaban: Response;
  try {
    jawaban = await fetch(`${DASAR}/api/v1${alamat}`, {
      method: pilihan.metode ?? (pilihan.data === undefined ? 'GET' : 'POST'),
      headers: {
        ...(pilihan.data === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: pilihan.data === undefined ? undefined : JSON.stringify(pilihan.data),
    });
  } catch {
    throw new GalatApi('Server belum bisa dihubungi. Periksa internetmu, lalu coba lagi.', 0);
  }
  const isi = await jawaban.json().catch(() => null);
  if (!jawaban.ok) {
    const pesan = jawaban.status >= 502 ? 'Server akun sedang tidak aktif. Kamu tetap bisa belajar seperti biasa.' : (isi?.pesan ?? 'Terjadi kesalahan. Coba lagi ya.');
    throw new GalatApi(pesan, jawaban.status);
  }
  return isi as T;
}
