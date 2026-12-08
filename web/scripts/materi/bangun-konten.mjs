// Membangun materi semua jenjang (PAUD → Dewasa) ke web/src/content.
import fs from 'node:fs';
import path from 'node:path';
import { TUJUAN } from './tujuan.mjs';
import { ACAK_UMUM } from './data/acak-umum.mjs';

// Folder tujuan: web/src/content (atau folder lain jika diberikan sebagai argumen).
const AKAR = process.argv[2] ?? path.join(path.dirname(new URL(import.meta.url).pathname), '..', '..', 'src', 'content');
const tulis = (rel, data) => {
  const p = path.join(AKAR, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n');
};
const teks = (isi, judul) => (judul ? { jenis: 'teks', judul, isi } : { jenis: 'teks', isi });
const contoh = (judul, isi) => ({ jenis: 'contoh', judul, isi });
const daftar = (judul, butir) => ({ jenis: 'daftar', judul, butir });
const tips = (isi) => ({ jenis: 'tips', isi });
const pg = (tanya, benar, salah, penjelasan) => ({ jenis: 'pilihan-ganda', tanya, pilihan: [benar, ...salah], jawaban: 0, ...(penjelasan ? { penjelasan } : {}) });
const F = (kelompok, tanya, jawab, ...salah) => ({ kelompok, tanya, jawab, salah });

/** Membuat satu jalur lengkap. mapel: [{ id, nama, ikon, warna, ket, lencana?, bab: [{ id, nama, ikon, pelajaran: [{ id, ...data }] }] }] */
function jalur(dir, info, bank, mapel, permainan) {
  tulis(`${dir}/_info.json`, { jenis: 'jalur', ...info, status: 'aktif' });
  if (bank) tulis(`${dir}/_bank.json`, bank);
  if (permainan) tulis(`${dir}/_permainan.json`, { permainan });
  mapel.forEach((m, im) => {
    const md = `${dir}/${String(im + 1).padStart(2, '0')}-${m.id}`;
    tulis(`${md}/_info.json`, { jenis: 'mapel', nama: m.nama, ikon: m.ikon, warna: m.warna, keterangan: m.ket, ...(m.lencana ? { lencana: m.lencana } : {}) });
    m.bab.forEach((b, ib) => {
      const bd = `${md}/${String(ib + 1).padStart(2, '0')}-${b.id}`;
      tulis(`${bd}/_info.json`, { jenis: 'bab', nama: b.nama, ikon: b.ikon });
      b.pelajaran.forEach((p, ip) => {
        const { id, ...isi } = p;
        const tujuan = isi.tujuan ?? TUJUAN[`${dir}/${m.id}/${id}`];
        if (!tujuan) throw new Error(`tujuan belum ditulis: ${dir}/${m.id}/${id}`);
        tulis(`${bd}/${String(ip + 1).padStart(2, '0')}-${id}.json`, { menit: 7, latihan: [], jumlahSoal: 8, ...isi, tujuan });
      });
    });
  });
}
const aktifkanJenjang = (dir) => {
  const p = path.join(AKAR, dir, '_info.json');
  const d = JSON.parse(fs.readFileSync(p, 'utf8'));
  d.status = 'aktif';
  fs.writeFileSync(p, JSON.stringify(d, null, 2) + '\n');
};

// ===================== BAHAN BERSAMA =====================
const DATA = path.join(path.dirname(new URL(import.meta.url).pathname), 'data');
const bankSD = JSON.parse(fs.readFileSync(path.join(DATA, 'bank-sd-dasar.json'), 'utf8'));
const permainanSD = JSON.parse(fs.readFileSync(path.join(DATA, 'permainan-sd.json'), 'utf8')).permainan;
const bankAnak = { kata: bankSD.kata, benda: bankSD.benda, nama: bankSD.nama, barang: bankSD.barang, kalimat: bankSD.kalimat };

const KOSAKATA_DASAR = [
  ['buku', 'book'], ['pensil', 'pencil'], ['meja', 'table'], ['kursi', 'chair'], ['pintu', 'door'], ['jendela', 'window'], ['rumah', 'house'], ['sekolah', 'school'],
  ['guru', 'teacher'], ['murid', 'student'], ['teman', 'friend'], ['keluarga', 'family'], ['ayah', 'father'], ['ibu', 'mother'], ['kakak', 'older sibling'], ['adik', 'younger sibling'],
  ['kucing', 'cat'], ['anjing', 'dog'], ['burung', 'bird'], ['ikan', 'fish'], ['sapi', 'cow'], ['kuda', 'horse'], ['gajah', 'elephant'], ['harimau', 'tiger'],
  ['merah', 'red'], ['biru', 'blue'], ['hijau', 'green'], ['kuning', 'yellow'], ['hitam', 'black'], ['putih', 'white'], ['ungu', 'purple'], ['cokelat', 'brown'],
  ['satu', 'one'], ['dua', 'two'], ['tiga', 'three'], ['empat', 'four'], ['lima', 'five'], ['enam', 'six'], ['tujuh', 'seven'], ['delapan', 'eight'], ['sembilan', 'nine'], ['sepuluh', 'ten'],
  ['makan', 'eat'], ['minum', 'drink'], ['tidur', 'sleep'], ['berlari', 'run'], ['berjalan', 'walk'], ['membaca', 'read'], ['menulis', 'write'], ['bermain', 'play'],
  ['berenang', 'swim'], ['bernyanyi', 'sing'], ['menari', 'dance'], ['memasak', 'cook'], ['besar', 'big'], ['kecil', 'small'], ['panas', 'hot'], ['dingin', 'cold'],
  ['senang', 'happy'], ['sedih', 'sad'], ['lapar', 'hungry'], ['haus', 'thirsty'], ['lelah', 'tired'], ['cantik', 'beautiful'], ['cepat', 'fast'], ['lambat', 'slow'],
  ['air', 'water'], ['nasi', 'rice'], ['roti', 'bread'], ['susu', 'milk'], ['telur', 'egg'], ['buah', 'fruit'], ['sayur', 'vegetable'], ['apel', 'apple'],
  ['pisang', 'banana'], ['jeruk', 'orange'], ['matahari', 'sun'], ['bulan', 'moon'], ['bintang', 'star'], ['hujan', 'rain'], ['langit', 'sky'], ['laut', 'sea'],
  ['gunung', 'mountain'], ['sungai', 'river'], ['pohon', 'tree'], ['bunga', 'flower'], ['mata', 'eye'], ['telinga', 'ear'], ['hidung', 'nose'], ['mulut', 'mouth'],
  ['tangan', 'hand'], ['kaki', 'foot'], ['kepala', 'head'], ['rambut', 'hair'], ['baju', 'shirt'], ['sepatu', 'shoes'], ['topi', 'hat'], ['tas', 'bag'],
  ['mobil', 'car'], ['sepeda', 'bicycle'], ['kereta', 'train'], ['pesawat', 'airplane'], ['kapal', 'ship'], ['jalan', 'road'], ['kota', 'city'], ['desa', 'village'],
  ['pagi', 'morning'], ['siang', 'afternoon'], ['malam', 'night'], ['hari', 'day'], ['minggu', 'week'], ['tahun', 'year'], ['hari ini', 'today'], ['besok', 'tomorrow'],
  ['kemarin', 'yesterday'], ['dapur', 'kitchen'], ['kamar tidur', 'bedroom'], ['kamar mandi', 'bathroom'], ['taman', 'garden'], ['pasar', 'market'], ['rumah sakit', 'hospital'], ['perpustakaan', 'library'],
  ['dokter', 'doctor'], ['polisi', 'police'], ['petani', 'farmer'], ['ponsel', 'mobile phone'], ['komputer', 'computer'], ['permainan', 'game'], ['musik', 'music'], ['film', 'movie'],
  ['bola', 'ball'], ['payung', 'umbrella'], ['jam', 'clock'], ['uang', 'money'], ['hadiah', 'gift'], ['ulang tahun', 'birthday'], ['liburan', 'holiday'], ['pantai', 'beach'],
].map(([id, en]) => ({ id, en }));

const KOSAKATA_KERJA = [
  ['rapat', 'meeting'], ['jadwal', 'schedule'], ['tenggat waktu', 'deadline'], ['laporan', 'report'], ['gaji', 'salary'], ['wawancara', 'interview'], ['lamaran kerja', 'job application'], ['riwayat hidup', 'curriculum vitae (CV)'],
  ['pelanggan', 'customer'], ['pemasok', 'supplier'], ['karyawan', 'employee'], ['atasan', 'supervisor'], ['rekan kerja', 'colleague'], ['tugas', 'task'], ['proyek', 'project'], ['anggaran', 'budget'],
  ['faktur', 'invoice'], ['tanda terima', 'receipt'], ['keuntungan', 'profit'], ['kerugian', 'loss'], ['penjualan', 'sales'], ['harga', 'price'], ['diskon', 'discount'], ['pajak', 'tax'],
  ['kontrak', 'contract'], ['persetujuan', 'approval'], ['keluhan', 'complaint'], ['pengiriman', 'delivery'], ['gudang', 'warehouse'], ['pesanan', 'order'], ['stok', 'stock'], ['pelatihan', 'training'],
  ['keterampilan', 'skill'], ['pengalaman', 'experience'], ['tanggung jawab', 'responsibility'], ['tujuan', 'goal'], ['kemajuan', 'progress'], ['masalah', 'issue'], ['solusi', 'solution'], ['saran', 'suggestion'],
  ['izin cuti', 'leave permit'], ['lembur', 'overtime'], ['shift malam', 'night shift'], ['kantor', 'office'], ['pabrik', 'factory'], ['bengkel', 'workshop'], ['peralatan', 'equipment'], ['keselamatan kerja', 'work safety'],
  ['surel', 'email'], ['lampiran', 'attachment'], ['kata sandi', 'password'], ['akun', 'account'], ['jaringan', 'network'], ['perangkat lunak', 'software'], ['perangkat keras', 'hardware'], ['pembaruan', 'update'],
  ['membeli', 'buy'], ['menjual', 'sell'], ['membayar', 'pay'], ['meminjam', 'borrow'], ['menyimpan', 'save'], ['mengirim', 'send'], ['menerima', 'receive'], ['memeriksa', 'check'],
  ['memperbaiki', 'repair'], ['mengganti', 'replace'], ['memasang', 'install'], ['membersihkan', 'clean'], ['mengukur', 'measure'], ['menghitung', 'calculate'], ['mencatat', 'record'], ['menjelaskan', 'explain'],
].map(([id, en]) => ({ id, en }));

const KOSAKATA_AKADEMIK = [
  ['penelitian', 'research'], ['hipotesis', 'hypothesis'], ['variabel', 'variable'], ['data', 'data'], ['analisis', 'analysis'], ['kesimpulan', 'conclusion'], ['pendahuluan', 'introduction'], ['metode', 'method'],
  ['sampel', 'sample'], ['populasi', 'population'], ['teori', 'theory'], ['bukti', 'evidence'], ['sumber', 'source'], ['kutipan', 'citation'], ['daftar pustaka', 'bibliography'], ['abstrak', 'abstract'],
  ['tujuan penelitian', 'research objective'], ['rumusan masalah', 'problem statement'], ['tinjauan pustaka', 'literature review'], ['temuan', 'findings'], ['pembahasan', 'discussion'], ['saran', 'recommendation'], ['keterbatasan', 'limitation'], ['kerangka', 'framework'],
  ['kuesioner', 'questionnaire'], ['wawancara', 'interview'], ['pengamatan', 'observation'], ['percobaan', 'experiment'], ['kelompok kontrol', 'control group'], ['rata-rata', 'mean'], ['simpangan baku', 'standard deviation'], ['signifikan', 'significant'],
  ['dosen', 'lecturer'], ['mahasiswa', 'college student'], ['skripsi', 'undergraduate thesis'], ['semester', 'semester'], ['tugas akhir', 'final project'], ['beasiswa', 'scholarship'], ['jurusan', 'major'], ['mata kuliah', 'course'],
  ['menganalisis', 'analyze'], ['membandingkan', 'compare'], ['mengevaluasi', 'evaluate'], ['menafsirkan', 'interpret'], ['merangkum', 'summarize'], ['mendefinisikan', 'define'], ['memperkirakan', 'estimate'], ['mengidentifikasi', 'identify'],
  ['akibatnya', 'consequently'], ['namun', 'however'], ['selain itu', 'moreover'], ['oleh karena itu', 'therefore'], ['sebaliknya', 'in contrast'], ['misalnya', 'for example'], ['secara umum', 'in general'], ['pada akhirnya', 'ultimately'],
].map(([id, en]) => ({ id, en }));

const NAMA_REMAJA = ['Raka', 'Nadia', 'Bima', 'Kirana', 'Dimas', 'Salsa', 'Fajar', 'Aulia', 'Rizky', 'Putri', 'Arif', 'Maya', 'Yoga', 'Intan', 'Galih', 'Tiara'];

// ===================== PAUD =====================
aktifkanJenjang('01-paud');
jalur('01-paud/01-umum', { nama: 'PAUD', keterangan: 'Bermain sambil mengenal dunia', ikon: '🧸' }, bankAnak, [
  {
    id: 'kenal-dunia', nama: 'Kenal Dunia', ikon: '🌈', warna: '#f59e0b', ket: 'Hewan, buah, kendaraan, dan benda di sekitar', lencana: { nama: 'Penjelajah Cilik', ikon: '🌈' },
    bab: [
      { id: 'hewan', nama: 'Hewan Lucu', ikon: '🐾', pelajaran: [
        { id: 'hewan-di-rumah', judul: 'Hewan di Sekitar Rumah', ikon: '🐱', menit: 4, ringkasan: 'Kucing, ayam, ikan, dan bebek.', langkah: [
          teks('Ayo kenalan dengan hewan di sekitar rumah!'),
          { jenis: 'kata', kata: 'kucing', suku: ['ku', 'cing'], gambar: '🐱' }, { jenis: 'kata', kata: 'ayam', suku: ['a', 'yam'], gambar: '🐔' },
          { jenis: 'kata', kata: 'ikan', suku: ['i', 'kan'], gambar: '🐟' }, { jenis: 'kata', kata: 'bebek', suku: ['be', 'bek'], gambar: '🦆' },
        ], latihan: [{ jenis: 'pilih-gambar', tanya: 'Mana kucing?', pilihan: [{ gambar: '🐱' }, { gambar: '🐔' }, { gambar: '🐟' }], jawaban: 0 }],
          bank: [{ jenis: 'dengar-gambar' }], jumlahSoal: 5 },
        { id: 'hewan-di-hutan', judul: 'Hewan di Hutan', ikon: '🦁', menit: 4, ringkasan: 'Gajah, harimau, monyet, dan zebra.', langkah: [
          teks('Di hutan ada banyak hewan besar!'),
          { jenis: 'kata', kata: 'gajah', suku: ['ga', 'jah'], gambar: '🐘' }, { jenis: 'kata', kata: 'harimau', suku: ['ha', 'ri', 'mau'], gambar: '🐯' },
          { jenis: 'kata', kata: 'monyet', suku: ['mo', 'nyet'], gambar: '🐒' }, { jenis: 'kata', kata: 'zebra', suku: ['ze', 'bra'], gambar: '🦓' },
        ], latihan: [{ jenis: 'pilih-gambar', tanya: 'Mana gajah?', pilihan: [{ gambar: '🐘' }, { gambar: '🐒' }, { gambar: '🦓' }], jawaban: 0 }],
          bank: [{ jenis: 'dengar-gambar' }], jumlahSoal: 5 },
      ] },
      { id: 'sekitar', nama: 'Benda di Sekitarku', ikon: '🏠', pelajaran: [
        { id: 'buah', judul: 'Buah Segar', ikon: '🍎', menit: 4, ringkasan: 'Apel, pisang, jeruk, semangka.', langkah: [
          teks('Buah itu enak dan menyehatkan!'),
          { jenis: 'kata', kata: 'apel', suku: ['a', 'pel'], gambar: '🍎' }, { jenis: 'kata', kata: 'pisang', suku: ['pi', 'sang'], gambar: '🍌' },
          { jenis: 'kata', kata: 'jeruk', suku: ['je', 'ruk'], gambar: '🍊' }, { jenis: 'kata', kata: 'semangka', suku: ['se', 'mang', 'ka'], gambar: '🍉' },
        ], latihan: [{ jenis: 'pilih-gambar', tanya: 'Mana pisang?', pilihan: [{ gambar: '🍌' }, { gambar: '🍎' }, { gambar: '🍉' }], jawaban: 0 }],
          bank: [{ jenis: 'dengar-gambar' }], jumlahSoal: 5 },
        { id: 'kendaraan', judul: 'Kendaraan', ikon: '🚗', menit: 4, ringkasan: 'Mobil, bus, kereta, pesawat.', langkah: [
          teks('Ayo naik kendaraan! Brum brum!'),
          { jenis: 'kata', kata: 'mobil', suku: ['mo', 'bil'], gambar: '🚗' }, { jenis: 'kata', kata: 'bus', suku: ['bus'], gambar: '🚌' },
          { jenis: 'kata', kata: 'kereta', suku: ['ke', 're', 'ta'], gambar: '🚆' }, { jenis: 'kata', kata: 'pesawat', suku: ['pe', 'sa', 'wat'], gambar: '✈️' },
        ], latihan: [{ jenis: 'pilih-gambar', tanya: 'Mana pesawat?', pilihan: [{ gambar: '✈️' }, { gambar: '🚗' }, { gambar: '🚌' }], jawaban: 0 }],
          bank: [{ jenis: 'dengar-gambar' }], jumlahSoal: 5 },
      ] },
    ],
  },
  {
    id: 'angka-kecil', nama: 'Angka Kecil', ikon: '🔢', warna: '#10b981', ket: 'Berhitung 1 sampai 5 dengan benda', lencana: { nama: 'Jago Hitung Cilik', ikon: '🔢' },
    bab: [{ id: 'hitung', nama: 'Ayo Berhitung', ikon: '🖐️', pelajaran: [
      { id: 'angka-1-3', judul: 'Angka 1, 2, 3', ikon: '1️⃣', menit: 4, ringkasan: 'Menghitung sampai tiga.', langkah: [
        teks('Ayo hitung bersama!'), { jenis: 'kartu-angka', angka: 1, benda: '🍎' }, { jenis: 'kartu-angka', angka: 2, benda: '🐥' }, { jenis: 'kartu-angka', angka: 3, benda: '⭐' },
      ], latihan: [{ jenis: 'hitung-benda', benda: '🐥', kiri: 2, pilihan: [2, 1, 3], jawaban: 0 }], bank: [{ jenis: 'hitung-benda', min: 1, maks: 3 }, { jenis: 'dengar-angka', maks: 3 }], jumlahSoal: 5 },
      { id: 'angka-4-5', judul: 'Angka 4 dan 5', ikon: '5️⃣', menit: 4, ringkasan: 'Menghitung sampai lima.', langkah: [
        teks('Sekarang sampai lima! Lihat jari tanganmu.'), { jenis: 'kartu-angka', angka: 4, benda: '🚗' }, { jenis: 'kartu-angka', angka: 5, benda: '🖐️' },
      ], latihan: [{ jenis: 'hitung-benda', benda: '🚗', kiri: 4, pilihan: [4, 5, 3], jawaban: 0 }], bank: [{ jenis: 'hitung-benda', min: 1, maks: 5 }, { jenis: 'dengar-angka', maks: 5 }], jumlahSoal: 5 },
    ] }],
  },
], permainanSD.filter((g) => ['cocokkan-angka', 'balon-angka'].includes(g.id)));

// ===================== TK =====================
aktifkanJenjang('02-tk');
jalur('02-tk/01-umum', { nama: 'TK', keterangan: 'Siap masuk SD: huruf & angka', ikon: '🖍️' }, bankAnak, [
  {
    id: 'huruf', nama: 'Kenal Huruf', ikon: '🔤', warna: '#ec4899', ket: 'Huruf A sampai Z dan bunyinya', lencana: { nama: 'Sahabat Huruf', ikon: '🔤' },
    bab: [{ id: 'abjad', nama: 'Abjad', ikon: '🅰️', pelajaran: [
      { id: 'huruf-a-j', judul: 'Huruf A sampai J', ikon: '🅰️', menit: 6, ringkasan: 'Sepuluh huruf pertama.', langkah: [
        teks('Ayo kenali huruf dan bunyinya!'),
        ...[['A', '🐔', 'Ayam'], ['B', '⚽', 'Bola'], ['C', '🌶️', 'Cabai'], ['D', '🎲', 'Dadu'], ['E', '🦅', 'Elang'], ['F', '📷', 'Foto'], ['G', '🐘', 'Gajah'], ['H', '🐯', 'Harimau'], ['I', '🐟', 'Ikan'], ['J', '🍊', 'Jeruk']]
          .map(([huruf, gambar, kata]) => ({ jenis: 'kartu-huruf', huruf, gambar, kata })),
      ], latihan: [{ jenis: 'dengar-pilih', suara: 'Mana huruf B?', pilihan: ['B', 'D', 'P'], jawaban: 0 }], bank: [{ jenis: 'dengar-huruf', huruf: 'ABCDEFGHIJ' }, { jenis: 'huruf-awal', huruf: 'ABCDEGHIJ' }], jumlahSoal: 6 },
      { id: 'huruf-k-t', judul: 'Huruf K sampai T', ikon: '🔠', menit: 6, ringkasan: 'Sepuluh huruf berikutnya.', langkah: [
        teks('Kita lanjutkan ke huruf berikutnya!'),
        ...[['K', '🐱', 'Kucing'], ['L', '🍋', 'Lemon'], ['M', '🚗', 'Mobil'], ['N', '🍍', 'Nanas'], ['O', '🍳', 'Omelet'], ['P', '🍌', 'Pisang'], ['Q', '📖', 'Quran'], ['R', '🏠', 'Rumah'], ['S', '🐄', 'Sapi'], ['T', '🎩', 'Topi']]
          .map(([huruf, gambar, kata]) => ({ jenis: 'kartu-huruf', huruf, gambar, kata })),
      ], latihan: [{ jenis: 'dengar-pilih', suara: 'Mana huruf M?', pilihan: ['M', 'N', 'W'], jawaban: 0 }], bank: [{ jenis: 'dengar-huruf', huruf: 'KLMNOPQRST' }, { jenis: 'huruf-awal', huruf: 'KLMNPRST' }], jumlahSoal: 6 },
      { id: 'huruf-u-z', judul: 'Huruf U sampai Z', ikon: '🔡', menit: 5, ringkasan: 'Huruf terakhir dan dengar kata.', langkah: [
        teks('Tinggal sedikit lagi, semangat!'),
        ...[['U', '🐍', 'Ular'], ['V', '🎻', 'Viola'], ['W', '🥕', 'Wortel'], ['X', '🎹', 'Xilofon'], ['Y', '🪀', 'Yoyo'], ['Z', '🦓', 'Zebra']]
          .map(([huruf, gambar, kata]) => ({ jenis: 'kartu-huruf', huruf, gambar, kata })),
      ], latihan: [], bank: [{ jenis: 'dengar-huruf', huruf: 'UVWXYZ' }, { jenis: 'dengar-huruf', huruf: 'ABCDEFGHIJKLMNOPRSTUWYZ' }, { jenis: 'dengar-gambar' }], jumlahSoal: 6 },
    ] }],
  },
  {
    id: 'angka', nama: 'Angka 1–10', ikon: '🔢', warna: '#0ea5e9', ket: 'Berhitung dan menambah sedikit', lencana: { nama: 'Si Pintar Angka', ikon: '🔢' },
    bab: [{ id: 'hitung', nama: 'Berhitung', ikon: '🧮', pelajaran: [
      { id: 'angka-1-10', judul: 'Angka 1 sampai 10', ikon: '🔟', menit: 6, ringkasan: 'Menghitung benda sampai sepuluh.', langkah: [
        teks('Ayo hitung sampai sepuluh!'), { jenis: 'kartu-angka', angka: 6, benda: '🍓' }, { jenis: 'kartu-angka', angka: 8, benda: '🐠' }, { jenis: 'kartu-angka', angka: 10, benda: '⭐' },
      ], latihan: [], bank: [{ jenis: 'hitung-benda', min: 1, maks: 10 }, { jenis: 'dengar-angka', maks: 10 }, { jenis: 'urutan', maks: 10 }], jumlahSoal: 6 },
      { id: 'tambah-sedikit', judul: 'Menambah Sedikit', ikon: '➕', menit: 6, ringkasan: 'Penjumlahan sampai lima dengan gambar.', langkah: [
        teks('Kalau digabung, jumlahnya jadi bertambah!'), { jenis: 'hitung-benda', benda: '🍎', kiri: 2, operasi: '+', kanan: 1 }, { jenis: 'hitung-benda', benda: '🐥', kiri: 3, operasi: '+', kanan: 2 },
      ], latihan: [], bank: [{ jenis: 'tambah', maks: 5, benda: true }], jumlahSoal: 6 },
    ] }],
  },
  {
    id: 'kenal-dunia', nama: 'Kenal Dunia', ikon: '🌍', warna: '#22c55e', ket: 'Dengar kata, pilih gambarnya',
    bab: [{ id: 'kata-gambar', nama: 'Kata & Gambar', ikon: '🖼️', pelajaran: [
      { id: 'dengar-pilih-gambar', judul: 'Dengar dan Pilih', ikon: '👂', menit: 5, ringkasan: 'Lebih dari 100 benda seru: robot, roket, dino…', langkah: [
        teks('Dengarkan kata, lalu pilih gambarnya!'), { jenis: 'kata', kata: 'robot', suku: ['ro', 'bot'], gambar: '🤖' }, { jenis: 'kata', kata: 'roket', suku: ['ro', 'ket'], gambar: '🚀' },
      ], latihan: [], bank: [{ jenis: 'dengar-gambar' }], jumlahSoal: 8 },
    ] }],
  },
], permainanSD);

// ===================== SD LANJUT (kelas 4–6) =====================
const faktaSD = [
  F('makhluk', 'Bagian tumbuhan yang menyerap air dari tanah adalah…', 'Akar', 'Daun', 'Bunga', 'Buah'),
  F('makhluk', 'Tumbuhan membuat makanan sendiri melalui proses…', 'Fotosintesis', 'Respirasi', 'Evaporasi', 'Penyerbukan'),
  F('makhluk', 'Gas yang dihasilkan tumbuhan saat fotosintesis adalah…', 'Oksigen', 'Karbon dioksida', 'Nitrogen', 'Hidrogen'),
  F('makhluk', 'Hewan pemakan tumbuhan disebut…', 'Herbivora', 'Karnivora', 'Omnivora', 'Insektivora'),
  F('makhluk', 'Hewan pemakan daging disebut…', 'Karnivora', 'Herbivora', 'Omnivora', 'Detritivor'),
  F('makhluk', 'Hewan pemakan segala disebut…', 'Omnivora', 'Herbivora', 'Karnivora', 'Produsen'),
  F('tubuh', 'Organ yang memompa darah ke seluruh tubuh adalah…', 'Jantung', 'Paru-paru', 'Hati', 'Ginjal'),
  F('tubuh', 'Organ pernapasan manusia adalah…', 'Paru-paru', 'Lambung', 'Jantung', 'Usus'),
  F('antariksa', 'Planet terdekat dengan Matahari adalah…', 'Merkurius', 'Venus', 'Bumi', 'Mars'),
  F('antariksa', 'Planet yang kita tinggali adalah…', 'Bumi', 'Mars', 'Jupiter', 'Saturnus'),
  F('antariksa', 'Planet terbesar di tata surya adalah…', 'Jupiter', 'Saturnus', 'Bumi', 'Neptunus'),
  F('energi', 'Perubahan air menjadi uap disebut…', 'Menguap', 'Membeku', 'Mengembun', 'Mencair'),
  F('energi', 'Perubahan es menjadi air disebut…', 'Mencair', 'Membeku', 'Menguap', 'Menyublim'),
  F('energi', 'Air membeku pada suhu…', '0 °C', '100 °C', '50 °C', '37 °C'),
  F('antariksa', 'Sumber energi terbesar bagi Bumi adalah…', 'Matahari', 'Bulan', 'Angin', 'Minyak bumi'),
  F('energi', 'Alat untuk mengukur suhu badan adalah…', 'Termometer', 'Barometer', 'Penggaris', 'Timbangan'),
  F('energi', 'Magnet dapat menarik benda dari…', 'Besi', 'Kayu', 'Plastik', 'Kertas'),
  F('energi', 'Bunyi merambat paling cepat melalui…', 'Benda padat', 'Udara', 'Ruang hampa', 'Gas'),
  F('energi', 'Panel surya mengubah cahaya matahari menjadi energi…', 'Listrik', 'Bunyi', 'Gerak', 'Kimia'),
  F('energi', 'Daur ulang sampah plastik berguna untuk…', 'Mengurangi sampah', 'Menambah polusi', 'Membuat banjir', 'Merusak tanah'),
  F('kebangsaan', 'Ibu kota negara Indonesia yang baru bernama…', 'Nusantara', 'Jakarta', 'Bandung', 'Surabaya'),
  F('kebangsaan', 'Lambang negara Indonesia adalah…', 'Garuda Pancasila', 'Elang Jawa', 'Komodo', 'Harimau Sumatra'),
  F('kebangsaan', 'Indonesia merdeka pada tanggal…', '17 Agustus 1945', '20 Mei 1908', '28 Oktober 1928', '1 Juni 1945'),
  F('kebangsaan', 'Lagu kebangsaan Indonesia adalah…', 'Indonesia Raya', 'Garuda Pancasila', 'Tanah Airku', 'Halo-Halo Bandung'),
  F('budaya', 'Pulau terbesar di Indonesia yang seluruhnya milik Indonesia adalah…', 'Sumatra', 'Jawa', 'Bali', 'Madura'),
  F('kebangsaan', 'Semboyan bangsa Indonesia adalah…', 'Bhinneka Tunggal Ika', 'Tut Wuri Handayani', 'Gotong Royong', 'Merdeka atau Mati'),
  F('energi', 'Sila pertama Pancasila berbunyi…', 'Ketuhanan Yang Maha Esa', 'Persatuan Indonesia', 'Kemanusiaan yang adil dan beradab', 'Keadilan sosial'),
  F('makhluk', 'Hewan langka khas Pulau Komodo adalah…', 'Komodo', 'Orang utan', 'Badak', 'Anoa'),
  F('budaya', 'Rumah adat Minangkabau disebut…', 'Rumah Gadang', 'Joglo', 'Honai', 'Tongkonan'),
  F('budaya', 'Rumah adat Papua disebut…', 'Honai', 'Joglo', 'Rumah Gadang', 'Lamin'),
  F('ekonomi', 'Kegiatan menyalurkan barang dari produsen ke konsumen disebut…', 'Distribusi', 'Produksi', 'Konsumsi', 'Investasi'),
  F('ekonomi', 'Orang yang membuat barang disebut…', 'Produsen', 'Konsumen', 'Distributor', 'Pembeli'),
];
// Sementara (sampai Kelas 4–6 lengkap). Kelas 1–6 dibuat oleh bangun-sekolah.mjs.
jalur('03-sd/09-lanjut', { nama: 'Ringkasan Kelas 4–6', keterangan: 'Sementara · Matematika, IPAS, Bahasa Inggris', ikon: '🌳' },
  { ...bankAnak, kosakata: KOSAKATA_DASAR, fakta: faktaSD }, [
  {
    id: 'matematika', nama: 'Matematika', ikon: '➗', warna: '#ef4444', ket: 'Perkalian, pembagian, soal cerita', lencana: { nama: 'Jagoan Matematika', ikon: '➗' },
    bab: [
      { id: 'perkalian', nama: 'Perkalian & Pembagian', ikon: '✖️', pelajaran: [
        { id: 'perkalian', judul: 'Perkalian 1–10', ikon: '✖️', ringkasan: 'Perkalian adalah penjumlahan berulang.', langkah: [
          teks('Perkalian adalah penjumlahan berulang.', 'Apa itu perkalian?'),
          contoh('3 × 4', '3 × 4 artinya 4 + 4 + 4 = 12'),
          tips('Hafalkan perkalian 2, 5, dan 10 dulu. Ketiganya paling mudah!'),
        ], latihan: [pg('6 × 7 = …', '42', ['36', '48'])], bank: [{ jenis: 'kali', maks: 10 }] },
        { id: 'pembagian', judul: 'Pembagian', ikon: '➗', ringkasan: 'Membagi sama banyak.', langkah: [
          teks('Pembagian artinya membagi sama banyak. Pembagian adalah kebalikan perkalian.'),
          contoh('12 : 3', '12 permen dibagi ke 3 anak.\nSetiap anak dapat 4, karena 3 × 4 = 12.'),
        ], latihan: [pg('24 : 6 = …', '4', ['3', '6'])], bank: [{ jenis: 'bagi', maks: 10 }, { jenis: 'kali', maks: 10 }] },
      ] },
      { id: 'cerita', nama: 'Soal Cerita', ikon: '📝', pelajaran: [
        { id: 'cerita-besar', judul: 'Soal Cerita sampai 100', ikon: '📝', ringkasan: 'Menambah dan mengurangi dalam cerita.', langkah: [
          teks('Baca soalnya pelan-pelan. Cari angkanya, lalu tentukan: ditambah atau dikurangi?'),
          daftar('Kata kunci', ['"dapat lagi", "dibelikan", "total" → tambah', '"diberikan", "hilang", "dimakan", "sisa" → kurang']),
        ], latihan: [], bank: [{ jenis: 'cerita', operasi: '+', maks: 100 }, { jenis: 'cerita', operasi: '-', maks: 100 }, { jenis: 'tambah', maks: 100 }, { jenis: 'kurang', maks: 100 }] },
      ] },
    ],
  },
  {
    id: 'ipas', nama: 'IPAS', ikon: '🔬', warna: '#22c55e', ket: 'Ilmu Pengetahuan Alam dan Sosial', lencana: { nama: 'Ilmuwan Muda', ikon: '🔬' },
    bab: [
      { id: 'alam', nama: 'Ilmu Alam', ikon: '🌿', pelajaran: [
        { id: 'makhluk-hidup', judul: 'Tumbuhan dan Hewan', ikon: '🌱', ringkasan: 'Fotosintesis dan jenis makanan hewan.', langkah: [
          teks('Tumbuhan membuat makanannya sendiri dari air, karbon dioksida, dan cahaya matahari. Prosesnya disebut fotosintesis, dan menghasilkan oksigen.', 'Fotosintesis'),
          daftar('Hewan menurut makanannya', ['Herbivora: pemakan tumbuhan (sapi, kambing)', 'Karnivora: pemakan daging (harimau, elang)', 'Omnivora: pemakan segala (ayam, manusia)']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'makhluk' }] },
        { id: 'tubuh-manusia', judul: 'Organ Tubuh Manusia', ikon: '🫀', ringkasan: 'Jantung, paru-paru, dan fungsinya.', langkah: [
          daftar('Organ penting', ['Jantung: memompa darah ke seluruh tubuh', 'Paru-paru: bernapas, mengambil oksigen', 'Lambung: mencerna makanan', 'Otak: pusat pengendali tubuh']),
          tips('Olahraga teratur membuat jantung dan paru-paru lebih kuat.'),
        ], latihan: [pg('Organ untuk berpikir adalah…', 'Otak', ['Lambung', 'Ginjal'])], bank: [{ jenis: 'fakta', kelompok: 'tubuh' }] },
        { id: 'bumi-antariksa', judul: 'Bumi dan Tata Surya', ikon: '🪐', ringkasan: 'Matahari dan planet-planet.', langkah: [
          teks('Tata surya terdiri atas Matahari dan 8 planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.'),
          tips('Jembatan keledai: "Mari Volunteer Bumi Mau Jaga Satwa Untuk Negeri".'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'antariksa' }] },
        { id: 'energi-wujud', judul: 'Energi dan Perubahan Wujud', ikon: '💧', ringkasan: 'Menguap, membeku, magnet, bunyi.', langkah: [
          daftar('Perubahan wujud', ['Mencair: padat → cair (es → air)', 'Membeku: cair → padat', 'Menguap: cair → gas', 'Mengembun: gas → cair']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'energi' }] },
      ] },
      { id: 'sosial', nama: 'Ilmu Sosial', ikon: '🇮🇩', pelajaran: [
        { id: 'kebangsaan', judul: 'Sejarah dan Kebangsaan', ikon: '🇮🇩', ringkasan: 'Kemerdekaan, Pancasila, lambang negara.', langkah: [
          teks('Indonesia merdeka pada 17 Agustus 1945. Dasar negara kita adalah Pancasila, dengan lambang Garuda Pancasila.'),
          tips('Bhinneka Tunggal Ika artinya "berbeda-beda tetapi tetap satu".'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'kebangsaan' }] },
        { id: 'budaya', judul: 'Keragaman Budaya Nusantara', ikon: '🏠', ringkasan: 'Pulau, rumah adat, satwa khas.', langkah: [
          teks('Indonesia punya lebih dari 17.000 pulau dan ratusan suku bangsa, masing-masing dengan rumah adat, tarian, dan bahasa daerah.'),
          daftar('Contoh rumah adat', ['Rumah Gadang: Sumatra Barat', 'Joglo: Jawa Tengah', 'Honai: Papua', 'Tongkonan: Sulawesi Selatan']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'budaya' }] },
        { id: 'ekonomi', judul: 'Kegiatan Ekonomi', ikon: '🏪', ringkasan: 'Produksi, distribusi, konsumsi.', langkah: [
          daftar('Tiga kegiatan ekonomi', ['Produksi: membuat barang/jasa (produsen)', 'Distribusi: menyalurkan barang (distributor)', 'Konsumsi: memakai barang (konsumen)']),
        ], latihan: [pg('Orang yang memakai barang disebut…', 'Konsumen', ['Produsen', 'Distributor'])], bank: [{ jenis: 'fakta', kelompok: 'ekonomi' }] },
      ] },
    ],
  },
  {
    id: 'bahasa-inggris', nama: 'Bahasa Inggris', ikon: '🇬🇧', warna: '#6366f1', ket: '150 kosakata sehari-hari',
    bab: [{ id: 'kosakata', nama: 'Kosakata', ikon: '💬', pelajaran: [
      { id: 'kosakata-dasar', judul: 'Kosakata Sehari-hari', ikon: '💬', ringkasan: 'Benda, hewan, warna, angka, kegiatan.', langkah: [
        daftar('Contoh', ['book = buku', 'cat = kucing', 'red = merah', 'eat = makan', 'happy = senang']),
        tips('Tempel kertas bertuliskan nama bahasa Inggris di benda-benda di rumahmu.'),
      ], latihan: [], bank: [{ jenis: 'kosakata' }] },
    ] }],
  },
]);

// ===================== SMP =====================
aktifkanJenjang('04-smp');
const faktaSMP = [
  F('kimia', 'Perubahan yang menghasilkan zat baru disebut perubahan…', 'Kimia', 'Fisika', 'Wujud', 'Bentuk'),
  F('kimia', 'Contoh perubahan kimia adalah…', 'Kertas terbakar', 'Es mencair', 'Air menguap', 'Kaca pecah'),
  F('kimia', 'Zat yang tersusun dari satu jenis atom disebut…', 'Unsur', 'Senyawa', 'Campuran', 'Larutan'),
  F('kimia', 'Air laut adalah contoh…', 'Campuran', 'Unsur', 'Senyawa murni', 'Atom'),
  F('bumi', 'Lapisan bumi paling luar disebut…', 'Kerak bumi', 'Mantel', 'Inti luar', 'Inti dalam'),
  F('bumi', 'Gempa bumi akibat pergeseran lempeng disebut gempa…', 'Tektonik', 'Vulkanik', 'Runtuhan', 'Meteor'),
  F('bumi', 'Lapisan ozon melindungi bumi dari sinar…', 'Ultraviolet', 'Inframerah', 'Gamma', 'Radio'),
  F('bumi', 'Bumi berputar pada porosnya disebut…', 'Rotasi', 'Revolusi', 'Gravitasi', 'Evolusi'),
  F('bumi', 'Akibat revolusi bumi adalah terjadinya…', 'Pergantian musim', 'Siang dan malam', 'Gerhana', 'Pasang surut'),
  F('sejarah', 'Proklamasi kemerdekaan dibacakan oleh…', 'Soekarno-Hatta', 'Sutan Sjahrir', 'Ki Hajar Dewantara', 'Tan Malaka'),
  F('sejarah', 'Budi Utomo berdiri pada tahun…', '1908', '1928', '1945', '1912'),
  F('sejarah', 'Kerajaan Hindu tertua di Indonesia adalah…', 'Kutai', 'Majapahit', 'Sriwijaya', 'Mataram'),
  F('sejarah', 'Kerajaan maritim besar di Sumatra abad ke-7 adalah…', 'Sriwijaya', 'Singasari', 'Demak', 'Kediri'),
  F('geografi', 'Indonesia terletak di antara dua benua, yaitu…', 'Asia dan Australia', 'Asia dan Afrika', 'Eropa dan Asia', 'Amerika dan Australia'),
  F('geografi', 'Garis bujur 0° melewati kota…', 'Greenwich', 'Jakarta', 'Tokyo', 'New York'),
  F('ekonomi', 'Kegiatan menghasilkan barang atau jasa disebut…', 'Produksi', 'Konsumsi', 'Distribusi', 'Investasi'),
  F('ekonomi', 'Badan usaha berasaskan kekeluargaan adalah…', 'Koperasi', 'PT', 'CV', 'Firma'),
  F('fisika', 'Satuan gaya dalam SI adalah…', 'Newton', 'Joule', 'Watt', 'Pascal'),
  F('fisika', 'Satuan energi dalam SI adalah…', 'Joule', 'Newton', 'Watt', 'Volt'),
  F('biologi', 'Bagian sel yang mengatur seluruh kegiatan sel adalah…', 'Inti sel (nukleus)', 'Mitokondria', 'Ribosom', 'Vakuola'),
  F('fisika', 'Organel penghasil energi pada sel disebut…', 'Mitokondria', 'Kloroplas', 'Ribosom', 'Lisosom'),
  F('kimia', 'Zat yang pH-nya kurang dari 7 bersifat…', 'Asam', 'Basa', 'Netral', 'Garam'),
  F('kimia', 'Rumus kimia air adalah…', 'H₂O', 'CO₂', 'O₂', 'NaCl'),
  F('fisika', 'Perpindahan kalor tanpa zat perantara disebut…', 'Radiasi', 'Konduksi', 'Konveksi', 'Isolasi'),
  F('fisika', 'Lensa yang dipakai penderita rabun jauh (miopi) adalah…', 'Lensa cekung', 'Lensa cembung', 'Lensa silinder', 'Cermin datar'),
  F('biologi', 'Enzim di mulut yang mencerna karbohidrat adalah…', 'Amilase (ptialin)', 'Pepsin', 'Lipase', 'Tripsin'),
  F('bumi', 'Lapisan atmosfer tempat terjadinya cuaca adalah…', 'Troposfer', 'Stratosfer', 'Mesosfer', 'Termosfer'),
  F('bumi', 'Efek rumah kaca terutama disebabkan oleh meningkatnya gas…', 'Karbon dioksida', 'Oksigen', 'Nitrogen', 'Helium'),
  F('fisika', 'Rumus kelajuan adalah…', 'Jarak : waktu', 'Waktu : jarak', 'Jarak × waktu', 'Massa × waktu'),
  F('fisika', 'Tekanan dirumuskan sebagai…', 'Gaya : luas', 'Luas : gaya', 'Massa × volume', 'Gaya × jarak'),
  F('fisika', 'Massa jenis air kira-kira…', '1 g/cm³', '10 g/cm³', '0,1 g/cm³', '100 g/cm³'),
  F('biologi', 'Pembuluh darah yang membawa darah dari jantung adalah…', 'Arteri', 'Vena', 'Kapiler', 'Limfa'),
  F('fisika', 'Gaya yang menyebabkan benda jatuh ke bawah adalah…', 'Gravitasi', 'Gesekan', 'Magnet', 'Pegas'),
  F('geografi', 'Organisasi negara-negara Asia Tenggara disebut…', 'ASEAN', 'PBB', 'APEC', 'OPEC'),
  F('sejarah', 'Sumpah Pemuda diikrarkan pada tahun…', '1928', '1908', '1945', '1998'),
  F('ekonomi', 'Kebutuhan pokok manusia (primer) adalah…', 'Sandang, pangan, papan', 'Mobil dan ponsel', 'Liburan dan hiburan', 'Perhiasan'),
  F('ekonomi', 'Kelangkaan terjadi karena kebutuhan manusia…', 'Tidak terbatas, sumber daya terbatas', 'Terbatas, sumber daya melimpah', 'Selalu sama', 'Tidak pernah berubah'),
  F('biologi', 'Garis khayal yang membagi Bumi menjadi utara dan selatan adalah…', 'Khatulistiwa', 'Garis bujur', 'Garis balik utara', 'Meridian'),
  F('geografi', 'Peta yang menggambarkan ketinggian tempat disebut peta…', 'Topografi', 'Politik', 'Penduduk', 'Cuaca'),
  F('ekonomi', 'Badan Usaha Milik Negara disingkat…', 'BUMN', 'BUMD', 'CV', 'PT'),
];
jalur('04-smp/01-umum', { nama: 'SMP', keterangan: 'Kelas 7–9 · Matematika, IPA, IPS, Bahasa Inggris', ikon: '📘' },
  { nama: NAMA_REMAJA, barang: bankSD.barang, kosakata: KOSAKATA_DASAR, fakta: faktaSMP }, [
  {
    id: 'matematika', nama: 'Matematika', ikon: '📐', warna: '#3b82f6', ket: 'Bilangan bulat, aljabar, persen, kuadrat', lencana: { nama: 'Ahli Aljabar', ikon: '📐' },
    bab: [
      { id: 'bilangan', nama: 'Bilangan', ikon: '🔢', pelajaran: [
        { id: 'bilangan-bulat', judul: 'Operasi Bilangan Bulat', ikon: '➖', ringkasan: 'Positif, negatif, dan aturan tandanya.', langkah: [
          teks('Bilangan bulat terdiri atas bilangan negatif, nol, dan positif: …, −2, −1, 0, 1, 2, …'),
          daftar('Aturan tanda perkalian', ['positif × positif = positif', 'negatif × negatif = positif', 'positif × negatif = negatif']),
          contoh('Mengurangi bilangan negatif', '5 − (−3) = 5 + 3 = 8'),
        ], latihan: [pg('(−4) × (−6) = …', '24', ['−24', '−10'])], bank: [{ jenis: 'bilangan-bulat', maks: 20 }] },
        { id: 'kuadrat-akar', judul: 'Kuadrat dan Akar', ikon: '²', ringkasan: 'n² dan √n.', langkah: [
          teks('Kuadrat adalah bilangan dikali dirinya sendiri. Akar kuadrat adalah kebalikannya.'),
          contoh('Contoh', '7² = 7 × 7 = 49\n√49 = 7'),
        ], latihan: [], bank: [{ jenis: 'akar-kuadrat', maks: 20 }] },
      ] },
      { id: 'aljabar', nama: 'Aljabar', ikon: '🧩', pelajaran: [
        { id: 'plsv', judul: 'Persamaan Linear Satu Variabel', ikon: '⚖️', ringkasan: 'Mencari nilai x.', langkah: [
          teks('Bayangkan persamaan seperti timbangan: apa yang dilakukan di ruas kiri harus dilakukan juga di ruas kanan.'),
          contoh('3x + 5 = 20', '3x = 20 − 5\n3x = 15\nx = 15 : 3 = 5'),
          tips('Cek jawabanmu dengan memasukkan nilai x ke persamaan awal.'),
        ], latihan: [pg('Jika 2x − 4 = 10, maka x = …', '7', ['3', '6'])], bank: [{ jenis: 'plsv', maks: 12 }] },
      ] },
      { id: 'persen', nama: 'Aritmetika Sosial', ikon: '🏷️', pelajaran: [
        { id: 'diskon', judul: 'Persen, Diskon, dan Kenaikan Harga', ikon: '🏷️', ringkasan: 'Hitung diskon saat belanja online.', langkah: [
          teks('Persen artinya "per seratus". 25% = 25/100.'),
          contoh('Diskon 20% dari Rp150.000', 'Potongan = 20/100 × 150.000 = Rp30.000\nDibayar = 150.000 − 30.000 = Rp120.000'),
        ], latihan: [], bank: [{ jenis: 'persen' }] },
      ] },
    ],
  },
  {
    id: 'ipa', nama: 'IPA', ikon: '🧪', warna: '#10b981', ket: 'Fisika, biologi, kimia, bumi', lencana: { nama: 'Ilmuwan Remaja', ikon: '🧪' },
    bab: [
      { id: 'fisika', nama: 'Gaya, Energi & Gerak', ikon: '🏃', pelajaran: [
        { id: 'hukum-newton', judul: 'Hukum Newton II', ikon: '🍎', ringkasan: 'F = m × a.', langkah: [
          teks('Hukum Newton II: gaya (F) sama dengan massa (m) dikali percepatan (a).'),
          contoh('Contoh', 'Massa 10 kg, percepatan 2 m/s²\nF = 10 × 2 = 20 N'),
        ], latihan: [], bank: [{ jenis: 'newton' }] },
        { id: 'konsep-fisika', judul: 'Satuan, Tekanan & Kalor', ikon: '🌡️', ringkasan: 'Konsep fisika SMP.', langkah: [
          daftar('Rumus & konsep', ['Kelajuan = jarak : waktu', 'Tekanan = gaya : luas', 'Kalor berpindah secara konduksi, konveksi, radiasi']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'fisika' }] },
      ] },
      { id: 'biologi', nama: 'Makhluk Hidup', ikon: '🧬', pelajaran: [
        { id: 'sel-tubuh', judul: 'Sel & Sistem Tubuh', ikon: '🔬', ringkasan: 'Organel sel, pencernaan, peredaran darah.', langkah: [
          daftar('Ringkasan', ['Inti sel: pengatur kegiatan sel', 'Mitokondria: penghasil energi', 'Arteri: membawa darah dari jantung', 'Enzim amilase: mencerna karbohidrat di mulut']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'biologi' }] },
      ] },
      { id: 'kimia', nama: 'Zat & Perubahannya', ikon: '⚗️', pelajaran: [
        { id: 'zat', judul: 'Unsur, Senyawa, Campuran & pH', ikon: '⚗️', ringkasan: 'Klasifikasi zat dan sifat asam-basa.', langkah: [
          daftar('Klasifikasi zat', ['Unsur: satu jenis atom (O₂, Fe)', 'Senyawa: gabungan unsur (H₂O)', 'Campuran: beberapa zat tanpa reaksi (air laut)']),
          daftar('Skala pH', ['pH < 7 asam', 'pH = 7 netral', 'pH > 7 basa']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'kimia' }] },
      ] },
      { id: 'bumi', nama: 'Bumi & Lingkungan', ikon: '🌍', pelajaran: [
        { id: 'bumi', judul: 'Struktur Bumi & Atmosfer', ikon: '🌍', ringkasan: 'Lapisan bumi, rotasi, efek rumah kaca.', langkah: [
          daftar('Ringkasan', ['Rotasi: siang dan malam', 'Revolusi: pergantian musim', 'Troposfer: lapisan tempat cuaca', 'Efek rumah kaca: CO₂ menahan panas']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'bumi' }] },
      ] },
    ],
  },
  {
    id: 'ips', nama: 'IPS', ikon: '🌏', warna: '#f59e0b', ket: 'Sejarah, geografi, ekonomi',
    bab: [
      { id: 'sejarah', nama: 'Sejarah', ikon: '📜', pelajaran: [
        { id: 'sejarah-indonesia', judul: 'Sejarah Indonesia', ikon: '📜', ringkasan: 'Kerajaan, pergerakan nasional, kemerdekaan.', langkah: [
          daftar('Garis waktu', ['Abad ke-4: Kerajaan Kutai', 'Abad ke-7: Sriwijaya', '1908: Budi Utomo', '1928: Sumpah Pemuda', '1945: Proklamasi']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'sejarah' }] },
      ] },
      { id: 'geografi', nama: 'Geografi', ikon: '🗺️', pelajaran: [
        { id: 'geografi', judul: 'Peta dan Letak Indonesia', ikon: '🗺️', ringkasan: 'Khatulistiwa, peta, letak strategis.', langkah: [
          teks('Indonesia terletak di antara 2 benua (Asia & Australia) dan 2 samudra (Hindia & Pasifik), dilalui garis khatulistiwa.'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'geografi' }] },
      ] },
      { id: 'ekonomi', nama: 'Ekonomi', ikon: '💹', pelajaran: [
        { id: 'ekonomi', judul: 'Kebutuhan dan Kegiatan Ekonomi', ikon: '💹', ringkasan: 'Kelangkaan, kebutuhan, badan usaha.', langkah: [
          teks('Ilmu ekonomi lahir karena kelangkaan: kebutuhan manusia tidak terbatas, sedangkan sumber daya terbatas.'),
          daftar('Kebutuhan', ['Primer: sandang, pangan, papan', 'Sekunder: pelengkap (televisi, sepeda)', 'Tersier: kemewahan']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'ekonomi' }] },
      ] },
    ],
  },
  {
    id: 'bahasa-inggris', nama: 'Bahasa Inggris', ikon: '🇬🇧', warna: '#6366f1', ket: 'Kosakata dua arah',
    bab: [{ id: 'kosakata', nama: 'Vocabulary', ikon: '💬', pelajaran: [
      { id: 'vocabulary', judul: 'Everyday Vocabulary', ikon: '💬', ringkasan: 'Indonesia ⇄ Inggris.', langkah: [teks('Latih kosakata dua arah: Indonesia ke Inggris, dan sebaliknya.')], latihan: [], bank: [{ jenis: 'kosakata', arah: 'id-en' }, { jenis: 'kosakata', arah: 'en-id' }] },
    ] }],
  },
]);

// ===================== SMA =====================
aktifkanJenjang('05-sma');
const faktaSMA = [
  F('besaran', 'Satuan SI untuk massa adalah…', 'kilogram', 'gram', 'newton', 'pon'),
  F('besaran', 'Satuan SI untuk waktu adalah…', 'sekon', 'menit', 'jam', 'hertz'),
  F('besaran', 'Contoh besaran vektor adalah…', 'Kecepatan', 'Massa', 'Suhu', 'Waktu'),
  F('besaran', 'Contoh besaran skalar adalah…', 'Suhu', 'Gaya', 'Percepatan', 'Perpindahan'),
  F('besaran', 'Besaran vektor memiliki…', 'Besar dan arah', 'Besar saja', 'Arah saja', 'Satuan saja'),
  F('besaran', 'Jumlah besaran pokok dalam SI adalah…', '7', '5', '10', '3'),
  F('besaran', 'Satuan SI untuk suhu adalah…', 'kelvin', 'celsius', 'fahrenheit', 'joule'),
  F('besaran', 'Satuan SI untuk kuat arus listrik adalah…', 'ampere', 'volt', 'ohm', 'watt'),
  F('energi', 'Energi kinetik dirumuskan…', '½ m v²', 'm g h', 'm a', 'F s'),
  F('energi', 'Energi potensial gravitasi dirumuskan…', 'm g h', '½ m v²', 'F : A', 'V × I'),
  F('energi', 'Satuan energi dalam SI adalah…', 'joule', 'watt', 'newton', 'pascal'),
  F('energi', 'Satuan daya adalah…', 'watt', 'joule', 'newton', 'ampere'),
  F('energi', 'Usaha dirumuskan…', 'W = F × s', 'W = m × a', 'W = V × I', 'W = m × g'),
  F('energi', 'Energi tidak dapat diciptakan atau dimusnahkan. Ini disebut hukum…', 'Kekekalan energi', 'Newton I', 'Ohm', 'Archimedes'),
  F('listrik', 'Daya listrik dirumuskan…', 'P = V × I', 'P = V : I', 'P = I : R', 'P = m × a'),
  F('listrik', 'Satuan hambatan listrik adalah…', 'ohm', 'volt', 'ampere', 'coulomb'),
  F('listrik', 'Pada rangkaian seri, kuat arus di setiap hambatan…', 'Sama besar', 'Berbeda-beda', 'Nol', 'Bertambah'),
  F('listrik', 'Pada rangkaian paralel, tegangan di setiap cabang…', 'Sama besar', 'Berbeda-beda', 'Nol', 'Dijumlahkan'),
  F('atom', 'Partikel bermuatan negatif dalam atom adalah…', 'Elektron', 'Proton', 'Neutron', 'Inti'),
  F('atom', 'Nomor atom menyatakan jumlah…', 'Proton', 'Neutron', 'Nukleon', 'Molekul'),
  F('atom', 'Partikel tidak bermuatan dalam inti atom adalah…', 'Neutron', 'Proton', 'Elektron', 'Positron'),
  F('atom', 'Unsur dalam satu golongan memiliki jumlah … yang sama.', 'Elektron valensi', 'Neutron', 'Nomor massa', 'Kulit atom'),
  F('atom', 'Golongan VIIIA disebut…', 'Gas mulia', 'Halogen', 'Alkali', 'Alkali tanah'),
  F('atom', 'Golongan IA (kecuali H) disebut logam…', 'Alkali', 'Alkali tanah', 'Transisi', 'Mulia'),
  F('atom', 'Ilmuwan yang menyusun tabel periodik modern berdasarkan sifat unsur adalah…', 'Mendeleev', 'Newton', 'Darwin', 'Einstein'),
  F('ikatan', 'Ikatan antara logam dan nonlogam umumnya ikatan…', 'Ion', 'Kovalen', 'Logam', 'Hidrogen'),
  F('ikatan', 'Ikatan dalam molekul H₂O adalah ikatan…', 'Kovalen', 'Ion', 'Logam', 'Van der Waals saja'),
  F('ikatan', 'Gas mulia memiliki elektron valensi…', '8 (kecuali He = 2)', '1', '4', '6'),
  F('ikatan', 'Aturan atom cenderung memiliki 8 elektron terluar disebut aturan…', 'Oktet', 'Duplet saja', 'Aufbau', 'Hund'),
  F('ikatan', 'NaCl (garam dapur) terbentuk melalui ikatan…', 'Ion', 'Kovalen', 'Logam', 'Hidrogen'),
  F('asam-basa', 'Larutan dengan pH 3 bersifat…', 'Asam', 'Basa', 'Netral', 'Garam'),
  F('asam-basa', 'Larutan dengan pH 11 bersifat…', 'Basa', 'Asam', 'Netral', 'Oksidator'),
  F('asam-basa', 'Air murni memiliki pH…', '7', '0', '14', '1'),
  F('asam-basa', 'Reaksi asam dengan basa menghasilkan garam dan air disebut…', 'Netralisasi', 'Oksidasi', 'Fermentasi', 'Elektrolisis'),
  F('asam-basa', 'Kertas lakmus biru berubah merah dalam larutan…', 'Asam', 'Basa', 'Netral', 'Garam'),
  F('asam-basa', 'Contoh bahan bersifat basa di rumah adalah…', 'Sabun', 'Cuka', 'Air jeruk', 'Minuman bersoda'),
  F('sel', 'Organel penghasil energi adalah…', 'Mitokondria', 'Ribosom', 'Lisosom', 'Vakuola'),
  F('sel', 'Organel tempat fotosintesis adalah…', 'Kloroplas', 'Mitokondria', 'Nukleus', 'Ribosom'),
  F('sel', 'Organel tempat sintesis protein adalah…', 'Ribosom', 'Lisosom', 'Badan Golgi', 'Vakuola'),
  F('sel', 'Bagian yang hanya dimiliki sel tumbuhan adalah…', 'Dinding sel', 'Membran sel', 'Nukleus', 'Sitoplasma'),
  F('sel', 'Pusat pengatur kegiatan sel adalah…', 'Nukleus', 'Ribosom', 'Sitoplasma', 'Membran'),
  F('genetika', 'Pembawa sifat keturunan adalah…', 'Gen (DNA)', 'Ribosom', 'Lisosom', 'Vakuola'),
  F('genetika', 'Pembelahan sel yang menghasilkan sel kelamin adalah…', 'Meiosis', 'Mitosis', 'Amitosis', 'Fertilisasi'),
  F('genetika', 'Jumlah kromosom sel tubuh manusia adalah…', '46', '23', '44', '48'),
  F('genetika', 'Bapak genetika adalah…', 'Gregor Mendel', 'Charles Darwin', 'Louis Pasteur', 'Robert Hooke'),
  F('genetika', 'Mitosis menghasilkan…', '2 sel anak identik', '4 sel kelamin', '1 sel', '8 sel'),
  F('ekologi', 'Hubungan yang saling menguntungkan disebut simbiosis…', 'Mutualisme', 'Parasitisme', 'Komensalisme', 'Kompetisi'),
  F('ekologi', 'Benalu pada pohon mangga adalah contoh simbiosis…', 'Parasitisme', 'Mutualisme', 'Komensalisme', 'Netralisme'),
  F('ekologi', 'Dalam rantai makanan, tumbuhan berperan sebagai…', 'Produsen', 'Konsumen I', 'Pengurai', 'Predator'),
  F('ekologi', 'Bakteri dan jamur dalam ekosistem berperan sebagai…', 'Pengurai', 'Produsen', 'Konsumen puncak', 'Herbivora'),
  F('ekologi', 'Anggrek yang menempel di pohon adalah contoh simbiosis…', 'Komensalisme', 'Parasitisme', 'Mutualisme', 'Predasi'),
  F('tubuh', 'Pembuluh darah yang membawa darah dari jantung adalah…', 'Arteri', 'Vena', 'Kapiler', 'Limfa'),
  F('tubuh', 'Tempat pertukaran O₂ dan CO₂ di paru-paru adalah…', 'Alveolus', 'Bronkus', 'Trakea', 'Laring'),
  F('tubuh', 'Vaksin bekerja dengan cara…', 'Melatih sistem imun', 'Membunuh semua bakteri', 'Menggantikan darah', 'Menurunkan suhu'),
  F('tubuh', 'Sel darah yang berperan dalam kekebalan tubuh adalah…', 'Sel darah putih', 'Sel darah merah', 'Keping darah', 'Plasma'),
  F('tubuh', 'Penyerapan sari makanan terutama terjadi di…', 'Usus halus', 'Lambung', 'Usus besar', 'Kerongkongan'),
];
jalur('05-sma/01-umum', { nama: 'SMA', keterangan: 'Kelas 10–12 · Matematika, Sains, Bahasa Inggris', ikon: '🎓' },
  { kosakata: [...KOSAKATA_DASAR, ...KOSAKATA_AKADEMIK], fakta: faktaSMA }, [
  {
    id: 'matematika', nama: 'Matematika', ikon: '📈', warna: '#8b5cf6', ket: 'Aljabar, statistika, kalkulus', lencana: { nama: 'Pakar Kalkulus', ikon: '📈' },
    bab: [
      { id: 'statistika', nama: 'Statistika', ikon: '📊', pelajaran: [
        { id: 'pemusatan-data', judul: 'Rata-rata, Median, Modus', ikon: '📊', ringkasan: 'Ukuran pemusatan dan penyebaran data.', langkah: [
          daftar('Definisi', ['Rata-rata (mean) = jumlah data : banyak data', 'Median = nilai tengah setelah data diurutkan', 'Modus = data yang paling sering muncul', 'Jangkauan = data terbesar − data terkecil']),
          contoh('Data: 3, 7, 7, 9, 4', 'Urut: 3, 4, 7, 7, 9\nMean = 30 : 5 = 6 · Median = 7 · Modus = 7 · Jangkauan = 6'),
        ], latihan: [], bank: [{ jenis: 'statistik' }] },
      ] },
      { id: 'kalkulus', nama: 'Turunan', ikon: '∂', pelajaran: [
        { id: 'turunan-dasar', judul: 'Turunan Fungsi Aljabar', ikon: '📉', ringkasan: 'Aturan pangkat.', langkah: [
          teks('Turunan mengukur laju perubahan fungsi. Untuk fungsi pangkat, gunakan aturan: turunan axⁿ = n·a·xⁿ⁻¹.'),
          contoh('f(x) = 3x⁴ + 2x − 7', "f'(x) = 12x³ + 2"),
          tips('Turunan dari bilangan konstan (tanpa x) selalu 0.'),
        ], latihan: [], bank: [{ jenis: 'turunan' }] },
      ] },
      { id: 'aljabar', nama: 'Aljabar', ikon: '🧮', pelajaran: [
        { id: 'campuran', judul: 'Campuran Aljabar', ikon: '🧮', ringkasan: 'Persamaan linear, bilangan bulat, kuadrat.', langkah: [teks('Pemanasan aljabar dasar sebelum materi lanjutan.')], latihan: [], bank: [{ jenis: 'plsv', maks: 20 }, { jenis: 'bilangan-bulat', maks: 50 }, { jenis: 'akar-kuadrat', maks: 30 }] },
      ] },
    ],
  },
  {
    id: 'fisika', nama: 'Fisika', ikon: '🧲', warna: '#0ea5e9', ket: 'Besaran, dinamika, energi, listrik', lencana: { nama: 'Fisikawan Muda', ikon: '🧲' },
    bab: [
      { id: 'besaran', nama: 'Besaran & Vektor', ikon: '📏', pelajaran: [
        { id: 'besaran-vektor', judul: 'Besaran Pokok, Turunan, dan Vektor', ikon: '📏', ringkasan: 'Dasar semua perhitungan fisika.', langkah: [
          teks('Besaran adalah sesuatu yang bisa diukur dan dinyatakan dengan angka serta satuan. Ada 7 besaran pokok SI, misalnya panjang (meter), massa (kilogram), dan waktu (sekon).', 'Apa itu besaran?'),
          daftar('Besaran skalar vs vektor', ['Skalar: hanya punya besar (massa, suhu, waktu, jarak)', 'Vektor: punya besar DAN arah (kecepatan, gaya, perpindahan)']),
          contoh('Jarak vs perpindahan', 'Berjalan 3 m ke timur lalu 3 m ke barat:\nJarak = 6 m (skalar)\nPerpindahan = 0 m (vektor)'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'besaran' }] },
      ] },
      { id: 'dinamika', nama: 'Dinamika Gerak', ikon: '🏃', pelajaran: [
        { id: 'hukum-newton', judul: 'Hukum Newton', ikon: '🍎', ringkasan: 'Gaya, massa, dan percepatan.', langkah: [
          daftar('Tiga Hukum Newton', ['I. Benda diam tetap diam / bergerak lurus beraturan jika tidak ada gaya total (kelembaman)', 'II. F = m × a', 'III. Setiap aksi menimbulkan reaksi yang sama besar dan berlawanan arah']),
          contoh('Hukum II', 'Mobil 1.000 kg dipercepat 2 m/s²\nF = 1.000 × 2 = 2.000 N'),
          tips('Satuan harus SI dulu: massa dalam kg, percepatan dalam m/s², gaya dalam newton (N).'),
        ], latihan: [], bank: [{ jenis: 'newton' }] },
        { id: 'energi', judul: 'Usaha dan Energi', ikon: '⚡', ringkasan: 'Energi kinetik, potensial, daya.', langkah: [
          daftar('Rumus penting', ['Energi kinetik: Ek = ½ m v²', 'Energi potensial: Ep = m g h', 'Usaha: W = F × s', 'Daya: P = W : t']),
          teks('Hukum kekekalan energi: energi tidak bisa diciptakan atau dimusnahkan, hanya berubah bentuk.'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'energi' }] },
      ] },
      { id: 'listrik', nama: 'Listrik Dinamis', ikon: '🔌', pelajaran: [
        { id: 'hukum-ohm', judul: 'Hukum Ohm & Daya Listrik', ikon: '🔋', ringkasan: 'V = I × R dan P = V × I.', langkah: [
          teks('Arus listrik (I) mengalir karena ada beda potensial/tegangan (V). Hambatan (R) menghambat arus.'),
          contoh('V = I × R', 'Tegangan 12 V, hambatan 4 Ω\nI = 12 : 4 = 3 A\nDaya P = V × I = 12 × 3 = 36 W'),
        ], latihan: [], bank: [{ jenis: 'ohm' }, { jenis: 'fakta', kelompok: 'listrik' }] },
      ] },
    ],
  },
  {
    id: 'kimia', nama: 'Kimia', ikon: '⚗️', warna: '#f59e0b', ket: 'Atom, sistem periodik, ikatan, asam-basa', lencana: { nama: 'Kimiawan Muda', ikon: '⚗️' },
    bab: [
      { id: 'atom', nama: 'Struktur Atom & Sistem Periodik', ikon: '⚛️', pelajaran: [
        { id: 'struktur-atom', judul: 'Struktur Atom', ikon: '⚛️', ringkasan: 'Proton, neutron, elektron.', langkah: [
          daftar('Partikel penyusun atom', ['Proton (+) di inti atom', 'Neutron (netral) di inti atom', 'Elektron (−) mengelilingi inti']),
          contoh('Nomor atom & nomor massa', 'Natrium: nomor atom 11, nomor massa 23\nProton = 11, elektron = 11, neutron = 23 − 11 = 12'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'atom' }] },
      ] },
      { id: 'ikatan', nama: 'Ikatan Kimia & Asam-Basa', ikon: '🔗', pelajaran: [
        { id: 'ikatan-kimia', judul: 'Ikatan Kimia', ikon: '🔗', ringkasan: 'Ion, kovalen, logam.', langkah: [
          daftar('Jenis ikatan', ['Ion: logam + nonlogam, serah-terima elektron (NaCl)', 'Kovalen: nonlogam + nonlogam, pemakaian bersama elektron (H₂O)', 'Logam: antaratom logam, lautan elektron (Fe)']),
          tips('Atom berikatan supaya stabil seperti gas mulia (aturan oktet: 8 elektron terluar).'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'ikatan' }] },
        { id: 'asam-basa', judul: 'Asam dan Basa', ikon: '🧪', ringkasan: 'pH dan contoh sehari-hari.', langkah: [
          daftar('Skala pH', ['pH < 7: asam (cuka, jeruk)', 'pH = 7: netral (air murni)', 'pH > 7: basa (sabun, pasta gigi)']),
          teks('Asam + basa → garam + air. Reaksi ini disebut netralisasi.'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'asam-basa' }] },
      ] },
    ],
  },
  {
    id: 'biologi', nama: 'Biologi', ikon: '🧬', warna: '#22c55e', ket: 'Sel, genetika, ekologi, sistem tubuh', lencana: { nama: 'Biolog Muda', ikon: '🧬' },
    bab: [
      { id: 'sel', nama: 'Sel & Genetika', ikon: '🔬', pelajaran: [
        { id: 'sel', judul: 'Sel dan Organelnya', ikon: '🔬', ringkasan: 'Unit terkecil kehidupan.', langkah: [
          daftar('Organel penting', ['Nukleus: pusat pengatur sel, berisi DNA', 'Mitokondria: penghasil energi', 'Ribosom: tempat sintesis protein', 'Kloroplas (tumbuhan): tempat fotosintesis']),
          teks('Sel hewan tidak punya dinding sel dan kloroplas; sel tumbuhan punya keduanya.'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'sel' }] },
        { id: 'genetika', judul: 'Genetika', ikon: '🧬', ringkasan: 'DNA, gen, pembelahan sel.', langkah: [
          teks('Gen adalah bagian DNA yang membawa sifat keturunan. Gen tersusun dalam kromosom.'),
          daftar('Pembelahan sel', ['Mitosis: menghasilkan 2 sel identik (pertumbuhan)', 'Meiosis: menghasilkan 4 sel kelamin dengan setengah kromosom']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'genetika' }] },
      ] },
      { id: 'ekologi', nama: 'Ekologi & Sistem Tubuh', ikon: '🌿', pelajaran: [
        { id: 'ekologi', judul: 'Ekosistem', ikon: '🌿', ringkasan: 'Rantai makanan & simbiosis.', langkah: [
          daftar('Komponen rantai makanan', ['Produsen: tumbuhan', 'Konsumen I: herbivora', 'Konsumen II/III: karnivora', 'Pengurai: bakteri dan jamur']),
          daftar('Simbiosis', ['Mutualisme: saling untung (lebah & bunga)', 'Komensalisme: satu untung, satu tidak terpengaruh (anggrek & pohon)', 'Parasitisme: satu untung, satu rugi (benalu)']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'ekologi' }] },
        { id: 'sistem-tubuh', judul: 'Sistem Tubuh Manusia', ikon: '🫀', ringkasan: 'Peredaran darah, pernapasan, imun.', langkah: [
          daftar('Sistem penting', ['Peredaran darah: jantung, arteri, vena', 'Pernapasan: paru-paru, alveolus', 'Imun: sel darah putih, antibodi', 'Pencernaan: mulut → lambung → usus']),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'tubuh' }] },
      ] },
    ],
  },
  {
    id: 'bahasa-inggris', nama: 'Bahasa Inggris', ikon: '🇬🇧', warna: '#6366f1', ket: 'Kosakata umum & akademik',
    bab: [{ id: 'kosakata', nama: 'Vocabulary', ikon: '💬', pelajaran: [
      { id: 'vocabulary', judul: 'General & Academic Vocabulary', ikon: '💬', ringkasan: '±200 kata.', langkah: [teks('Kosakata akademik akan sangat berguna saat membaca jurnal dan kuliah nanti.')], latihan: [], bank: [{ jenis: 'kosakata' }] },
    ] }],
  },
]);

