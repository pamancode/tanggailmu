// Semua teks yang DIUCAPKAN aplikasi dibuat di sini — satu sumber kebenaran.
//
// Teks di sini kemudian diucapkan oleh suara perangkat (lihat suara.ts).
// File ini sengaja tidak meng-import kode lain (kecuali `import type`) agar mudah diuji.

import type { BankSoal, Langkah, Permainan, Soal, DataPelajaran } from '../../features/katalog/tipe';

// ---------- Angka ----------

const SATUAN = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];

/** Mengubah angka menjadi kata (0 sampai ratusan juta), mis. 47 → "empat puluh tujuh", 1250 → "seribu dua ratus lima puluh". */
export function terbilang(n: number): string {
  if (!Number.isInteger(n)) return String(n);
  if (n < 0) return `minus ${terbilang(-n)}`;
  if (n < 12) return SATUAN[n];
  if (n < 20) return `${SATUAN[n - 10]} belas`;
  if (n < 100) {
    const puluh = Math.floor(n / 10);
    const sisa = n % 10;
    return `${SATUAN[puluh]} puluh${sisa ? ' ' + SATUAN[sisa] : ''}`;
  }
  const sisaKata = (sisa: number) => (sisa ? ' ' + terbilang(sisa) : '');
  if (n < 1000) {
    const r = Math.floor(n / 100);
    return `${r === 1 ? 'seratus' : SATUAN[r] + ' ratus'}${sisaKata(n % 100)}`;
  }
  if (n < 1_000_000) {
    const r = Math.floor(n / 1000);
    return `${r === 1 ? 'seribu' : terbilang(r) + ' ribu'}${sisaKata(n % 1000)}`;
  }
  if (n < 1_000_000_000) return `${terbilang(Math.floor(n / 1_000_000))} juta${sisaKata(n % 1_000_000)}`;
  return String(n);
}

// ---------- Kalimat tetap ----------

export const PUJIAN = ['Hebat!', 'Pintar!', 'Keren!', 'Betul sekali!', 'Luar biasa!', 'Mantap!'];
export const SEMANGAT = ['Ayo coba lagi!', 'Hampir! Coba lagi, ya.', 'Tidak apa-apa, coba lagi!', 'Kamu pasti bisa!'];
export const UCAPAN_TETAP = ['Cocok!', 'Ada berapa?', 'Halo! Selamat belajar di Tangga Ilmu.'];

// ---------- Potongan suara untuk soal acak ----------
// Soal acak dirangkai dari potongan kalimat, mis. ["Mana huruf", "B"] atau
// ["tujuh", "tambah", "tiga", "sama dengan berapa?"]. Dengan begitu ribuan variasi soal
// cukup memakai beberapa ratus potongan pendek.
export const BAGIAN = {
  manaHuruf: 'Mana huruf',
  manaSuku: 'Mana suku kata',
  manaKata: 'Mana kata',
  manaGambar: 'Mana gambar',
  manaAngka: 'Mana angka',
  diawaliHuruf: 'Diawali huruf apa?',
  jumlahSuku: 'Ada berapa suku kata?',
  lengkapi: 'Lengkapi katanya!',
  bacaPilih: 'Baca, lalu pilih gambarnya!',
  tambah: 'tambah',
  kali: 'kali',
  dibagi: 'dibagi',
  kurang: 'kurang',
  samaDenganBerapa: 'sama dengan berapa?',
  lebihBesar: 'Mana yang lebih besar?',
  lebihKecil: 'Mana yang lebih kecil?',
  sesudah: 'Angka sesudah',
  sebelum: 'Angka sebelum',
  adalahBerapa: 'adalah berapa?',
  puluhanDan: 'puluhan dan',
  satuanJadi: 'satuan, jadi berapa?',
  lanjutkanPola: 'Lanjutkan polanya!',
  adaBerapa: 'Ada berapa?',
  punya: 'punya',
  dapatLagi: 'Lalu dapat lagi',
  memberikan: 'Lalu memberikan',
  kepadaTeman: 'kepada teman.',
  sekarangBerapa: 'Sekarang ada berapa?',
} as const;

export const ALFABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
export const VOKAL = ['a', 'i', 'u', 'e', 'o'];
const KONSONAN_SUKU = 'bcdfghjklmnprstwyz'.split('');

