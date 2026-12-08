// Pemeriksa konten: dijalankan otomatis sebelum build (npm run build) atau manual (npm run cek-konten).
// Tujuannya menangkap kesalahan penulis materi sejak awal: JSON rusak, jenis tidak dikenal,
// indeks jawaban di luar pilihan, pelajaran di folder yang salah, dll.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AKAR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content');
const JENIS_LANGKAH = ['teks', 'contoh', 'daftar', 'tips', 'frasa', 'kartu-huruf', 'suku-kata', 'kata', 'kalimat', 'kartu-angka', 'hitung-benda', 'nilai-tempat', 'papan-angka'];
const JENIS_SOAL = ['dengar-pilih', 'pilih-gambar', 'pilihan-ganda', 'hitung-benda', 'susun-kata'];
const JENIS_PERMAINAN = ['kilat', 'hujan', 'lari', 'terbang', 'lab-kimia', 'cocokkan', 'balon', 'susun-kata'];
const JENIS_INFO = ['jenjang', 'jalur', 'mapel', 'bab'];
const JENIS_RESEP = ['terapan', 'faktor-kelipatan', 'keliling-luas', 'pecahan', 'nilai-angka', 'uang', 'jam', 'konversi', 'data', 'pernyataan', 'tabel', 'dengar-huruf', 'huruf-awal', 'dengar-suku', 'dengar-kata', 'baca-gambar', 'susun-kata', 'suku-hilang', 'jumlah-suku', 'baca-kalimat',
  'hitung-benda', 'dengar-angka', 'tambah', 'kurang', 'bandingkan', 'urutan', 'nilai-tempat', 'loncat', 'cerita',
  'dengar-gambar', 'kali', 'bagi', 'bilangan-bulat', 'plsv', 'akar-kuadrat', 'newton', 'ohm', 'statistik', 'turunan', 'subnet', 'biner',
  'resep-skala', 'bep', 'akuntansi', 'persen', 'anggaran', 'kosakata', 'fakta', 'kamus'];
// Resep yang butuh bahan tertentu di _bank.json jalurnya.
const BUTUH_BAHAN = { data: ['barang'], 'dengar-huruf': [], 'huruf-awal': ['kata'], 'dengar-kata': ['kata'], 'baca-gambar': ['kata'], 'susun-kata': ['kata'], 'suku-hilang': ['kata'],
  'jumlah-suku': ['kata'], 'baca-kalimat': ['kata', 'kalimat', 'nama'], 'dengar-gambar': ['kata'], 'hitung-benda': ['benda'], tambah: ['benda'], kurang: ['benda'],
  cerita: ['nama', 'barang'], kosakata: ['kosakata'], fakta: ['fakta'], kamus: ['kamus'] };
const bankJalur = new Map(); // folder jalur → isi _bank.json

const kesalahan = [];
let jumlahPelajaran = 0;
const salah = (berkas, pesan) => kesalahan.push(`${path.relative(AKAR, berkas)}: ${pesan}`);

function telusuri(folder, kedalaman) {
  // File "_" (info, bank) dibaca lebih dulu daripada subfolder.
  for (const nama of fs.readdirSync(folder).sort((a, b) => Number(!a.startsWith('_')) - Number(!b.startsWith('_')) || a.localeCompare(b))) {
    const p = path.join(folder, nama);
    if (fs.statSync(p).isDirectory()) {
      if (!fs.existsSync(path.join(p, '_info.json'))) salah(p, 'folder tidak punya _info.json');
      telusuri(p, kedalaman + 1);
      continue;
    }
    if (!nama.endsWith('.json')) continue;
    let data;
    try {
      data = JSON.parse(fs.readFileSync(p, 'utf8'));
    } catch (e) {
      salah(p, `JSON tidak valid — ${e.message}`);
      continue;
    }
    if (nama === '_info.json') cekInfo(p, data, kedalaman);
    else if (nama === '_permainan.json') cekPermainan(p, data);
    else if (nama === '_bank.json') {
      bankJalur.set(folder, data);
      cekBank(p, data);
    }
    else if (kedalaman !== 4) salah(p, 'pelajaran harus berada di folder bab (jenjang/jalur/mapel/bab/pelajaran.json)');
    else cekPelajaran(p, data);
  }
}

function cekInfo(p, d, kedalaman) {
  const harap = JENIS_INFO[kedalaman - 1];
  if (d.jenis !== harap) salah(p, `"jenis" seharusnya "${harap}" untuk folder di tingkat ini`);
  if (!d.nama) salah(p, '"nama" wajib diisi');
  if ((harap === 'jenjang' || harap === 'jalur') && !['aktif', 'segera'].includes(d.status)) salah(p, '"status" harus "aktif" atau "segera"');
}

function cekPilihan(p, label, s) {
  if (!Array.isArray(s.pilihan) || s.pilihan.length < 2) salah(p, `${label}: minimal 2 pilihan`);
  else if (!Number.isInteger(s.jawaban) || s.jawaban < 0 || s.jawaban >= s.pilihan.length) salah(p, `${label}: "jawaban" harus indeks 0–${s.pilihan.length - 1}`);
}