// ===================== SMK =====================
aktifkanJenjang('06-smk');
const smkInfo = (id) => JSON.parse(fs.readFileSync(path.join(AKAR, '06-smk', id, '_info.json'), 'utf8'));
const tanpaStatus = ({ jenis, status, ...sisa }) => sisa;

jalur('06-smk/01-umum', tanpaStatus(smkInfo('01-umum')), { kosakata: KOSAKATA_KERJA }, [
  { id: 'matematika-terapan', nama: 'Matematika Terapan', ikon: '🧮', warna: '#10b981', ket: 'Persen, BEP, perbandingan',
    bab: [{ id: 'bisnis', nama: 'Matematika Bisnis', ikon: '💹', pelajaran: [
      { id: 'persen', judul: 'Persen & Diskon', ikon: '🏷️', ringkasan: 'Dipakai di semua jurusan.', langkah: [contoh('Kenaikan 10% dari Rp200.000', 'Naik = 10/100 × 200.000 = Rp20.000\nHarga baru = Rp220.000')], latihan: [], bank: [{ jenis: 'persen' }] },
      { id: 'bep', judul: 'Titik Impas (BEP)', ikon: '⚖️', ringkasan: 'Kapan usaha mulai untung?', langkah: [
        teks('BEP (Break Even Point) adalah jumlah penjualan saat usaha tidak untung dan tidak rugi.'),
        contoh('Rumus', 'BEP (unit) = Biaya tetap : (Harga jual − Biaya variabel per unit)'),
      ], latihan: [], bank: [{ jenis: 'bep' }] },
    ] }] },
  { id: 'bahasa-inggris-kerja', nama: 'Bahasa Inggris Kerja', ikon: '💼', warna: '#6366f1', ket: 'Kosakata dunia kerja',
    bab: [{ id: 'kerja', nama: 'Workplace English', ikon: '🗂️', pelajaran: [
      { id: 'workplace', judul: 'Workplace Vocabulary', ikon: '💼', ringkasan: 'Rapat, laporan, pelanggan, gaji…', langkah: [teks('Kosakata yang sering dipakai di tempat kerja dan saat melamar pekerjaan.')], latihan: [], bank: [{ jenis: 'kosakata' }] },
    ] }] },
]);