/** Semua potongan suara yang mungkin dipakai soal acak dari sebuah bank soal. */
export function teksSuaraBank(bank: BankSoal): string[] {
  const hasil = new Set<string>([...Object.values(BAGIAN), ...ALFABET]);
  for (const k of KONSONAN_SUKU) for (const v of VOKAL) hasil.add(k + v);
  for (const k of bank.kata ?? []) {
    hasil.add(k.kata);
    k.suku.forEach((x) => hasil.add(x));
  }
  (bank.nama ?? []).forEach((n) => hasil.add(n));
  (bank.barang ?? []).forEach((b) => hasil.add(b.nama));
  (bank.fakta ?? []).forEach((f) => hasil.add(f.tanya));
  return [...hasil];
}

// ---------- Penyusun kalimat ----------

export const suaraKartuHuruf = (huruf: string, kata: string) => `${huruf}. ${huruf} untuk ${kata.toLowerCase()}`;
export const suaraDeretSuku = (suku: string[]) => suku.join(', ');
export const suaraKata = (suku: string[], kata: string) => `${suku.join(', ')}. ${kata}`;
export const suaraSusunSelesai = (suku: string[], pemisah = '') => suku.join(pemisah === '' ? '' : ' ');
export const suaraNilaiTempat = (angka: number) =>
  `${terbilang(Math.floor(angka / 10))} puluhan dan ${terbilang(angka % 10)} satuan. ${terbilang(angka)}`;

export const suaraOperasi = (kiri: number, operasi: '+' | '-', kanan: number) =>
  `${terbilang(kiri)} ${operasi === '+' ? 'tambah' : 'kurang'} ${terbilang(kanan)} sama dengan ${terbilang(operasi === '+' ? kiri + kanan : kiri - kanan)}`;
export const suaraTanyaOperasi = (kiri: number, operasi: '+' | '-', kanan: number) =>
  `${terbilang(kiri)} ${operasi === '+' ? 'tambah' : 'kurang'} ${terbilang(kanan)} sama dengan berapa?`;

/** Kata-kata dalam kalimat yang bisa diketuk satu per satu (tanpa tanda baca). */
export const kataDalamKalimat = (kalimat: string) => kalimat.split(' ').map((k) => k.replace(/[.,!?]/g, ''));
export const isiContoh = (isi: string) => isi.replace(/\n/g, '. ');

/** Teks yang dibacakan otomatis saat sebuah langkah materi muncul. */
export function suaraLangkah(l: Langkah): string | undefined {
  if (l.suara) return l.suara;
  switch (l.jenis) {
    case 'teks':
      return l.isi;
    case 'contoh':
      return isiContoh(l.isi);
    case 'daftar':
      return [l.judul, ...l.butir].filter(Boolean).join('. ');
    case 'tips':
      return l.isi;
    case 'frasa':
      return undefined; // bahasa asing diucapkan lewat tombol pengucapan (suara perangkat)
    case 'kartu-huruf':
      return suaraKartuHuruf(l.huruf, l.kata);
    case 'suku-kata':
      return suaraDeretSuku(l.suku);
    case 'kata':
      return suaraKata(l.suku, l.kata);
    case 'kalimat':
      return l.kalimat;
    case 'kartu-angka':
      return terbilang(l.angka);
    case 'hitung-benda':
      return suaraOperasi(l.kiri, l.operasi, l.kanan);
    case 'nilai-tempat':
      return suaraNilaiTempat(l.angka);
    default:
      return undefined;
  }
}

/** Teks pertanyaan yang dibacakan saat soal muncul. */
export function suaraSoal(s: Soal): string | undefined {
  if (s.tanpaSuara) return undefined;
  if (s.suara) return s.suara;
  switch (s.jenis) {
    case 'pilih-gambar':
      return s.kata ? undefined : s.tanya; // jika ada kata yang harus dibaca anak, jangan dibacakan
    case 'pilihan-ganda':
      // "…" dibaca "berapa?" untuk soal angka, "apa?" untuk soal lain.
      return s.tanya.replace(/…/g, /\d/.test(s.tanya) ? ' berapa?' : ' apa?');
    case 'hitung-benda':
      return s.operasi && s.kanan !== undefined ? suaraTanyaOperasi(s.kiri, s.operasi, s.kanan) : 'Ada berapa?';
    default:
      return undefined;
  }
}

