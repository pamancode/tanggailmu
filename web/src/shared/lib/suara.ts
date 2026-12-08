// Suara: membacakan teks memakai SUARA BAWAAN PERANGKAT (Web Speech API).
//
// Kenapa suara perangkat?
//   - Gratis dan tanpa urusan lisensi: suaranya dibuat oleh HP/laptop pengguna sendiri.
//   - Suara modern di perangkat (Google di Android, Siri/Enhanced di iPhone, "Natural" di
//     Windows/Edge) terdengar jauh lebih natural daripada rekaman mesin suara lama.
//
// Urutan sumber suara:
//   1. File audio yang ditulis di materi ("audio": "audio/xxx.mp3"), misalnya rekaman suara manusia.
//   2. Suara perangkat yang PALING NATURAL untuk bahasa itu (dipilih otomatis, bisa diganti
//      di Halaman Orang Tua).
//   3. Tidak ada sama sekali → tombol 🔊 disembunyikan.

import { useEffect, useReducer } from 'react';
import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { usePengaturan } from './pengaturan';
import { siapkanUcapan } from './teks-suara';

const didukung = typeof window !== 'undefined' && 'speechSynthesis' in window;
/** true = berjalan sebagai aplikasi Android (APK). Suara memakai mesin suara bawaan HP (Google TTS). */
const asli = Capacitor.isNativePlatform();
/** Ada cara bersuara di perangkat ini? */
export const suaraDidukung = () => didukung || asli;
/** "Suara" pengganti di APK: mesin suara Android memilih suara terbaik sendiri. */
const suaraAndroid = (lang: string) =>
  ({ name: 'Suara Android', lang, voiceURI: `android:${lang}`, localService: true, default: true }) as SpeechSynthesisVoice;
const pendengar = new Set<() => void>();
let semuaSuara: SpeechSynthesisVoice[] = [];

function muatDaftarSuara() {
  if (!didukung) return;
  semuaSuara = window.speechSynthesis.getVoices();
  pendengar.forEach((f) => f());
}

if (didukung) {
  muatDaftarSuara();
  window.speechSynthesis.addEventListener?.('voiceschanged', muatDaftarSuara);
  // Saat internet putus/tersambung, pilihan suara terbaik bisa berubah.
  window.addEventListener('online', muatDaftarSuara);
  window.addEventListener('offline', muatDaftarSuara);
}

// ---------- Memilih suara ----------

/** Kode bahasa sama? "id-ID" cocok dengan "id_ID" dan "in-ID" (kode lama sebagian Android). */
function bahasaSama(kodeSuara: string, lang: string) {
  const a = kodeSuara.toLowerCase().replace('_', '-').replace(/^in(-|$)/, 'id$1');
  const b = lang.toLowerCase();
  return a === b || a.split('-')[0] === b.split('-')[0];
}

/** Nilai "kenaturalan" sebuah suara: makin tinggi makin enak didengar. */
function nilaiSuara(v: SpeechSynthesisVoice, lang: string) {
  const nama = v.name.toLowerCase();
  const online = typeof navigator === 'undefined' || navigator.onLine;
  let n = 0;
  if (v.lang.toLowerCase().replace('_', '-') === lang.toLowerCase()) n += 20; // logat yang persis (mis. es-ES, bukan es-MX)
  if (/natural|neural|enhanced|premium|siri/.test(nama)) n += 60;
  // Suara ONLINE (mis. "Google US English" di Chrome komputer) sering diam tanpa error: hanya dipakai jika tidak ada suara terpasang.
  if (!v.localService) n -= 150;
  if (/compact|espeak|eloquence/.test(nama)) n -= 60; // suara lama yang terdengar robotik
  // Suara "karakter"/lucu bawaan Mac (Eddy, Grandma, Zarvox, …) terdengar aneh untuk belajar.
  if (/^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|fred|kathy)\b/.test(nama)) n -= 120;
  // Suara online tidak bisa dipakai saat internet putus: utamakan suara yang terpasang.
  if (!online) n += v.localService ? 200 : -500;
  return n;
}