jalur('06-smk/02-tkj', tanpaStatus(smkInfo('02-tkj')), { fakta: [
  F('jaringan', 'Lapisan ke-3 model OSI adalah…', 'Network', 'Transport', 'Data Link', 'Session'),
  F('jaringan', 'Perangkat yang menghubungkan jaringan berbeda adalah…', 'Router', 'Hub', 'Repeater', 'Kabel UTP'),
  F('jaringan', 'Port bawaan HTTPS adalah…', '443', '80', '22', '21'),
  F('jaringan', 'Port bawaan HTTP adalah…', '80', '443', '25', '53'),
  F('jaringan', 'Port bawaan SSH adalah…', '22', '23', '21', '110'),
  F('jaringan', 'Layanan yang menerjemahkan nama domain ke alamat IP adalah…', 'DNS', 'DHCP', 'FTP', 'SMTP'),
  F('jaringan', 'Layanan pemberi alamat IP otomatis adalah…', 'DHCP', 'DNS', 'NAT', 'ARP'),
  F('jaringan', 'Panjang alamat IPv4 adalah…', '32 bit', '64 bit', '128 bit', '16 bit'),
  F('jaringan', 'Panjang alamat IPv6 adalah…', '128 bit', '32 bit', '64 bit', '256 bit'),
  F('jaringan', 'Urutan warna kabel T568B dimulai dari…', 'Putih oranye', 'Putih hijau', 'Biru', 'Cokelat'),
  F('jaringan', 'Kabel straight dipakai untuk menghubungkan…', 'PC ke switch', 'PC ke PC', 'Switch ke switch (lama)', 'Router ke router'),
  F('jaringan', 'Topologi dengan satu perangkat pusat disebut topologi…', 'Star', 'Bus', 'Ring', 'Mesh'),
  F('jaringan', 'Perintah untuk menguji koneksi ke host lain adalah…', 'ping', 'ls', 'mkdir', 'cat'),
  F('jaringan', 'Protokol pengiriman email adalah…', 'SMTP', 'POP3', 'HTTP', 'SNMP'),
  F('jaringan', 'Alamat 127.0.0.1 disebut…', 'Loopback', 'Broadcast', 'Gateway', 'Multicast'),
  F('jaringan', 'Rentang IP privat kelas C adalah…', '192.168.0.0/16', '10.0.0.0/8', '8.8.8.0/24', '200.0.0.0/8'),
] }, [
  { id: 'jaringan-dasar', nama: 'Jaringan Dasar', ikon: '🌐', warna: '#0ea5e9', ket: 'Subnetting, biner, OSI, port', lencana: { nama: 'Network Engineer Muda', ikon: '🌐' },
    bab: [
      { id: 'pengalamatan', nama: 'Pengalamatan IP', ikon: '🔢', pelajaran: [
        { id: 'biner', judul: 'Bilangan Biner', ikon: '0️⃣', ringkasan: 'Dasar dari alamat IP.', langkah: [
          teks('Komputer menyimpan data dalam biner (0 dan 1). Setiap oktet IPv4 berisi 8 bit, nilainya 0–255.'),
          contoh('Nilai tiap posisi bit', '128 64 32 16 8 4 2 1\n11000000 = 128 + 64 = 192'),
        ], latihan: [], bank: [{ jenis: 'biner' }] },
        { id: 'subnetting', judul: 'Subnetting', ikon: '🧩', ringkasan: 'Prefix, subnet mask, host, network.', langkah: [
          daftar('Rumus cepat', ['Ukuran blok = 2^(32 − prefix)', 'Host terpakai = ukuran blok − 2', 'Mask oktet terakhir = 256 − ukuran blok']),
          contoh('/26', 'Blok = 2^6 = 64 · Host = 62 · Mask = 255.255.255.192'),
        ], latihan: [], bank: [{ jenis: 'subnet' }] },
      ] },
      { id: 'konsep', nama: 'Konsep Jaringan', ikon: '🖧', pelajaran: [
        { id: 'osi-port', judul: 'OSI, Perangkat, dan Port', ikon: '🖧', ringkasan: 'Hafalan penting TKJ.', langkah: [daftar('Port penting', ['HTTP 80', 'HTTPS 443', 'SSH 22', 'DNS 53'])], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'jaringan' }] },
      ] },
    ] },
]);

