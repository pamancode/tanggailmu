// Membangun bagian "Belajar Bahasa" (09-bahasa) dari bahasa-data.mjs.
// Hasilnya terpisah rapi: bahasa (jalur) → tingkat CEFR (mapel) → tema/tata bahasa (bab) → pelajaran (file).
import fs from 'node:fs';
import path from 'node:path';
import { BAHASA, TINGKAT } from './bahasa-data.mjs';
import { TEMA_TAMBAHAN, URUTAN_BAHASA } from './bahasa-tambahan.mjs';
import { TATA_TAMBAHAN } from './tata-tambahan.mjs';
import { bacaInggris } from './lafal-inggris.mjs';
import { bacaJerman, bacaSpanyol } from './lafal-latin.mjs';
import { bacaPrancis } from './lafal-prancis.mjs';

// Pembuat cara baca otomatis untuk bahasa berhuruf Latin (dari kamus lafal per kata).
const PEMBUAT_BACA = { inggris: bacaInggris, jerman: bacaJerman, spanyol: bacaSpanyol, prancis: bacaPrancis };
const kataKurang = new Set();

// Padanan tingkat CEFR dengan ujian resmi tiap bahasa (perkiraan umum).
const UJIAN = {
  inggris: { a1: 'Cambridge Pre A1–A1', a2: 'Cambridge KET (A2 Key)', b1: 'IELTS 4–5 / Cambridge PET', b2: 'IELTS 5.5–6.5 / Cambridge FCE', c1: 'IELTS 7–8 / Cambridge CAE', c2: 'IELTS 8.5–9 / Cambridge CPE' },
  mandarin: { a1: 'HSK 1–2', a2: 'HSK 3', b1: 'HSK 4', b2: 'HSK 5', c1: 'HSK 6–7', c2: 'HSK 8–9' },
  jepang: { a1: 'JLPT N5', a2: 'JLPT N4', b1: 'JLPT N3', b2: 'JLPT N2', c1: 'JLPT N1', c2: 'JLPT N1 (nilai tinggi)' },
  korea: { a1: 'TOPIK I level 1', a2: 'TOPIK I level 2', b1: 'TOPIK II level 3', b2: 'TOPIK II level 4', c1: 'TOPIK II level 5', c2: 'TOPIK II level 6' },
  jerman: { a1: 'Goethe A1 (Start Deutsch 1)', a2: 'Goethe A2', b1: 'Goethe B1', b2: 'Goethe B2 / TestDaF', c1: 'Goethe C1 / TestDaF 5', c2: 'Goethe C2 (GDS)' },
  arab: { a1: 'CEFR A1 / ACTFL Novice', a2: 'CEFR A2 / ACTFL Intermediate Low', b1: 'CEFR B1 / ACTFL Intermediate High', b2: 'CEFR B2 / ACTFL Advanced', c1: 'CEFR C1 / ACTFL Superior', c2: 'CEFR C2 / ACTFL Distinguished' },
  prancis: { a1: 'DELF A1', a2: 'DELF A2', b1: 'DELF B1', b2: 'DELF B2', c1: 'DALF C1', c2: 'DALF C2' },
  spanyol: { a1: 'DELE A1', a2: 'DELE A2', b1: 'DELE B1', b2: 'DELE B2', c1: 'DELE C1', c2: 'DELE C2' },
};
// Penjelasan cara membaca ejaan "cara baca" (ditampilkan di awal pelajaran kosakata).
const PANDUAN_BACA = {
  jerman: 'Cara membaca "cara baca": é dibaca seperti "enak", e seperti "emas". kh = h kasar dari tenggorokan (seperti "akhir"). sy = "sy" seperti "syarat". ü = bibir dibulatkan seperti mau bilang "u" tetapi lidah bilang "i"; ö = bibir bulat sambil bilang "e". Huruf ganda (aa, ii, éé) dibaca panjang. r di akhir kata hampir tidak terdengar.',
  prancis: 'Cara membaca "cara baca": ang/ong/eng = bunyi sengau lewat hidung (g hampir tidak terdengar). zh = seperti "s" pada kata Inggris "measure". ü = bibir dibulatkan sambil bilang "i"; ö = bibir bulat sambil bilang "e". r diucapkan di tenggorokan, seperti berkumur pelan. é seperti "enak", e seperti "emas". Huruf terakhir kata Prancis sering tidak dibaca.',
  spanyol: 'Cara membaca "cara baca": hampir semua huruf dibaca seperti bahasa Indonesia. é dibaca seperti "enak". th = ujung lidah di antara gigi (logat Spanyol). kh = h kasar dari tenggorokan (seperti "akhir"). c dibaca seperti "cari". r di awal kata dan rr digetarkan kuat.',
  inggris: 'Cara membaca "cara baca": suku kata dipisah tanda "-", dan yang ditulis HURUF BESAR diucapkan lebih keras/panjang. é dibaca seperti "enak", e seperti "emas". th = ujung lidah di antara gigi. Huruf ganda (ii, uu) dibaca panjang.',
};