/** Semua suara perangkat untuk sebuah bahasa, dari yang paling natural. */
export function daftarSuara(lang: string): SpeechSynthesisVoice[] {
  if (asli) return [suaraAndroid(lang)];
  // Di sebagian browser daftar suara baru terisi beberapa saat setelah halaman dibuka.
  if (!semuaSuara.length && didukung) semuaSuara = window.speechSynthesis.getVoices();
  return semuaSuara
    .filter((v) => bahasaSama(v.lang, lang))
    .sort((a, b) => nilaiSuara(b, lang) - nilaiSuara(a, lang) - (bermasalah.has(b.voiceURI) ? 1000 : 0) + (bermasalah.has(a.voiceURI) ? 1000 : 0));
}

/** Suara yang pernah gagal bersuara di sesi ini (mis. suara online yang putus) — tidak dipilih lagi. */
const bermasalah = new Set<string>();

/** Pengaturan suara dibaca langsung dari penyimpanan (agar bisa dipakai di luar komponen). */
function bacaPengaturan(): { suaraPilihan?: string; kecepatanSuara?: number } {
  try {
    return JSON.parse(localStorage.getItem('tanggailmu.pengaturan') ?? '{}');
  } catch {
    return {};
  }
}

/** Suara terbaik untuk sebuah bahasa (untuk bahasa Indonesia, pilihan orang tua didahulukan). */
export function suaraUntuk(lang: string): SpeechSynthesisVoice | null {
  const daftar = daftarSuara(lang);
  if (lang.startsWith('id')) {
    const pilihan = bacaPengaturan().suaraPilihan;
    const dipilih = pilihan && daftar.find((v) => v.voiceURI === pilihan);
    // Suara pilihan yang butuh internet dilewati saat offline.
    if (dipilih && (dipilih.localService || navigator.onLine)) return dipilih;
  }
  return daftar[0] ?? null;
}

/** Daftar suara belum dimuat sama sekali (bukan berarti tidak ada). */
const belumDimuat = () => !asli && didukung && daftarSuara('en').length === 0 && semuaSuara.length === 0;

export const adaSuaraIndonesia = () => suaraUntuk('id-ID') !== null || belumDimuat();
export const namaSuaraIndonesia = () => suaraUntuk('id-ID')?.name ?? null;

// ---------- Berbicara ----------

let audioAktif: HTMLAudioElement | null = null;
let nomorPutar = 0; // naik setiap kali suara dihentikan/diganti, untuk membatalkan rangkaian lama
let antrean: SpeechSynthesisUtterance[] = []; // disimpan agar tidak "hilang" dibersihkan browser sebelum selesai

export function hentikanSuara() {
  nomorPutar++;
  antrean = [];
  if (didukung) window.speechSynthesis.cancel();
  if (asli) TextToSpeech.stop().catch(() => undefined);
  audioAktif?.pause();
  audioAktif = null;
}

/**
 * Memecah teks menjadi potongan pendek di setiap tanda baca, dengan jeda di antaranya.
 * Contoh: "bu, ku. buku" → "bu" (jeda) "ku" (jeda) "buku".
 * Dengan begitu suku kata tidak menyatu dan kalimat panjang lebih mudah dipahami.
 */
function pecahUcapan(teks: string): { teks: string; jeda: number }[] {
  const hasil: { teks: string; jeda: number }[] = [];
  teks = teks.replace(/\s*\.{2,}\s*/g, '. ');
  // Hanya tanda baca yang diikuti spasi/akhir teks (angka "2,5" atau "1.000" tidak terpecah).
  const re = /([^.,!?;:]+(?:[.,!?;:](?!\s|$)[^.,!?;:]*)*)([.,!?;:]*)(\s+|$)/g;
  for (const m of teks.matchAll(re)) {
    const isi = (m[1] + (m[2].includes('?') ? '?' : m[2].includes('!') ? '!' : '')).trim();
    if (!isi) continue;
    hasil.push({ teks: isi, jeda: m[2].startsWith(',') ? 250 : 450 });
  }
  return hasil.length ? hasil : [{ teks, jeda: 0 }];
}