jalur('06-smk/03-rpl', tanpaStatus(smkInfo('03-rpl')), { fakta: [
  F('pemrograman', 'Tipe data untuk nilai benar/salah adalah…', 'Boolean', 'Integer', 'String', 'Float'),
  F('pemrograman', 'Tipe data untuk teks adalah…', 'String', 'Boolean', 'Integer', 'Char array saja'),
  F('pemrograman', 'Struktur perulangan ditandai kata kunci…', 'for / while', 'if / else', 'switch', 'return'),
  F('pemrograman', 'Struktur percabangan ditandai kata kunci…', 'if / else', 'for', 'while', 'import'),
  F('pemrograman', 'Hasil dari 7 % 3 (modulus) adalah…', '1', '2', '0', '3'),
  F('pemrograman', 'Indeks elemen pertama array di kebanyakan bahasa adalah…', '0', '1', '−1', 'Tergantung panjangnya'),
  F('pemrograman', 'Bahasa untuk menyusun struktur halaman web adalah…', 'HTML', 'CSS', 'SQL', 'Python'),
  F('pemrograman', 'Bahasa untuk mengatur tampilan halaman web adalah…', 'CSS', 'HTML', 'SQL', 'Bash'),
  F('pemrograman', 'Perintah SQL untuk mengambil data adalah…', 'SELECT', 'INSERT', 'DELETE', 'DROP'),
  F('pemrograman', 'Perintah SQL untuk menambah data adalah…', 'INSERT', 'SELECT', 'UPDATE', 'ALTER'),
  F('pemrograman', 'Kunci unik setiap baris tabel disebut…', 'Primary key', 'Foreign key', 'Index biasa', 'View'),
  F('pemrograman', 'Git dipakai untuk…', 'Mengelola versi kode', 'Menggambar desain', 'Mengedit video', 'Membuat basis data'),
  F('pemrograman', 'Perintah Git untuk menyimpan perubahan ke riwayat adalah…', 'git commit', 'git clone', 'git status', 'git init'),
  F('pemrograman', 'Konsep OOP yang menyembunyikan detail data disebut…', 'Enkapsulasi', 'Pewarisan', 'Polimorfisme', 'Rekursi'),
  F('pemrograman', 'Fungsi yang memanggil dirinya sendiri disebut…', 'Rekursif', 'Iteratif', 'Anonim', 'Konstruktor'),
  F('pemrograman', 'Kesalahan logika program disebut…', 'Bug', 'Fitur', 'Patch', 'Commit'),
] }, [
  { id: 'logika-pemrograman', nama: 'Logika Pemrograman', ikon: '💻', warna: '#6366f1', ket: 'Biner, tipe data, SQL, Git', lencana: { nama: 'Programmer Muda', ikon: '💻' },
    bab: [
      { id: 'dasar', nama: 'Dasar Pemrograman', ikon: '🧠', pelajaran: [
        { id: 'konsep', judul: 'Tipe Data, Percabangan, Perulangan', ikon: '🔁', ringkasan: 'Pondasi semua bahasa.', langkah: [
          daftar('Tipe data dasar', ['Integer: bilangan bulat (10)', 'Float: bilangan desimal (3.14)', 'String: teks ("halo")', 'Boolean: true / false']),
          contoh('Perulangan', 'for (let i = 1; i <= 3; i++) {\n  console.log(i)\n}\n// mencetak 1, 2, 3'),
        ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'pemrograman' }] },
        { id: 'biner', judul: 'Sistem Bilangan', ikon: '0️⃣', ringkasan: 'Desimal ⇄ biner.', langkah: [contoh('13 ke biner', '13 = 8 + 4 + 1 → 1101')], latihan: [], bank: [{ jenis: 'biner' }] },
      ] },
    ] },
]);