// Gabungkan materi tata bahasa tambahan (urut: dasar dulu, lalu tambahan).
for (const [idBahasa, perLevel] of Object.entries(TATA_TAMBAHAN))
  for (const [kode, daftar] of Object.entries(perLevel)) BAHASA.find((b) => b.id === idBahasa).level[kode].tata.push(...daftar);

// Gabungkan tabel kosakata tambahan ke data tiap bahasa. Baris yang arti atau tulisannya
// sudah ada di tingkat yang sama dilewati agar soal tidak punya dua jawaban benar.
let dilewati = 0;
for (const t of TEMA_TAMBAHAN) {
  URUTAN_BAHASA.forEach((idBahasa, k) => {
    const b = BAHASA.find((x) => x.id === idBahasa);
    const lv = b.level[t.level];
    const ada = new Set(lv.tema.flatMap((tm) => tm[3].split(';').flatMap((e) => e.split('=').slice(0, 2).map((x) => x.trim()))));
    const isi = [];
    for (const baris of t.baris.trim().split('\n')) {
      const kolom = baris.split('|').map((x) => x.trim());
      const [asing, baca] = kolom[k + 1].split('=');
      if (ada.has(kolom[0]) || ada.has(asing)) { dilewati++; continue; }
      ada.add(kolom[0]); ada.add(asing);
      isi.push([kolom[0], asing, baca].filter(Boolean).join('='));
    }
    if (isi.length >= 3) lv.tema.push([t.id, t.judul, t.ikon, isi.join('; ')]);
  });
}