function cekPelajaran(p, d) {
  jumlahPelajaran++;
  if (!d.judul) salah(p, '"judul" wajib diisi');
  if (!Array.isArray(d.langkah) || d.langkah.length === 0) salah(p, '"langkah" minimal 1');
  (d.langkah ?? []).forEach((l, i) => {
    if (!JENIS_LANGKAH.includes(l.jenis)) salah(p, `langkah #${i + 1}: jenis "${l.jenis}" tidak dikenal`);
  });
  if (!Array.isArray(d.latihan)) salah(p, '"latihan" harus berupa daftar (boleh kosong [])');
  if (d.tujuan !== undefined && (!Array.isArray(d.tujuan) || d.tujuan.some((t) => typeof t !== 'string' || !t))) salah(p, '"tujuan" harus daftar kalimat');
  (d.langkah ?? []).forEach((l, i) => l.jenis === 'frasa' && (!l.asing || !l.arti || !l.lang) && salah(p, `langkah #${i + 1}: frasa perlu "asing", "arti", "lang"`));
  const bahan = bankJalur.get(path.resolve(p, '../../..')) ?? {};
  (d.bank ?? []).forEach((r, i) => {
    if (!JENIS_RESEP.includes(r.jenis)) return salah(p, `bank #${i + 1}: jenis resep "${r.jenis}" tidak dikenal`);
    for (const b of BUTUH_BAHAN[r.jenis] ?? []) if (!bahan[b]?.length) salah(p, `bank #${i + 1} (${r.jenis}): butuh "${b}" di _bank.json jalur ini`);
    if (r.jenis === 'kamus' && (!r.level || !r.nama || !r.lang)) salah(p, `bank #${i + 1}: kamus perlu "level", "nama", "lang"`);
    if (r.jenis === 'kamus' && (bahan.kamus ?? []).filter((k) => k.level === r.level && (!r.tema || k.tema === r.tema)).length < 3) salah(p, `bank #${i + 1}: kamus tingkat "${r.level}" tema "${r.tema ?? '(semua)'}" kurang dari 3 entri`);
    if (r.jenis === 'fakta' && r.kelompok && !bahan.fakta?.some((f) => f.kelompok === r.kelompok)) salah(p, `bank #${i + 1}: tidak ada fakta berkelompok "${r.kelompok}"`);
  });
  (d.latihan ?? []).forEach((s, i) => {
    const label = `soal #${i + 1}`;
    if (!JENIS_SOAL.includes(s.jenis)) return salah(p, `${label}: jenis "${s.jenis}" tidak dikenal`);
    if (s.jenis === 'susun-kata') {
      if (!Array.isArray(s.suku) || s.suku.length < 2) salah(p, `${label}: "suku" minimal 2 potongan`);
    } else cekPilihan(p, label, s);
  });
}

function cekBank(p, d) {
  for (const [kunci, isi] of Object.entries(d)) if (!kunci.startsWith('_') && (!Array.isArray(isi) || isi.length < 3)) salah(p, `"${kunci}" harus daftar berisi minimal 3`);
  for (const [i, f] of (d.fakta ?? []).entries()) if (!f.tanya || !f.jawab || !(f.salah?.length >= 2)) salah(p, `fakta #${i + 1}: perlu "tanya", "jawab", dan minimal 2 "salah"`);
  for (const [i, k] of (d.kosakata ?? []).entries()) if (!k.id || !k.en) salah(p, `kosakata #${i + 1}: perlu "id" dan "en"`);
  const gambar = new Set();
  for (const k of d.kata ?? []) {
    if (!k.kata || !Array.isArray(k.suku) || !k.gambar) salah(p, `kata ${JSON.stringify(k)}: perlu "kata", "suku", "gambar"`);
    else if (k.suku.join('') !== k.kata) salah(p, `kata "${k.kata}": gabungan suku (${k.suku.join('-')}) tidak sama dengan katanya`);
    if (gambar.has(k.gambar)) salah(p, `gambar ${k.gambar} dipakai lebih dari satu kata (pilihan gambar jadi membingungkan)`);
    gambar.add(k.gambar);
  }
}

function cekPermainan(p, d) {
  const ids = new Set();
  for (const [i, g] of (d.permainan ?? []).entries()) {
    const label = `permainan #${i + 1}`;
    if (!g.id) salah(p, `${label}: "id" wajib`);
    else if (ids.has(g.id)) salah(p, `${label}: id "${g.id}" kembar`);
    ids.add(g.id);
    if (!JENIS_PERMAINAN.includes(g.jenis)) salah(p, `${label}: jenis "${g.jenis}" tidak dikenal`);
    if (g.jenis === 'cocokkan' && !(g.pasangan?.length >= 2)) salah(p, `${label}: minimal 2 pasangan`);
    if (g.jenis === 'balon') g.ronde?.forEach((r, j) => (!r.benar || !r.salah?.length) && salah(p, `${label} ronde #${j + 1}: perlu "benar" dan "salah"`));
    if (g.jenis === 'susun-kata' && !(g.kata?.length >= 1)) salah(p, `${label}: minimal 1 kata`);
    if (['kilat', 'hujan', 'lari', 'terbang'].includes(g.jenis) && !(g.resep?.length >= 1)) salah(p, `${label}: perlu "resep"`);
    for (const r of g.resep ?? []) if (!JENIS_RESEP.includes(r.jenis)) salah(p, `${label}: resep "${r.jenis}" tidak dikenal`);
  }
}

telusuri(AKAR, 0);

if (kesalahan.length) {
  console.error(`\n❌ Ditemukan ${kesalahan.length} masalah di konten:\n  - ${kesalahan.join('\n  - ')}\n`);
  process.exit(1);
}
console.log(`✅ Konten valid (${jumlahPelajaran} pelajaran).`);