jalur('06-smk/04-akuntansi', tanpaStatus(smkInfo('04-akuntansi')), { fakta: [
  F('akuntansi', 'Akun kas bertambah dicatat di sisi…', 'Debit', 'Kredit', 'Modal', 'Tidak dicatat'),
  F('akuntansi', 'Utang bertambah dicatat di sisi…', 'Kredit', 'Debit', 'Aset', 'Beban'),
  F('akuntansi', 'Pendapatan bertambah dicatat di sisi…', 'Kredit', 'Debit', 'Kas', 'Beban'),
  F('akuntansi', 'Beban bertambah dicatat di sisi…', 'Debit', 'Kredit', 'Modal', 'Utang'),
  F('akuntansi', 'Contoh aset lancar adalah…', 'Kas', 'Gedung', 'Tanah', 'Mesin'),
  F('akuntansi', 'Contoh aset tetap adalah…', 'Kendaraan', 'Piutang', 'Kas', 'Perlengkapan'),
  F('akuntansi', 'Laporan yang menunjukkan laba/rugi adalah…', 'Laporan laba rugi', 'Neraca', 'Jurnal umum', 'Buku besar'),
  F('akuntansi', 'Laporan posisi keuangan disebut juga…', 'Neraca', 'Laporan laba rugi', 'Arus kas', 'Jurnal'),
  F('akuntansi', 'Pengambilan uang oleh pemilik untuk pribadi disebut…', 'Prive', 'Beban', 'Utang', 'Pendapatan'),
  F('akuntansi', 'Langkah pertama siklus akuntansi adalah…', 'Bukti transaksi', 'Neraca saldo', 'Laporan keuangan', 'Jurnal penutup'),
  F('akuntansi', 'Penurunan nilai aset tetap disebut…', 'Penyusutan', 'Amortisasi pajak', 'Diskon', 'Retur'),
  F('akuntansi', 'Faktur adalah bukti transaksi untuk…', 'Pembelian/penjualan kredit', 'Setoran bank', 'Pengambilan prive', 'Gaji karyawan'),
] }, [
  { id: 'akuntansi-dasar', nama: 'Akuntansi Dasar', ikon: '🧾', warna: '#f59e0b', ket: 'Persamaan dasar, debit-kredit, BEP', lencana: { nama: 'Akuntan Muda', ikon: '🧾' },
    bab: [{ id: 'dasar', nama: 'Dasar Akuntansi', ikon: '📒', pelajaran: [
      { id: 'persamaan-dasar', judul: 'Persamaan Dasar Akuntansi', ikon: '⚖️', ringkasan: 'Aset = Kewajiban + Modal.', langkah: [
        teks('Semua harta (aset) perusahaan berasal dari utang (kewajiban) atau dari pemilik (modal).'),
        contoh('Contoh', 'Aset Rp50.000.000, Kewajiban Rp20.000.000\nModal = 50 − 20 = Rp30.000.000'),
      ], latihan: [], bank: [{ jenis: 'akuntansi' }] },
      { id: 'debit-kredit', judul: 'Debit dan Kredit', ikon: '📒', ringkasan: 'Aturan pencatatan jurnal.', langkah: [
        daftar('Bertambah dicatat di…', ['Aset & Beban → Debit', 'Kewajiban, Modal & Pendapatan → Kredit']),
      ], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'akuntansi' }] },
      { id: 'bep', judul: 'Titik Impas', ikon: '📈', ringkasan: 'Analisis biaya-volume-laba.', langkah: [contoh('Rumus', 'BEP = Biaya tetap : (Harga − Biaya variabel)')], latihan: [], bank: [{ jenis: 'bep' }, { jenis: 'persen' }] },
    ] }] },
]);