const AKAR = path.join(process.argv[2] ?? path.join(path.dirname(new URL(import.meta.url).pathname), '..', '..', 'src', 'content'), '09-bahasa');
const tulis = (rel, data) => {
  const p = path.join(AKAR, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n');
};
const nomor = (i) => String(i + 1).padStart(2, '0');
const entri = (s) => s.split(';').map((e) => e.trim()).filter(Boolean).map((e) => { const [id, asing, baca] = e.split('=').map((x) => x.trim()); return { id, asing, ...(baca ? { baca } : {}) }; });

tulis('_info.json', {
  jenis: 'jenjang', nama: 'Belajar Bahasa', ikon: '🌍', status: 'aktif', gaya: 'dewasa', warna: '#0ea5e9', terpisah: true,
  keterangan: 'Untuk semua umur · Inggris, Mandarin, Jepang, Korea, Jerman, Arab, Prancis, Spanyol · pemula sampai setara penutur asli',
  labelJalur: 'Mau belajar bahasa apa?',
});

BAHASA.forEach((b, ib) => {
  const dir = `${nomor(ib)}-${b.id}`;
  const kamus = [], fakta = [];
  tulis(`${dir}/_info.json`, { jenis: 'jalur', nama: `Bahasa ${b.nama}`, ikon: b.ikon, keterangan: b.ket, status: 'aktif' });

  TINGKAT.forEach((t, it) => {
    const lv = b.level[t.kode];
    const md = `${dir}/${nomor(it)}-${t.id}`;
    tulis(`${md}/_info.json`, { jenis: 'mapel', nama: t.nama, ikon: t.ikon, keterangan: `🎓 Setara ${UJIAN[b.id][t.kode]} · ${t.ket}`, warna: ['#22c55e', '#10b981', '#0ea5e9', '#6366f1', '#a855f7', '#f59e0b'][it], lencana: { nama: `Lulus ${t.kode.toUpperCase()} ${b.nama}`, ikon: t.ikon } });

    // Bab 1..n: kosakata per tema (satu pelajaran per tema)
    lv.tema.forEach(([kode, nama, ikon, isi], i) => {
      const daftar = entri(isi).map((e) => {
        if (e.baca || !PEMBUAT_BACA[b.id]) return e;
        const h = PEMBUAT_BACA[b.id](e.asing);
        if (h.kurang) { kataKurang.add(`${b.id}: ${h.kurang}`); return e; }
        return { ...e, baca: h.baca };
      });
      daftar.forEach((e) => kamus.push({ ...e, tema: kode, level: t.kode }));
      tulis(`${md}/${nomor(i)}-${kode}/_info.json`, { jenis: 'bab', nama, ikon });
      tulis(`${md}/${nomor(i)}-${kode}/01-kosakata-${kode}.json`, {
        judul: `${nama}`,
        ikon,
        menit: 8,
        ringkasan: `${daftar.length} kata & frasa: ${daftar.slice(0, 3).map((e) => `\u2068${e.asing}\u2069`).join(', ')}, …`,
        tujuan: [`Mengenal ${daftar.length} kata & frasa bertema "${nama.toLowerCase()}" dalam bahasa ${b.nama}`, 'Mengucapkannya dengan benar (tekan 🔊)', 'Menerjemahkan bolak-balik Indonesia ⇄ ' + b.nama],
        langkah: [
          { jenis: 'teks', judul: `${ikon} ${nama}`, isi: `Di pelajaran ini ada ${daftar.length} kata & frasa. Baca tulisannya, perhatikan cara bacanya, lalu tekan 🔊 dan tirukan.` },
          ...(PANDUAN_BACA[b.id] ? [{ jenis: 'tips', isi: PANDUAN_BACA[b.id] }] : []),
          ...daftar.map((e) => ({ jenis: 'frasa', asing: e.asing, ...(e.baca ? { baca: e.baca } : {}), arti: e.id, lang: b.lang })),
          { jenis: 'tips', isi: b.tips[i % b.tips.length] },
        ],
        latihan: [],
        bank: [{ jenis: 'kamus', level: t.kode, tema: kode, nama: b.nama, lang: b.lang }],
        jumlahSoal: 8,
      });
    });

    // Bab tata bahasa: satu pelajaran per materi
    const iTata = lv.tema.length;
    tulis(`${md}/${nomor(iTata)}-tata-bahasa/_info.json`, { jenis: 'bab', nama: 'Tata Bahasa', ikon: '🧩' });
    // Satu materi tata bahasa = satu pelajaran. Format: [judul, penjelasan, contoh, soal1, soal2, …, "tips (opsional)"]
    // Soal latihan HANYA tentang materi itu sendiri; soal campuran semua materi ada di Ujian.
    lv.tata.forEach(([judul, jelas, ctoh, ...sisa], i) => {
      const soal = sisa.filter(Array.isArray);
      const tips = sisa.find((x) => typeof x === 'string') ?? 'Buat 3 kalimat sendiri dengan pola ini, lalu ucapkan keras-keras.';
      soal.forEach(([tanya, benar, ...salah]) => fakta.push({ kelompok: t.kode, tanya, jawab: benar, salah, penjelasan: `${judul}: ${jelas}`, tanpaSuara: true }));
      const slug = judul.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'materi';
      tulis(`${md}/${nomor(iTata)}-tata-bahasa/${nomor(i)}-${slug}.json`, {
        judul, ikon: '🧩', menit: 6 + soal.length, ringkasan: jelas.length > 80 ? jelas.slice(0, 77) + '…' : jelas,
        tujuan: [`Memahami: ${judul}`, `Menjawab ${soal.length} soal latihan dengan benar`, 'Memakainya dalam kalimat sendiri'],
        langkah: [{ jenis: 'teks', judul: 'Penjelasan', isi: jelas }, { jenis: 'contoh', judul: 'Contoh', isi: ctoh }, { jenis: 'tips', isi: tips }],
        // tanpaSuara: kalimat bahasa asing tidak dibacakan dengan suara bahasa Indonesia.
        latihan: soal.map(([tanya, benar, ...salah]) => ({ jenis: 'pilihan-ganda', tanya, pilihan: [benar, ...salah], jawaban: 0, penjelasan: jelas, tanpaSuara: true })),
      });
    });

    // Bab terakhir: ujian tingkat
    tulis(`${md}/${nomor(iTata + 1)}-ujian/_info.json`, { jenis: 'bab', nama: `Ujian ${t.kode.toUpperCase()}`, ikon: '🏁' });
    tulis(`${md}/${nomor(iTata + 1)}-ujian/01-ujian-${t.kode}.json`, {
      judul: `Ujian Tingkat ${t.kode.toUpperCase()}`, ikon: '🏁', menit: 10, ringkasan: 'Campuran semua kosakata & tata bahasa di tingkat ini.',
      tujuan: [`Mengukur penguasaan tingkat ${t.nama}`, 'Dapat 4–5 bintang? Kamu siap naik ke tingkat berikutnya!'],
      langkah: [{ jenis: 'teks', judul: '🏁 Siap ujian?', isi: `Ujian ini berisi 10 soal acak dari semua tema dan tata bahasa tingkat ${t.kode.toUpperCase()}. Santai saja, kamu bisa mengulang kapan pun.` }],
      latihan: [],
      bank: [{ jenis: 'kamus', level: t.kode, nama: b.nama, lang: b.lang }, { jenis: 'kamus', level: t.kode, nama: b.nama, lang: b.lang }, { jenis: 'fakta', kelompok: t.kode }],
      jumlahSoal: 10,
    });
  });
  tulis(`${dir}/_bank.json`, { kamus, fakta });
});
if (kataKurang.size) { console.error('Kata tanpa cara baca:', [...kataKurang].join(', ')); process.exit(1); }
console.log('Belajar Bahasa selesai:', BAHASA.length, 'bahasa ×', TINGKAT.length, 'tingkat', `(${dilewati} baris kembar dilewati)`);