/**
 * Mengucapkan teks potongan demi potongan dengan suara terbaik untuk bahasanya.
 *
 * Pengaman agar suara tidak "kadang hilang":
 *  - Jika suara tidak mulai dalam 2 detik atau error (sering terjadi pada suara online),
 *    suara itu ditandai bermasalah dan potongan diulang dengan suara cadangan.
 *  - Jika tanda "selesai" dari browser tidak datang, potongan berikutnya tetap dilanjutkan.
 *  - Ada jeda kecil setelah suara lama dihentikan (bug Chrome: bicara langsung setelah
 *    dihentikan kadang diabaikan).
 */
/** Kabar status suara untuk tampilan (mis. tombol lafal menampilkan "memutar…" atau alasan gagal). */
export type KabarSuara = { status: 'mulai' | 'selesai' | 'gagal'; info?: string };
const kabar = (k: KabarSuara) => window.dispatchEvent(new CustomEvent<KabarSuara>('tanggailmu-suara', { detail: k }));

/** Versi APK: mesin suara Android, potongan demi potongan dengan jeda. */
function bicaraAndroid(teks: string, lang: string, kecepatan: number): boolean {
  hentikanSuara();
  const nomor = nomorPutar;
  const bagian = pecahUcapan(teks);
  void (async () => {
    try {
      const { supported } = await TextToSpeech.isLanguageSupported({ lang }).catch(() => ({ supported: true }));
      if (!supported)
        return kabar({ status: 'gagal', info: `paket suara ${lang} belum ada di HP — buka Pengaturan → Bahasa → Output text-to-speech` });
      kabar({ status: 'mulai', info: 'Suara Android' });
      for (const b of bagian) {
        if (nomor !== nomorPutar) return;
        await TextToSpeech.speak({ text: b.teks, lang, rate: kecepatan, category: 'playback' });
        await new Promise((r) => window.setTimeout(r, b.jeda));
      }
      if (nomor === nomorPutar) kabar({ status: 'selesai' });
    } catch (e) {
      if (nomor === nomorPutar) kabar({ status: 'gagal', info: String(e) });
    }
  })();
  return true;
}