jalur('06-smk/05-otomotif', tanpaStatus(smkInfo('05-otomotif')), { fakta: [
  F('otomotif', 'Urutan langkah mesin 4 tak adalah…', 'Hisap – kompresi – usaha – buang', 'Kompresi – hisap – buang – usaha', 'Usaha – buang – hisap – kompresi', 'Hisap – buang – kompresi – usaha'),
  F('otomotif', 'Komponen yang memercikkan api di mesin bensin adalah…', 'Busi', 'Karburator', 'Piston', 'Radiator'),
  F('otomotif', 'Fungsi radiator adalah…', 'Mendinginkan mesin', 'Mengisi aki', 'Menyalakan busi', 'Mengatur rem'),
  F('otomotif', 'Fungsi oli mesin adalah…', 'Melumasi dan mengurangi gesekan', 'Menambah bahan bakar', 'Mengisi angin ban', 'Menyalakan lampu'),
  F('otomotif', 'Alat untuk mengukur celah busi adalah…', 'Feeler gauge', 'Multimeter', 'Kunci roda', 'Obeng'),
  F('otomotif', 'Alat untuk mengukur tegangan aki adalah…', 'Multimeter (voltmeter)', 'Jangka sorong', 'Kunci momen', 'Kompresor'),
  F('otomotif', 'Tegangan aki mobil pada umumnya…', '12 V', '220 V', '5 V', '48 V'),
  F('otomotif', 'Mesin diesel menyalakan bahan bakar dengan…', 'Kompresi tinggi', 'Busi', 'Magnet', 'Aki langsung'),
  F('otomotif', 'Sistem ABS pada rem berfungsi untuk…', 'Mencegah roda terkunci', 'Menambah kecepatan', 'Mendinginkan mesin', 'Menghemat oli'),
  F('otomotif', 'APD yang wajib saat menggerinda adalah…', 'Kacamata pelindung', 'Sandal', 'Jam tangan', 'Kalung'),
] }, [
  { id: 'teknik-dasar', nama: 'Teknik Dasar Otomotif', ikon: '🔧', warna: '#ef4444', ket: 'Mesin, kelistrikan, keselamatan', lencana: { nama: 'Mekanik Muda', ikon: '🔧' },
    bab: [{ id: 'dasar', nama: 'Mesin & Listrik', ikon: '⚙️', pelajaran: [
      { id: 'mesin', judul: 'Cara Kerja Mesin', ikon: '⚙️', ringkasan: 'Mesin 4 tak, busi, oli, radiator.', langkah: [daftar('Mesin 4 tak', ['Hisap: campuran udara + bahan bakar masuk', 'Kompresi: dipadatkan piston', 'Usaha: dibakar → piston terdorong', 'Buang: gas sisa keluar'])], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'otomotif' }] },
      { id: 'kelistrikan', judul: 'Hukum Ohm di Kelistrikan Kendaraan', ikon: '🔋', ringkasan: 'V = I × R.', langkah: [contoh('Lampu 12 V, hambatan 6 Ω', 'I = V : R = 12 : 6 = 2 A')], latihan: [], bank: [{ jenis: 'ohm' }] },
    ] }] },
]);

