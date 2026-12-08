// Aplikasi Android: menerima panggilan kembali setelah masuk dengan Google.
// Alurnya: tombol Google membuka Chrome (Custom Tab) → login di Google → server mengarahkan ke
// "id.tanggailmu.app://masuk#token=…" → Android membuka aplikasi lagi → di sini token diteruskan ke
// halaman /akun/selesai (sama seperti versi web).
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';

const AWALAN = 'id.tanggailmu.app://masuk';

export function pasangKembaliKeApk(pindah: (alamat: string) => void) {
  if (!Capacitor.isNativePlatform()) return;
  void App.addListener('appUrlOpen', ({ url }) => {
    if (!url.startsWith(AWALAN)) return;
    void Browser.close().catch(() => undefined);
    const sisa = url.slice(AWALAN.length); // "#token=…" atau "?galat=…"
    if (sisa.startsWith('#')) pindah(`/akun/selesai${sisa}`);
    else pindah(`/akun${sisa.startsWith('?') ? sisa : ''}`);
  });
}

/** Membuka halaman masuk Google di Chrome (Custom Tab). */
export function bukaGoogleDiChrome(alamat: string) {
  return Browser.open({ url: alamat, presentationStyle: 'popover' });
}