function bicara(teks: string, lang: string, kecepatan: number): boolean {
  if (asli) return bicaraAndroid(teks, lang, kecepatan);
  if (!didukung) return false;
  const tadiBersuara = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  hentikanSuara();
  // Jangan membaca bahasa Indonesia dengan logat asing (kecuali daftar suara belum dimuat).
  if (!suaraUntuk(lang) && lang.startsWith('id') && !belumDimuat()) return false;
  const nomor = nomorPutar;
  const bagian = pecahUcapan(teks);

  const ucapkanBagian = (i: number, percobaan = 0) => {
    if (nomor !== nomorPutar) return;
    if (i >= bagian.length) return kabar({ status: 'selesai' });
    const suara = suaraUntuk(lang);
    const u = new SpeechSynthesisUtterance(bagian[i].teks);
    u.lang = suara?.lang ?? lang;
    if (suara) u.voice = suara;
    u.rate = kecepatan;
    let mulai = false;
    let selesai = false;
    const lanjut = () => {
      if (selesai) return;
      selesai = true;
      window.clearTimeout(jagaMulai);
      window.clearTimeout(jagaSelesai);
      window.setTimeout(() => ucapkanBagian(i + 1), bagian[i].jeda);
    };
    const gantiSuara = () => {
      if (selesai || nomor !== nomorPutar) return;
      selesai = true;
      window.clearTimeout(jagaMulai);
      window.clearTimeout(jagaSelesai);
      if (suara) bermasalah.add(suara.voiceURI);
      window.speechSynthesis.cancel();
      if (percobaan < 2) window.setTimeout(() => ucapkanBagian(i, percobaan + 1), 80);
      else kabar({ status: 'gagal', info: `suara "${suara?.name ?? 'bawaan'}" tidak mau mulai` });
    };
    // Perkiraan lama bicara (±70 ms per huruf) + cadangan, untuk berjaga jika "onend" tidak datang.
    let jagaSelesai = 0;
    const tandaiMulai = () => {
      mulai = true;
      window.clearTimeout(jagaMulai);
      if (i === 0) kabar({ status: 'mulai', info: suara?.name });
      jagaSelesai = window.setTimeout(lanjut, (bagian[i].teks.length * 70) / kecepatan + 2500);
    };
    // Sebagian browser tidak mengirim "onstart" walau sudah bersuara: cek juga "speaking" sebelum menyerah.
    const jagaMulai = window.setTimeout(() => {
      if (mulai) return;
      if (window.speechSynthesis.speaking) tandaiMulai();
      else gantiSuara();
    }, 3000);
    u.onstart = tandaiMulai;
    u.onend = lanjut;
    u.onerror = (e) => {
      if (e.error === 'interrupted' || e.error === 'canceled') return; // dihentikan dengan sengaja
      if (e.error === 'not-allowed') { selesai = true; window.clearTimeout(jagaMulai); kabar({ status: 'gagal', info: 'browser belum mengizinkan suara (not-allowed)' }); return; } // browser belum mengizinkan: tunggu ketukan
      if (percobaan >= 2) kabar({ status: 'gagal', info: `error: ${e.error}` });
      gantiSuara();
    };
    antrean.push(u);
    window.speechSynthesis.resume?.(); // Chrome kadang "tertidur" setelah lama diam
    window.speechSynthesis.speak(u);
  };

  if (tadiBersuara) window.setTimeout(() => ucapkanBagian(0), 60);
  else ucapkanBagian(0);
  return true;
}

/** Kecepatan bicara dari pengaturan (bawaan: sedikit pelan agar jelas). */
const kecepatan = () => bacaPengaturan().kecepatanSuara ?? 0.9;

/**
 * Mengucapkan teks bahasa asing (mis. "ja-JP") dengan suara perangkat untuk bahasa itu.
 * Dipakai di Belajar Bahasa agar pengucapannya asli, bukan logat Indonesia.
 */
export function ucapkanAsing(teks: string, lang: string): boolean {
  return bicara(teks, lang, Math.min(kecepatan(), 0.9));
}

/** Ucapan bisa satu kalimat, atau rangkaian potongan (mis. ["Mana huruf", "B"]). */
export type Ucapan = string | string[];
const keDaftar = (u: Ucapan) => (Array.isArray(u) ? u : [u]);

/** Membacakan ucapan. Mengembalikan false jika tidak ada cara untuk bersuara. */
function ucapkanLangsung(ucapan: Ucapan, audio?: string): boolean {
  hentikanSuara();
  if (audio) {
    const a = new Audio(audio.startsWith('/') ? audio : `/${audio}`);
    audioAktif = a;
    a.play().catch(() => undefined);
    return true;
  }
  return bicara(siapkanUcapan(keDaftar(ucapan).join(' ')), 'id-ID', kecepatan());
}