jalur('06-smk/06-tata-boga', tanpaStatus(smkInfo('06-tata-boga')), { fakta: [
  F('boga', 'Teknik memasak dengan minyak banyak hingga bahan terendam disebut…', 'Deep frying', 'Sautéing', 'Steaming', 'Baking'),
  F('boga', 'Teknik memasak dengan uap air disebut…', 'Mengukus', 'Menggoreng', 'Memanggang', 'Merebus'),
  F('boga', 'Suhu zona bahaya pertumbuhan bakteri pada makanan adalah…', '5–60 °C', '0–4 °C', '70–100 °C', 'di bawah −18 °C'),
  F('boga', 'Prinsip FIFO di dapur artinya…', 'Bahan yang masuk dulu dipakai dulu', 'Bahan terbaru dipakai dulu', 'Semua bahan dibuang tiap hari', 'Bahan dibekukan semua'),
  F('boga', 'Talenan warna merah biasanya untuk…', 'Daging mentah', 'Sayuran', 'Roti', 'Buah'),
  F('boga', 'Bahan pengembang pada roti adalah…', 'Ragi', 'Garam', 'Gula halus', 'Maizena'),
  F('boga', 'Mise en place artinya…', 'Menyiapkan semua bahan & alat sebelum memasak', 'Menghias piring', 'Mencuci piring', 'Mencicipi makanan'),
  F('boga', 'Makanan pembuka disebut…', 'Appetizer', 'Dessert', 'Main course', 'Beverage'),
  F('boga', 'Makanan penutup disebut…', 'Dessert', 'Appetizer', 'Soup', 'Entrée'),
  F('boga', 'Cuci tangan yang benar dilakukan minimal selama…', '20 detik', '2 detik', '5 menit', '1 detik'),
] }, [
  { id: 'dasar-boga', nama: 'Dasar Tata Boga', ikon: '🍳', warna: '#f97316', ket: 'Teknik memasak, higiene, resep', lencana: { nama: 'Koki Muda', ikon: '👩‍🍳' },
    bab: [{ id: 'dapur', nama: 'Dapur Profesional', ikon: '🔪', pelajaran: [
      { id: 'teknik-higiene', judul: 'Teknik Memasak & Higiene', ikon: '🧼', ringkasan: 'Keamanan pangan dan teknik dasar.', langkah: [tips('Ingat zona bahaya 5–60 °C: jangan biarkan makanan matang di suhu ruang lebih dari 2 jam.')], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'boga' }] },
      { id: 'skala-resep', judul: 'Mengubah Porsi Resep', ikon: '⚖️', ringkasan: 'Perbandingan senilai di dapur.', langkah: [contoh('4 porsi → 10 porsi', 'Faktor = 10 : 4 = 2,5\n200 g tepung × 2,5 = 500 g')], latihan: [], bank: [{ jenis: 'resep-skala' }, { jenis: 'persen' }] },
    ] }] },
]);

