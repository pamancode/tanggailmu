// PIN orang tua: kunci anak untuk Halaman Orang Tua, disimpan di perangkat ini saja.
// Ini kunci agar anak tidak masuk tanpa sengaja, bukan pengaman akun;
// PIN disimpan dalam bentuk acak (bukan angka aslinya) supaya tidak terbaca langsung.

const KUNCI_PIN = 'tanggailmu.pinOrangTua';

function acak(pin: string, garam: string): string {
  // FNV-1a 32-bit, diulang agar tidak mudah ditebak dari penyimpanan.
  let h = 2166136261;
  const teks = `${garam}:${pin}`;
  for (let putaran = 0; putaran < 500; putaran++) {
    for (let i = 0; i < teks.length; i++) {
      h ^= teks.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h ^= putaran;
  }
  return (h >>> 0).toString(36);
}

function baca(): { garam: string; isi: string } | null {
  try {
    const data = JSON.parse(localStorage.getItem(KUNCI_PIN) ?? 'null');
    return data && typeof data.garam === 'string' && typeof data.isi === 'string' ? data : null;
  } catch {
    return null;
  }
}

export function adaPin(): boolean {
  return baca() !== null;
}

export function simpanPin(pin: string): void {
  const garam = Math.random().toString(36).slice(2, 10);
  localStorage.setItem(KUNCI_PIN, JSON.stringify({ garam, isi: acak(pin, garam) }));
}

export function cocokPin(pin: string): boolean {
  const data = baca();
  return !!data && acak(pin, data.garam) === data.isi;
}

export function hapusPin(): void {
  localStorage.removeItem(KUNCI_PIN);
}

export const PIN_SAH = /^\d{4}$/;