/** Hook untuk komponen: tahu apakah suara tersedia & bisa membacakan teks. */
export function useSuara() {
  const [, perbarui] = useReducer((x: number) => x + 1, 0);
  const { pengaturan } = usePengaturan();

  useEffect(() => {
    pendengar.add(perbarui);
    return () => {
      pendengar.delete(perbarui);
    };
  }, []);

  return {
    /** true jika teks ini bisa dibacakan (file audio atau suara perangkat). */
    tersedia: (_ucapan: Ucapan, audio?: string) => pengaturan.suara && (!!audio || adaSuaraIndonesia()),
    ucapkan: (ucapan: Ucapan, audio?: string) => (pengaturan.suara ? ucapkanLangsung(ucapan, audio) : false),
  };
}

/** Hook: daftar suara ikut diperbarui saat perangkat selesai memuat suaranya. */
export function useDaftarSuara(lang: string) {
  const [, perbarui] = useReducer((x: number) => x + 1, 0);
  useEffect(() => {
    pendengar.add(perbarui);
    return () => {
      pendengar.delete(perbarui);
    };
  }, []);
  return daftarSuara(lang);
}

/**
 * Pemeriksaan suara (untuk Halaman Orang Tua): mencoba bersuara dengan suara terpilih
 * dan tanpa memilih suara, lalu melaporkan apa yang dilakukan browser.
 */
export async function periksaSuara(lang = 'id-ID', teks = 'satu, dua, tiga'): Promise<string[]> {
  const log: string[] = [];
  if (asli) {
    const { supported } = await TextToSpeech.isLanguageSupported({ lang }).catch(() => ({ supported: false }));
    if (!supported) return [`❌ Paket suara ${lang} belum ada di HP. Buka Pengaturan → Bahasa → Output text-to-speech.`];
    const t0 = performance.now();
    try {
      await TextToSpeech.speak({ text: teks, lang, rate: kecepatan(), category: 'playback' });
      return [`✅ Suara Android (${lang}) selesai dalam ${Math.round(performance.now() - t0)} ms.`];
    } catch (e) {
      return [`❌ Suara Android gagal: ${String(e)}`];
    }
  }
  if (!didukung) return ['❌ Browser ini tidak mendukung suara (speechSynthesis tidak ada).'];
  hentikanSuara();
  const semua = window.speechSynthesis.getVoices();
  const cocok = daftarSuara(lang);
  log.push(`Browser: ${navigator.userAgent.match(/(Edg|OPR|Chrome|Firefox|Safari)\/[\d.]+/g)?.join(' ') ?? navigator.userAgent}`);
  log.push(`Jumlah suara di perangkat: ${semua.length}, untuk ${lang}: ${cocok.length}`);
  cocok.slice(0, 5).forEach((v, i) => log.push(`  ${i + 1}. ${v.name} (${v.lang}${v.localService ? ', terpasang' : ', online'})`));
  const coba = (pakai: SpeechSynthesisVoice | null) =>
    new Promise<string>((selesai) => {
      const u = new SpeechSynthesisUtterance(teks);
      u.lang = pakai?.lang ?? lang;
      if (pakai) u.voice = pakai;
      const t0 = performance.now();
      const ms = () => `${Math.round(performance.now() - t0)} ms`;
      const kejadian: string[] = [];
      const akhir = window.setTimeout(() => selesai(kejadian.join(', ') || 'tidak ada respons sama sekali (4 detik)'), 4000);
      u.onstart = () => kejadian.push(`mulai ${ms()}`);
      u.onend = () => {
        kejadian.push(`selesai ${ms()}`);
        window.clearTimeout(akhir);
        selesai(kejadian.join(', '));
      };
      u.onerror = (e) => {
        kejadian.push(`ERROR "${e.error}" ${ms()}`);
        window.clearTimeout(akhir);
        selesai(kejadian.join(', '));
      };
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume?.();
      window.setTimeout(() => window.speechSynthesis.speak(u), 100);
    });
  const terpilih = suaraUntuk(lang);
  log.push(`Tes 1 (suara terpilih: ${terpilih?.name ?? '-'}): ${await coba(terpilih)}`);
  log.push(`Tes 2 (suara bawaan browser): ${await coba(null)}`);
  return log;
}