/** Semua teks yang mungkin diucapkan untuk sebuah pelajaran/permainan (dipakai untuk pengujian). */
export function semuaTeksSuara(pelajaran: DataPelajaran[], permainan: Permainan[], bank: BankSoal[] = []): string[] {
  const hasil = new Set<string>([...PUJIAN, ...SEMANGAT, ...UCAPAN_TETAP]);
  bank.forEach((b) => teksSuaraBank(b).forEach((t) => hasil.add(t)));
  const tambah = (t?: string) => t && hasil.add(t);
  for (let n = 0; n <= 100; n++) tambah(terbilang(n));

  for (const p of pelajaran) {
    for (const l of p.langkah) {
      tambah(suaraLangkah(l));
      if (l.jenis === 'teks') tambah(l.isi);
      if (l.jenis === 'suku-kata') l.suku.forEach(tambah);
      if (l.jenis === 'kata') l.suku.forEach(tambah);
      if (l.jenis === 'kalimat') kataDalamKalimat(l.kalimat).forEach(tambah);
    }
    for (const s of p.latihan) {
      tambah(suaraSoal(s));
      if (s.jenis === 'pilih-gambar') tambah(s.tanya);
      if (s.jenis === 'pilihan-ganda') tambah(s.tanya);
      if (s.jenis === 'susun-kata') {
        s.suku.forEach(tambah);
        tambah(suaraSusunSelesai(s.suku, s.pemisah));
      }
    }
  }
  for (const g of permainan) {
    if (g.jenis === 'balon') g.ronde.forEach((r) => tambah(r.suara));
    if (g.jenis === 'cocokkan') g.pasangan.flat().filter((t) => !adaEmoji(t)).forEach(tambah);
    if (g.jenis === 'susun-kata')
      g.kata.forEach((k) => {
        k.suku.forEach(tambah);
        tambah(suaraSusunSelesai(k.suku, k.pemisah));
      });
  }
  return [...hasil];
}

// ---------- Pengucapan ----------

export const adaEmoji = (teks: string) => /\p{Extended_Pictographic}/u.test(teks);

/** Nama huruf dalam ejaan bahasa Indonesia (agar "B" dibaca "be", bukan "bi"). */
const NAMA_HURUF: Record<string, string> = {
  A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'ef', G: 'ge', H: 'ha', I: 'i', J: 'je', K: 'ka', L: 'el', M: 'em',
  N: 'en', O: 'o', P: 'pe', Q: 'ki', R: 'er', S: 'es', T: 'te', U: 'u', V: 'fe', W: 'we', X: 'eks', Y: 'ye', Z: 'zet',
};

/**
 * Mengubah teks tampilan menjadi teks yang enak diucapkan mesin suara:
 * huruf tunggal → nama huruf, simbol matematika → kata, emoji dibuang.
 */
export function siapkanUcapan(teks: string): string {
  return teks
    .replace(/\p{Extended_Pictographic}|️|‍/gu, '')
    .replace(/(\d)\s*\+\s*(\d)/g, '$1 tambah $2')
    .replace(/(\d)\s*[−-]\s*(\d)/g, '$1 kurang $2')
    .replace(/(\d)\s*[×x]\s*(\d)/g, '$1 kali $2')
    .replace(/\s*=\s*/g, ' sama dengan ')
    .replace(/\s*→\s*/g, ', ')
    .replace(/\s+\+\s+/g, ' tambah ')
    .replace(/\s[−-]\s/g, ' ') // tanda kurang yang berdiri sendiri
    .replace(/[()✔]/g, '')
    .replace(/…/g, ' ... ')
    .replace(/\b([A-Z]{2,})\b/g, (k: string) => k.toLowerCase()) // "AYAM" dibaca kata, bukan dieja
    .replace(/\b([A-Z])\b/g, (_, h: string) => NAMA_HURUF[h] ?? h)
    .replace(/\s+/g, ' ')
    .trim();
}

/** Kunci file rekaman untuk sebuah teks (FNV-1a 32-bit, base36). */
export function kunciSuara(teks: string): string {
  const t = teks.replace(/\s+/g, ' ').trim();
  let h = 0x811c9dc5;
  for (let i = 0; i < t.length; i++) {
    h ^= t.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}