// ===================== KULIAH =====================
aktifkanJenjang('07-kuliah');
jalur('07-kuliah/01-dasar-umum', tanpaStatus(JSON.parse(fs.readFileSync(path.join(AKAR, '07-kuliah/01-dasar-umum/_info.json'), 'utf8'))), {
  kosakata: KOSAKATA_AKADEMIK,
  fakta: [
    F('metode', 'Penelitian yang datanya berupa angka disebut penelitian…', 'Kuantitatif', 'Kualitatif', 'Naratif', 'Etnografi'),
    F('metode', 'Penelitian yang menggali makna lewat wawancara mendalam disebut…', 'Kualitatif', 'Kuantitatif', 'Eksperimen', 'Survei'),
    F('metode', 'Dugaan sementara yang akan diuji disebut…', 'Hipotesis', 'Kesimpulan', 'Variabel', 'Populasi'),
    F('metode', 'Variabel yang memengaruhi disebut variabel…', 'Independen (bebas)', 'Dependen (terikat)', 'Kontrol', 'Moderator'),
    F('metode', 'Mengambil karya orang lain tanpa menyebut sumber disebut…', 'Plagiarisme', 'Parafrase', 'Sitasi', 'Abstraksi'),
    F('metode', 'Bagian sebagian anggota populasi yang diteliti disebut…', 'Sampel', 'Populasi', 'Instrumen', 'Variabel'),
    F('metode', 'Nilai p < 0,05 umumnya dianggap…', 'Signifikan secara statistik', 'Tidak bermakna', 'Pasti benar 100%', 'Data rusak'),
    F('metode', 'Korelasi tidak sama dengan…', 'Kausalitas (sebab-akibat)', 'Hubungan', 'Data', 'Statistik'),
    F('metode', 'Gaya sitasi yang umum di psikologi dan pendidikan adalah…', 'APA', 'MLA', 'IEEE', 'Chicago saja'),
    F('metode', 'Alat ukur penelitian seperti kuesioner disebut…', 'Instrumen', 'Populasi', 'Hipotesis', 'Teori'),
  ],
}, [
  { id: 'kalkulus', nama: 'Kalkulus', ikon: '∫', warna: '#0ea5e9', ket: 'Turunan fungsi', lencana: { nama: 'Kalkulus I', ikon: '∫' },
    bab: [{ id: 'turunan', nama: 'Turunan', ikon: '📉', pelajaran: [
      { id: 'aturan-pangkat', judul: 'Aturan Pangkat', ikon: '📉', ringkasan: 'd/dx (axⁿ) = n·a·xⁿ⁻¹.', langkah: [
        teks('Turunan f\'(x) adalah limit perubahan f(x) ketika perubahan x mendekati nol. Untuk polinomial, cukup pakai aturan pangkat.'),
        contoh('f(x) = 5x³ − 4x + 9', "f'(x) = 15x² − 4"),
      ], latihan: [], bank: [{ jenis: 'turunan' }] },
    ] }] },
  { id: 'statistika', nama: 'Statistika', ikon: '📊', warna: '#22c55e', ket: 'Statistika deskriptif & metode',
    bab: [{ id: 'deskriptif', nama: 'Statistika Deskriptif', ikon: '📊', pelajaran: [
      { id: 'pemusatan', judul: 'Ukuran Pemusatan & Penyebaran', ikon: '📊', ringkasan: 'Mean, median, modus, jangkauan.', langkah: [tips('Median lebih tahan terhadap pencilan (outlier) dibanding rata-rata.')], latihan: [], bank: [{ jenis: 'statistik' }] },
      { id: 'metode-penelitian', judul: 'Metode Penelitian', ikon: '🔎', ringkasan: 'Kuantitatif, kualitatif, sampel, hipotesis.', langkah: [daftar('Alur penelitian', ['Rumusan masalah', 'Tinjauan pustaka', 'Hipotesis', 'Pengumpulan data', 'Analisis', 'Kesimpulan'])], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'metode' }] },
    ] }] },
  { id: 'bahasa-inggris-akademik', nama: 'Bahasa Inggris Akademik', ikon: '🎓', warna: '#6366f1', ket: 'Kosakata jurnal & skripsi',
    bab: [{ id: 'academic', nama: 'Academic Vocabulary', ikon: '📑', pelajaran: [
      { id: 'academic', judul: 'Academic Vocabulary', ikon: '📑', ringkasan: 'Research, hypothesis, however…', langkah: [teks('Kosakata yang sering muncul di jurnal ilmiah dan skripsi.')], latihan: [], bank: [{ jenis: 'kosakata' }] },
    ] }] },
]);

// ===================== DEWASA =====================
aktifkanJenjang('08-dewasa');
jalur('08-dewasa/01-keterampilan-hidup', tanpaStatus(JSON.parse(fs.readFileSync(path.join(AKAR, '08-dewasa/01-keterampilan-hidup/_info.json'), 'utf8'))), {
  kosakata: [...KOSAKATA_KERJA, ...KOSAKATA_DASAR.slice(40, 120)],
  fakta: [
    F('digital', 'Kode OTP sebaiknya…', 'Tidak dibagikan ke siapa pun', 'Dikirim ke petugas bank', 'Diunggah ke media sosial', 'Ditulis di status WhatsApp'),
    F('digital', 'Ciri pesan penipuan (phishing) adalah…', 'Mendesak dan meminta data pribadi', 'Dari kontak keluarga yang jelas', 'Tanpa tautan apa pun', 'Berisi ucapan selamat pagi'),
    F('digital', 'Kata sandi yang kuat adalah…', 'Panjang, campuran huruf, angka, dan simbol', 'Tanggal lahir', '123456', 'Nama sendiri'),
    F('digital', 'Verifikasi dua langkah (2FA) berguna untuk…', 'Menambah keamanan akun', 'Mempercepat internet', 'Menghemat baterai', 'Menghapus iklan'),
    F('digital', 'Sebelum menyebarkan berita, sebaiknya…', 'Cek kebenarannya di sumber terpercaya', 'Langsung bagikan agar cepat', 'Tambahkan judul heboh', 'Kirim ke semua grup'),
    F('digital', 'Wi-Fi publik sebaiknya tidak dipakai untuk…', 'Transaksi perbankan', 'Membaca berita', 'Melihat peta', 'Memutar musik'),
    F('digital', 'Tautan aman di browser biasanya diawali…', 'https://', 'http://', 'ftp://', 'file://'),
    F('uang', 'Dana darurat idealnya sebesar…', '3–6 kali pengeluaran bulanan', '1 hari pengeluaran', 'Seluruh gaji setahun dihabiskan', 'Tidak perlu'),
    F('uang', 'Pinjaman online yang aman adalah yang…', 'Terdaftar dan diawasi OJK', 'Tanpa alamat kantor', 'Meminta akses semua kontak', 'Bunga tidak dijelaskan'),
    F('uang', 'Investasi yang menjanjikan untung pasti dan sangat tinggi biasanya…', 'Patut dicurigai sebagai penipuan', 'Pasti aman', 'Dijamin pemerintah', 'Bebas risiko'),
    F('uang', 'Lembaga yang menjamin simpanan di bank adalah…', 'LPS', 'BPJS', 'KPK', 'BPS'),
    F('uang', 'Kebutuhan berbeda dengan keinginan karena kebutuhan…', 'Harus dipenuhi untuk hidup', 'Selalu mahal', 'Hanya untuk hiburan', 'Bisa ditunda selamanya'),
    F('kerja', 'Bagian CV yang paling penting untuk pemberi kerja adalah…', 'Pengalaman & keterampilan yang relevan', 'Hobi', 'Warna favorit', 'Golongan darah'),
    F('kerja', 'Saat wawancara kerja sebaiknya datang…', '10–15 menit lebih awal', 'Tepat saat mulai', '30 menit terlambat', 'Kapan saja'),
    F('kerja', 'Metode STAR untuk menjawab wawancara adalah…', 'Situation, Task, Action, Result', 'Start, Talk, Ask, Repeat', 'Smile, Thank, Agree, Run', 'Sales, Target, Award, Rank'),
    F('kerja', 'Surel lamaran kerja sebaiknya memakai alamat email yang…', 'Profesional (nama jelas)', 'Lucu dan unik', 'Milik teman', 'Berisi tahun lahir saja'),
  ],
}, [
  { id: 'literasi-keuangan', nama: 'Literasi Keuangan', ikon: '💰', warna: '#16a34a', ket: 'Anggaran, bunga, cicilan, diskon', lencana: { nama: 'Bijak Finansial', ikon: '💰' },
    bab: [{ id: 'mengatur-uang', nama: 'Mengatur Uang', ikon: '👛', pelajaran: [
      { id: 'anggaran', judul: 'Anggaran 50/30/20 & Menabung', ikon: '📒', ringkasan: 'Cara sederhana membagi penghasilan.', langkah: [
        daftar('Aturan 50/30/20', ['50% kebutuhan pokok (makan, sewa, transport)', '30% keinginan (hiburan, nongkrong)', '20% tabungan & dana darurat']),
        tips('Sisihkan tabungan di awal bulan begitu gajian, bukan dari sisa di akhir bulan.'),
      ], latihan: [], bank: [{ jenis: 'anggaran' }] },
      { id: 'belanja-cerdas', judul: 'Belanja Cerdas', ikon: '🛒', ringkasan: 'Diskon, kenaikan harga, cicilan.', langkah: [contoh('Diskon 30% + harga Rp400.000', 'Potongan Rp120.000 → bayar Rp280.000')], latihan: [], bank: [{ jenis: 'persen' }, { jenis: 'anggaran' }] },
      { id: 'aman-finansial', judul: 'Aman dari Jebakan Keuangan', ikon: '🛡️', ringkasan: 'Pinjol, investasi bodong, dana darurat.', langkah: [teks('Cek legalitas pinjaman dan investasi di situs resmi OJK sebelum mendaftar.')], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'uang' }] },
    ] }] },
  { id: 'literasi-digital', nama: 'Literasi Digital', ikon: '📱', warna: '#0ea5e9', ket: 'Aman di internet, anti hoaks',
    bab: [{ id: 'aman', nama: 'Aman di Internet', ikon: '🔐', pelajaran: [
      { id: 'keamanan', judul: 'Keamanan Akun & Anti Penipuan', ikon: '🔐', ringkasan: 'OTP, phishing, kata sandi, hoaks.', langkah: [daftar('Jangan pernah…', ['Membagikan kode OTP', 'Mengklik tautan dari nomor tak dikenal', 'Memakai kata sandi yang sama di semua akun'])], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'digital' }] },
    ] }] },
  { id: 'dunia-kerja', nama: 'Siap Kerja', ikon: '💼', warna: '#d946ef', ket: 'CV, wawancara, bahasa Inggris kerja',
    bab: [{ id: 'kerja', nama: 'Melamar Kerja', ikon: '📄', pelajaran: [
      { id: 'melamar', judul: 'CV & Wawancara', ikon: '📄', ringkasan: 'Tips melamar kerja.', langkah: [tips('Sesuaikan CV dengan lowongan: tonjolkan pengalaman yang paling relevan.')], latihan: [], bank: [{ jenis: 'fakta', kelompok: 'kerja' }] },
      { id: 'english-kerja', judul: 'Bahasa Inggris untuk Kerja', ikon: '🗣️', ringkasan: 'Kosakata kantor dan sehari-hari.', langkah: [teks('Kosakata praktis untuk kantor, toko, dan pabrik.')], latihan: [], bank: [{ jenis: 'kosakata' }] },
    ] }] },
]);

// Tambahkan bahan soal acak (data/acak-umum.mjs) agar setiap pelajaran punya ≥ 200 variasi soal.
for (const [rel, resep] of Object.entries(ACAK_UMUM)) {
  const f = path.join(AKAR, `${rel}.json`);
  if (!fs.existsSync(f)) throw new Error(`acak-umum: pelajaran tidak ditemukan: ${rel}`);
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  d.bank = [...(d.bank ?? []), ...resep];
  d.jumlahSoal = Math.max(d.jumlahSoal ?? 8, 10);
  fs.writeFileSync(f, JSON.stringify(d, null, 2) + '\n');
}

console.log('Konten semua jenjang selesai dibangun.');
