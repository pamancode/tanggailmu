// SD KELAS 1 (Fase A Kurikulum Merdeka) — Semester 1 & 2.
// Ditulis sendiri mengikuti Capaian Pembelajaran; bahasa dibuat sederhana untuk anak 6–7 tahun.
import fs from 'node:fs';
import path from 'node:path';

const DATA = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'data');
const bankSD = JSON.parse(fs.readFileSync(path.join(DATA, 'bank-sd-dasar.json'), 'utf8'));
const permainanSD = JSON.parse(fs.readFileSync(path.join(DATA, 'permainan-sd.json'), 'utf8')).permainan;

// ---- Pembantu penulisan langkah ----
const t = (isi, judul) => (judul ? { jenis: 'teks', judul, isi } : { jenis: 'teks', isi });
const c = (judul, isi) => ({ jenis: 'contoh', judul, isi });
const d = (judul, butir) => ({ jenis: 'daftar', judul, butir });
const tp = (isi) => ({ jenis: 'tips', isi });
const kh = (huruf, gambar, kata) => ({ jenis: 'kartu-huruf', huruf, gambar, kata });
const sk = (judul, suku) => ({ jenis: 'suku-kata', judul, suku });
const kt = (kata, suku, gambar) => ({ jenis: 'kata', kata, suku, gambar });
const kl = (kalimat, gambar) => ({ jenis: 'kalimat', kalimat, ...(gambar ? { gambar } : {}) });
const ka = (angka, benda) => ({ jenis: 'kartu-angka', angka, benda });
const hb = (benda, kiri, operasi, kanan) => ({ jenis: 'hitung-benda', benda, kiri, operasi, kanan });
const dp = (suara, pilihan, jawaban) => ({ jenis: 'dengar-pilih', suara, pilihan, jawaban });

// ===================================================================== BAHASA INDONESIA
const bahasaIndonesia = {
  id: 'bahasa-indonesia', nama: 'Bahasa Indonesia', ikon: '📖', warna: '#ef4444', ket: 'Huruf, suku kata, kata, kalimat, dan cerita',
  bab: [
    // ---------------- SEMESTER 1
    { s: 1, id: 'aku-dan-teman', nama: 'Bab 1 · Aku dan Teman Baru', ikon: '👋', pelajaran: [
      { id: 'memperkenalkan-diri', judul: 'Memperkenalkan Diri', ikon: '🙋', ringkasan: 'Menyebutkan nama, umur, dan hal yang disukai dengan kalimat sopan.',
        bisa: ['Memperkenalkan diri dengan kalimat lengkap', 'Menyapa teman dengan sopan'],
        langkah: [
          t('Di sekolah, kita bertemu teman baru. Ayo berkenalan! Saat berkenalan, sebutkan nama, umur, dan kesukaanmu.', 'Ayo berkenalan'),
          kl('Halo, namaku Dina.', '👧'), kl('Umurku tujuh tahun.', '🎂'), kl('Aku suka menggambar.', '🎨'),
          d('Kata sapaan yang sopan', ['Selamat pagi', 'Halo', 'Terima kasih', 'Maaf', 'Tolong']),
          tp('Saat berkenalan, tatap mata temanmu dan tersenyum ya. 😊'),
        ],
        soal: [['Kalimat untuk memperkenalkan nama adalah…', 'Namaku Budi.', 'Aku lapar.', 'Ini buku.', 'Ayo main.'],
          ['Saat bertemu guru di pagi hari, kita mengucapkan…', 'Selamat pagi, Bu Guru.', 'Selamat tidur.', 'Sampai jumpa.', 'Selamat makan.'],
          ['Jika dibantu teman, kita mengucapkan…', 'Terima kasih', 'Maaf', 'Permisi', 'Halo']] },
      { id: 'anggota-tubuh', judul: 'Mengenal Anggota Tubuh', ikon: '🧍', ringkasan: 'Nama anggota tubuh dan kegunaannya.',
        bisa: ['Menyebutkan nama anggota tubuh', 'Menjelaskan kegunaan mata, telinga, hidung, tangan, dan kaki'],
        langkah: [
          t('Tubuh kita punya banyak bagian. Setiap bagian punya tugas.', 'Tubuhku'),
          kt('mata', ['ma', 'ta'], '👀'), kt('telinga', ['te', 'li', 'nga'], '👂'), kt('hidung', ['hi', 'dung'], '👃'), kt('tangan', ['ta', 'ngan'], '✋'), kt('kaki', ['ka', 'ki'], '🦶'),
          d('Kegunaannya', ['Mata untuk melihat', 'Telinga untuk mendengar', 'Hidung untuk mencium bau', 'Tangan untuk memegang', 'Kaki untuk berjalan']),
          tp('Rawat tubuhmu: mandi dua kali sehari dan cuci tangan sebelum makan.'),
        ],
        soal: [['Kita melihat dengan…', 'mata', 'telinga', 'kaki', 'hidung'], ['Kita mendengar dengan…', 'telinga', 'mata', 'tangan', 'mulut'], ['Kita mencium bau bunga dengan…', 'hidung', 'kaki', 'telinga', 'rambut']],
        resep: [{ jenis: 'baca-gambar', suku: 2 }] },
    ] },
    { s: 1, id: 'huruf-vokal-konsonan', nama: 'Bab 2 · Huruf Vokal dan Konsonan', ikon: '🔤', pelajaran: [
      { id: 'huruf-vokal', judul: 'Huruf Vokal A I U E O', ikon: '🅰️', ringkasan: 'Ada lima huruf vokal: a, i, u, e, o.',
        bisa: ['Menyebutkan lima huruf vokal', 'Menemukan huruf vokal di awal kata'],
        langkah: [t('Ada lima huruf istimewa yang disebut huruf vokal: A, I, U, E, O.', 'Huruf vokal'),
          kh('A', '🐔', 'Ayam'), kh('I', '🐟', 'Ikan'), kh('U', '🐍', 'Ular'), kh('E', '🦅', 'Elang'), kh('O', '🌊', 'Ombak'),
          tp('Nyanyikan: a-i-u-e-o, a-i-u-e-o! Lima huruf vokal.')],
        soal: [dp('Mana huruf I?', ['A', 'I', 'U'], 1), dp('Mana huruf O?', ['E', 'O', 'A'], 1), ['Huruf vokal ada…', '5', '3', '10', '26']],
        resep: [{ jenis: 'dengar-huruf', huruf: 'AIUEO' }, { jenis: 'huruf-awal', huruf: 'AIUEO' }] },
      { id: 'konsonan-b-h', judul: 'Huruf B sampai H', ikon: '🅱️', ringkasan: 'Huruf b, c, d, f, g, h dan bunyinya.',
        bisa: ['Mengenal bentuk dan bunyi huruf b, c, d, f, g, h'],
        langkah: [t('Selain vokal, ada huruf konsonan. Ayo kenali satu per satu!'), kh('B', '⚽', 'Bola'), kh('C', '🌶️', 'Cabai'), kh('D', '🎲', 'Dadu'), kh('F', '📷', 'Foto'), kh('G', '🐘', 'Gajah'), kh('H', '🐯', 'Harimau'),
          tp('Huruf b dan d mirip! b perutnya di kanan, d perutnya di kiri.')],
        soal: [dp('Mana huruf D?', ['B', 'D', 'P'], 1), dp('Mana huruf G?', ['G', 'C', 'Q'], 0)],
        resep: [{ jenis: 'dengar-huruf', huruf: 'BCDFGH' }, { jenis: 'huruf-awal', huruf: 'BCDFGH' }] },
      { id: 'konsonan-j-n', judul: 'Huruf J sampai N', ikon: '🔠', ringkasan: 'Huruf j, k, l, m, n dan bunyinya.',
        bisa: ['Mengenal bentuk dan bunyi huruf j, k, l, m, n'],
        langkah: [kh('J', '🍊', 'Jeruk'), kh('K', '🐱', 'Kucing'), kh('L', '🍋', 'Lemon'), kh('M', '🚗', 'Mobil'), kh('N', '🍍', 'Nanas'), tp('Huruf m punya dua bukit, huruf n punya satu bukit.')],
        soal: [dp('Mana huruf M?', ['N', 'M', 'W'], 1), dp('Mana huruf K?', ['K', 'X', 'R'], 0)],
        resep: [{ jenis: 'dengar-huruf', huruf: 'JKLMN' }, { jenis: 'huruf-awal', huruf: 'JKLMN' }] },
      { id: 'konsonan-p-z', judul: 'Huruf P sampai Z', ikon: '🔡', ringkasan: 'Huruf p, q, r, s, t, v, w, x, y, z dan bunyinya.',
        bisa: ['Mengenal bentuk dan bunyi huruf p sampai z', 'Menyebutkan huruf A sampai Z berurutan'],
        langkah: [kh('P', '🍌', 'Pisang'), kh('R', '🏠', 'Rumah'), kh('S', '🐄', 'Sapi'), kh('T', '🎩', 'Topi'), kh('W', '🥕', 'Wortel'), kh('Y', '🪀', 'Yoyo'), kh('Z', '🦓', 'Zebra'),
          t('Sekarang kamu sudah kenal 26 huruf, dari A sampai Z. Hebat!'), tp('Nyanyikan lagu A-B-C sambil menunjuk hurufnya.')],
        soal: [dp('Mana huruf S?', ['Z', 'S', 'C'], 1), ['Huruf alfabet ada…', '26', '5', '10', '20']],
        resep: [{ jenis: 'dengar-huruf', huruf: 'PRSTWYZ' }, { jenis: 'huruf-awal', huruf: 'PRSTWZ' }, { jenis: 'dengar-huruf', huruf: 'ABCDEFGHIJKLMNOPRSTUWZ' }] },
    ] },
    { s: 1, id: 'suku-kata', nama: 'Bab 3 · Suku Kata', ikon: '🧩', pelajaran: [
      { id: 'suku-kata-b-m', judul: 'Suku Kata ba bi bu be bo', ikon: '🅱️', ringkasan: 'Huruf konsonan + vokal menjadi suku kata, misalnya b + a = ba.',
        bisa: ['Menggabungkan konsonan dan vokal menjadi suku kata', 'Membaca suku kata ba–bo dan ma–mo'],
        langkah: [t('Huruf konsonan digabung huruf vokal menjadi suku kata. b + a = ba.', 'Apa itu suku kata?'), sk('Suku kata b', ['ba', 'bi', 'bu', 'be', 'bo']), sk('Suku kata m', ['ma', 'mi', 'mu', 'me', 'mo']), c('Gabungkan!', 'ba + ju = baju\nma + ta = mata'), tp('Baca pelan-pelan, lalu cepat: ba… ju… baju!')],
        soal: [['b + a dibaca…', 'ba', 'ab', 'bi', 'da'], ['m + u dibaca…', 'mu', 'um', 'mi', 'nu']],
        resep: [{ jenis: 'dengar-suku', konsonan: 'bm' }] },
      { id: 'suku-kata-k-s-t', judul: 'Suku Kata ka sa ta', ikon: '🔤', ringkasan: 'Suku kata dari huruf k, s, dan t.',
        bisa: ['Membaca suku kata dari huruf k, s, t'],
        langkah: [sk('Suku kata k', ['ka', 'ki', 'ku', 'ke', 'ko']), sk('Suku kata s', ['sa', 'si', 'su', 'se', 'so']), sk('Suku kata t', ['ta', 'ti', 'tu', 'te', 'to']), c('Gabungkan!', 'sa + pi = sapi\nku + da = kuda\nto + pi = topi')],
        soal: [['s + a + p + i dibaca…', 'sapi', 'sipa', 'pasi', 'sopa'], ['k + u + d + a dibaca…', 'kuda', 'duka', 'kada', 'kudu']],
        resep: [{ jenis: 'dengar-suku', konsonan: 'kst' }] },
      { id: 'suku-kata-l-p-d', judul: 'Suku Kata la pa da', ikon: '🔡', ringkasan: 'Suku kata dari huruf l, p, d, dan latihan campuran.',
        bisa: ['Membaca suku kata dari huruf l, p, d', 'Membaca suku kata campuran'],
        langkah: [sk('Suku kata l', ['la', 'li', 'lu', 'le', 'lo']), sk('Suku kata p', ['pa', 'pi', 'pu', 'pe', 'po']), sk('Suku kata d', ['da', 'di', 'du', 'de', 'do']), c('Gabungkan!', 'pa + di = padi\nla + ba = laba\ndu + ri = duri')],
        soal: [['p + a + d + i dibaca…', 'padi', 'dapi', 'pida', 'pado']],
        resep: [{ jenis: 'dengar-suku', konsonan: 'lpd' }, { jenis: 'dengar-suku', konsonan: 'bmkstlpdgnrj' }] },
    ] },
    { s: 1, id: 'membaca-kata', nama: 'Bab 4 · Membaca Kata', ikon: '📝', pelajaran: [
      { id: 'kata-dua-suku', judul: 'Kata Dua Suku Kata', ikon: '2️⃣', ringkasan: 'Membaca kata yang terdiri dari dua suku kata, seperti bo-la.',
        bisa: ['Membaca kata dua suku kata', 'Mencocokkan kata dengan gambar'],
        langkah: [t('Gabungkan dua suku kata menjadi satu kata.'), kt('bola', ['bo', 'la'], '⚽'), kt('buku', ['bu', 'ku'], '📕'), kt('sapi', ['sa', 'pi'], '🐄'), kt('topi', ['to', 'pi'], '🎩'), kt('meja', ['me', 'ja'], '🪑')],
        soal: [['Kata "bo-la" dibaca…', 'bola', 'lobo', 'bala', 'bolu']],
        resep: [{ jenis: 'baca-gambar', suku: 2 }, { jenis: 'susun-kata', suku: 2 }, { jenis: 'dengar-kata', suku: 2 }, { jenis: 'suku-hilang', suku: 2 }] },
      { id: 'kata-tiga-suku', judul: 'Kata Tiga Suku Kata', ikon: '3️⃣', ringkasan: 'Membaca kata yang lebih panjang, seperti se-pa-tu.',
        bisa: ['Membaca kata tiga suku kata', 'Menghitung jumlah suku kata'],
        langkah: [kt('sepatu', ['se', 'pa', 'tu'], '👟'), kt('kelapa', ['ke', 'la', 'pa'], '🥥'), kt('boneka', ['bo', 'ne', 'ka'], '🧸'), kt('kamera', ['ka', 'me', 'ra'], '📷'), tp('Tepuk tangan setiap satu suku kata: se (prok) pa (prok) tu (prok)!')],
        soal: [['Kata "se-pa-tu" punya berapa suku kata?', '3', '2', '4', '1']],
        resep: [{ jenis: 'baca-gambar', suku: 3 }, { jenis: 'susun-kata', suku: 3 }, { jenis: 'suku-hilang', suku: 3 }, { jenis: 'jumlah-suku' }] },
    ] },
    // ---------------- SEMESTER 2
    { s: 2, id: 'kalimat', nama: 'Bab 5 · Membaca Kalimat', ikon: '💬', pelajaran: [
      { id: 'kalimat-pendek', judul: 'Kalimat Pendek', ikon: '💬', ringkasan: 'Kalimat adalah rangkaian kata yang punya arti dan diakhiri tanda titik.',
        bisa: ['Membaca kalimat pendek dengan lancar', 'Memahami arti kalimat'],
        langkah: [t('Beberapa kata yang disusun dan punya arti disebut kalimat.', 'Apa itu kalimat?'), kl('Ini bola.', '⚽'), kl('Budi makan roti.', '🍞'), kl('Kucing tidur di kursi.', '🐱'), kl('Ibu memasak nasi.', '🍚')],
        soal: [['Mana yang merupakan kalimat?', 'Adik minum susu.', 'minum adik susu', 'susu', 'adik minum'], ['"Budi makan roti." Siapa yang makan?', 'Budi', 'Roti', 'Ibu', 'Kucing']],
        resep: [{ jenis: 'baca-kalimat' }, { jenis: 'baca-gambar' }] },
      { id: 'huruf-kapital-titik', judul: 'Huruf Kapital dan Tanda Titik', ikon: '🔠', ringkasan: 'Kalimat diawali huruf kapital dan diakhiri tanda titik (.).',
        bisa: ['Menulis kalimat dengan huruf kapital di awal', 'Memakai tanda titik di akhir kalimat'],
        langkah: [t('Huruf kapital adalah huruf besar, misalnya A, B, C. Huruf kapital dipakai di awal kalimat dan di awal nama orang atau tempat.', 'Huruf besar'),
          c('Benar ✅', 'Siti pergi ke pasar.'), c('Salah ❌', 'siti pergi ke pasar'), d('Pakai huruf kapital untuk…', ['Awal kalimat', 'Nama orang: Budi, Siti', 'Nama tempat: Jakarta, Bali', 'Nama hari: Senin, Selasa']),
          tp('Ingat: awal kalimat huruf besar, akhir kalimat titik!')],
        soal: [['Penulisan kalimat yang benar adalah…', 'Rina suka apel.', 'rina suka apel', 'Rina suka apel', 'rina suka Apel.'], ['Di akhir kalimat berita kita memakai tanda…', 'titik (.)', 'tanya (?)', 'koma (,)', 'seru (!)'], ['Nama orang ditulis dengan huruf awal…', 'kapital', 'kecil', 'miring', 'angka']] },
      { id: 'tanda-tanya-seru', judul: 'Tanda Tanya dan Tanda Seru', ikon: '❓', ringkasan: 'Tanda tanya (?) untuk kalimat bertanya, tanda seru (!) untuk ajakan atau perintah.',
        bisa: ['Membedakan kalimat berita, tanya, dan perintah'],
        langkah: [c('Kalimat tanya ❓', 'Siapa namamu?\nDi mana rumahmu?'), c('Kalimat perintah/ajakan ❗', 'Ayo belajar!\nTutup pintunya!'), d('Kata tanya', ['apa', 'siapa', 'di mana', 'kapan', 'mengapa', 'bagaimana'])],
        soal: [['"Kapan kamu datang" sebaiknya diakhiri tanda…', '?', '.', '!', ','], ['"Ayo kita bermain" sebaiknya diakhiri tanda…', '!', '?', ',', '-']] },
    ] },
    { s: 2, id: 'keluargaku', nama: 'Bab 6 · Keluargaku', ikon: '👨‍👩‍👧', pelajaran: [
      { id: 'anggota-keluarga', judul: 'Anggota Keluarga', ikon: '👨‍👩‍👧‍👦', ringkasan: 'Nama-nama anggota keluarga: ayah, ibu, kakak, adik, kakek, nenek.',
        bisa: ['Menyebutkan anggota keluarga', 'Membuat kalimat tentang keluarga'],
        langkah: [kt('ayah', ['a', 'yah'], '👨'), kt('ibu', ['i', 'bu'], '👩'), kt('kakak', ['ka', 'kak'], '🧑'), kt('adik', ['a', 'dik'], '🧒'), kt('nenek', ['ne', 'nek'], '👵'), kt('kakek', ['ka', 'kek'], '👴'),
          kl('Ayah dan ibu sayang padaku.', '❤️'), tp('Ceritakan keluargamu kepada teman: berapa orang dan siapa saja.')],
        soal: [['Ibu dari ayah atau ibu kita disebut…', 'nenek', 'kakak', 'adik', 'bibi'], ['Saudara yang lebih muda dari kita disebut…', 'adik', 'kakak', 'kakek', 'paman']] },
      { id: 'kegiatan-di-rumah', judul: 'Kegiatan di Rumah', ikon: '🏠', ringkasan: 'Membaca kalimat tentang kegiatan sehari-hari di rumah.',
        bisa: ['Membaca kalimat kegiatan di rumah', 'Menceritakan urutan kegiatan pagi hari'],
        langkah: [kl('Aku bangun pagi.', '⏰'), kl('Aku mandi dan gosok gigi.', '🪥'), kl('Aku sarapan bersama keluarga.', '🍳'), kl('Aku berangkat ke sekolah.', '🎒'), t('Urutan kegiatan pagi: bangun → mandi → sarapan → berangkat sekolah.')],
        soal: [['Setelah bangun tidur, sebaiknya kita…', 'mandi dan gosok gigi', 'langsung tidur lagi', 'bermain di jalan', 'makan permen'], ['Makan di pagi hari disebut…', 'sarapan', 'makan malam', 'jajan', 'camilan']],
        resep: [{ jenis: 'baca-kalimat' }] },
    ] },
    { s: 2, id: 'cerita', nama: 'Bab 7 · Membaca Cerita', ikon: '📚', pelajaran: [
      { id: 'cerita-kucing', judul: 'Cerita: Kucing Kecil', ikon: '🐱', ringkasan: 'Membaca cerita pendek lalu menjawab pertanyaan tentang isinya.',
        bisa: ['Membaca cerita pendek', 'Menjawab pertanyaan siapa, apa, di mana'],
        langkah: [kl('Kiki punya kucing kecil.', '👧'), kl('Nama kucingnya Mimi.', '🐱'), kl('Bulu Mimi putih dan lembut.', '🤍'), kl('Mimi suka minum susu.', '🥛'), kl('Setiap sore, Kiki bermain dengan Mimi di taman.', '🌳'),
          tp('Setelah membaca, tanyakan pada dirimu: siapa tokohnya? di mana? apa yang terjadi?')],
        soal: [['Siapa nama kucing Kiki?', 'Mimi', 'Kiki', 'Momo', 'Pusi'], ['Warna bulu Mimi adalah…', 'putih', 'hitam', 'oranye', 'abu-abu'], ['Di mana Kiki bermain dengan Mimi?', 'di taman', 'di sekolah', 'di pasar', 'di sungai']] },
      { id: 'cerita-hujan', judul: 'Cerita: Hari Hujan', ikon: '🌧️', ringkasan: 'Cerita tentang hari hujan dan sikap yang baik saat hujan.',
        bisa: ['Memahami isi cerita', 'Mengambil pesan baik dari cerita'],
        langkah: [kl('Hari ini hujan turun deras.', '🌧️'), kl('Doni membawa payung ke sekolah.', '☂️'), kl('Teman Doni, Rara, lupa membawa payung.', '👧'), kl('Doni mengajak Rara berbagi payung.', '🤝'), kl('Rara berkata, "Terima kasih, Doni!"', '😊'), t('Pesan cerita: kita harus suka menolong teman.', 'Pesan')],
        soal: [['Apa yang dibawa Doni?', 'payung', 'jas hujan', 'topi', 'tas plastik'], ['Apa yang dilakukan Doni kepada Rara?', 'berbagi payung', 'meninggalkannya', 'menertawakannya', 'merebut tasnya'], ['Pesan dari cerita ini adalah…', 'suka menolong teman', 'jangan sekolah saat hujan', 'payung itu mahal', 'hujan itu jelek']] },
    ] },
  ],
};

// ===================================================================== MATEMATIKA
const matematika = {
  id: 'matematika', nama: 'Matematika', ikon: '🔢', warna: '#3b82f6', ket: 'Bilangan sampai 100, penjumlahan, pengurangan, bentuk, ukuran, waktu',
  bab: [
    // ---------------- SEMESTER 1
    { s: 1, id: 'bilangan-1-10', nama: 'Bab 1 · Bilangan 1 sampai 10', ikon: '🔟', pelajaran: [
      { id: 'angka-1-5', judul: 'Angka 1 sampai 5', ikon: '✋', ringkasan: 'Membilang benda dan mengenal lambang bilangan 1–5.',
        bisa: ['Membilang benda sampai 5', 'Menulis lambang bilangan 1–5'],
        langkah: [t('Ayo menghitung! Tunjuk setiap benda sambil menyebut angkanya.', 'Membilang'), ka(1, '🍎'), ka(2, '🍌'), ka(3, '🍊'), ka(4, '🍓'), ka(5, '🍇'), tp('Hitung jarimu: satu tangan ada 5 jari!')],
        soal: [['Satu tangan punya berapa jari?', '5', '4', '10', '3']],
        resep: [{ jenis: 'hitung-benda', min: 1, maks: 5 }, { jenis: 'dengar-angka', maks: 5 }] },
      { id: 'angka-6-10', judul: 'Angka 6 sampai 10', ikon: '🙌', ringkasan: 'Membilang benda dan mengenal lambang bilangan 6–10.',
        bisa: ['Membilang benda sampai 10', 'Menulis lambang bilangan 6–10'],
        langkah: [ka(6, '⭐'), ka(7, '🎈'), ka(8, '🚗'), ka(9, '🐟'), ka(10, '🌸'), tp('Dua tangan punya 10 jari. Pakai jarimu untuk menghitung sampai 10.')],
        soal: [['Dua tangan punya berapa jari?', '10', '5', '8', '12']],
        resep: [{ jenis: 'hitung-benda', min: 6, maks: 10 }, { jenis: 'dengar-angka', maks: 10 }] },
      { id: 'membandingkan-urutan', judul: 'Lebih Banyak, Lebih Sedikit, dan Urutan', ikon: '⚖️', ringkasan: 'Membandingkan dua kelompok benda dan mengurutkan bilangan.',
        bisa: ['Membandingkan banyak benda', 'Mengurutkan bilangan 1–10 dari kecil ke besar'],
        langkah: [t('Kelompok yang bendanya lebih banyak punya bilangan lebih besar.', 'Membandingkan'), c('Contoh', '🍎🍎🍎 (3) lebih banyak dari 🍎🍎 (2)\nJadi 3 lebih besar dari 2.'), c('Urutan', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10'), tp('Bilangan sesudah 7 adalah 8. Bilangan sebelum 7 adalah 6.')],
        soal: [['Bilangan sesudah 5 adalah…', '6', '4', '7', '3'], ['Bilangan sebelum 9 adalah…', '8', '10', '7', '6'], ['Mana yang lebih besar?', '8', '3', '5', '1']],
        resep: [{ jenis: 'bandingkan', maks: 10 }, { jenis: 'urutan', maks: 10 }] },
    ] },
    { s: 1, id: 'penjumlahan-10', nama: 'Bab 2 · Penjumlahan sampai 10', ikon: '➕', pelajaran: [
      { id: 'arti-penjumlahan', judul: 'Apa Itu Penjumlahan?', ikon: '➕', ringkasan: 'Penjumlahan artinya menggabungkan dua kelompok benda.',
        bisa: ['Memahami arti penjumlahan', 'Menjumlahkan dengan bantuan gambar benda'],
        langkah: [t('Penjumlahan artinya menggabungkan. Tandanya "+" dibaca "tambah".', 'Menggabungkan'), hb('🍎', 2, '+', 1), hb('🐥', 3, '+', 2), hb('⭐', 4, '+', 4), c('Contoh', '2 + 3 = 5\nDibaca: dua tambah tiga sama dengan lima.')],
        soal: [['3 + 2 = …', '5', '4', '6', '1'], ['Tanda "+" dibaca…', 'tambah', 'kurang', 'kali', 'bagi']],
        resep: [{ jenis: 'tambah', maks: 10, benda: true }] },
      { id: 'soal-cerita-tambah', judul: 'Soal Cerita Penjumlahan', ikon: '📖', ringkasan: 'Menyelesaikan cerita sehari-hari dengan penjumlahan.',
        bisa: ['Mengubah cerita menjadi kalimat penjumlahan', 'Menyelesaikan soal cerita sampai 10'],
        langkah: [c('Cerita', 'Ani punya 4 permen. Ibu memberi 3 permen lagi.\nBerapa permen Ani sekarang?\n4 + 3 = 7 permen'), tp('Kata "diberi", "ditambah", "semuanya" biasanya berarti penjumlahan.')],
        soal: [['Budi punya 5 kelereng, lalu diberi 2. Kelereng Budi sekarang…', '7', '3', '6', '8']],
        resep: [{ jenis: 'cerita', operasi: '+', maks: 10 }, { jenis: 'tambah', maks: 10 }] },
    ] },
    { s: 1, id: 'pengurangan-10', nama: 'Bab 3 · Pengurangan sampai 10', ikon: '➖', pelajaran: [
      { id: 'arti-pengurangan', judul: 'Apa Itu Pengurangan?', ikon: '➖', ringkasan: 'Pengurangan artinya mengambil sebagian benda dari kelompoknya.',
        bisa: ['Memahami arti pengurangan', 'Mengurangkan dengan bantuan gambar benda'],
        langkah: [t('Pengurangan artinya mengambil atau memisahkan. Tandanya "−" dibaca "kurang".', 'Mengambil'), hb('🍪', 5, '-', 2), hb('🎈', 6, '-', 3), c('Contoh', '7 − 2 = 5\nDibaca: tujuh kurang dua sama dengan lima.')],
        soal: [['6 − 2 = …', '4', '8', '3', '5'], ['Tanda "−" dibaca…', 'kurang', 'tambah', 'sama dengan', 'kali']],
        resep: [{ jenis: 'kurang', maks: 10, benda: true }] },
      { id: 'soal-cerita-kurang', judul: 'Soal Cerita Pengurangan', ikon: '📖', ringkasan: 'Menyelesaikan cerita sehari-hari dengan pengurangan.',
        bisa: ['Mengubah cerita menjadi kalimat pengurangan', 'Menyelesaikan soal cerita sampai 10'],
        langkah: [c('Cerita', 'Ada 8 burung di pohon. 3 burung terbang.\nBerapa burung yang tinggal?\n8 − 3 = 5 burung'), tp('Kata "terbang", "dimakan", "diberikan", "sisa" biasanya berarti pengurangan.')],
        soal: [['Ada 9 apel, dimakan 4. Sisa apel…', '5', '13', '4', '6']],
        resep: [{ jenis: 'cerita', operasi: '-', maks: 10 }, { jenis: 'kurang', maks: 10 }] },
    ] },
    { s: 1, id: 'bentuk', nama: 'Bab 4 · Mengenal Bentuk', ikon: '🔺', pelajaran: [
      { id: 'bangun-datar', judul: 'Bangun Datar', ikon: '🟦', ringkasan: 'Mengenal lingkaran, segitiga, persegi, dan persegi panjang.',
        bisa: ['Menyebutkan nama bangun datar', 'Menemukan bentuk di benda sekitar'],
        langkah: [d('Bangun datar', ['⚪ Lingkaran: tidak punya sudut (contoh: jam dinding)', '🔺 Segitiga: 3 sisi, 3 sudut (contoh: penggaris segitiga)', '🟥 Persegi: 4 sisi sama panjang (contoh: ubin)', '▭ Persegi panjang: 2 sisi panjang, 2 sisi pendek (contoh: papan tulis)']), tp('Cari benda berbentuk lingkaran di rumahmu!')],
        soal: [['Bangun yang tidak punya sudut adalah…', 'lingkaran', 'segitiga', 'persegi', 'persegi panjang'], ['Segitiga punya berapa sisi?', '3', '4', '5', '0'], ['Bentuk roda sepeda adalah…', 'lingkaran', 'segitiga', 'persegi', 'persegi panjang']] },
      { id: 'bangun-ruang', judul: 'Bangun Ruang', ikon: '🧊', ringkasan: 'Mengenal kubus, balok, tabung, dan bola.',
        bisa: ['Menyebutkan nama bangun ruang', 'Mencocokkan bangun ruang dengan benda'],
        langkah: [d('Bangun ruang', ['🎲 Kubus: seperti dadu', '📦 Balok: seperti kardus atau lemari', '🥫 Tabung: seperti kaleng susu', '⚽ Bola: seperti bola sepak']), tp('Bangun ruang bisa dipegang dan punya isi, berbeda dengan gambar bangun datar.')],
        soal: [['Dadu berbentuk…', 'kubus', 'tabung', 'bola', 'balok'], ['Kaleng susu berbentuk…', 'tabung', 'kubus', 'bola', 'segitiga']] },
    ] },
    // ---------------- SEMESTER 2
    { s: 2, id: 'bilangan-20', nama: 'Bab 5 · Bilangan 11 sampai 20', ikon: '🔢', pelajaran: [
      { id: 'angka-11-20', judul: 'Angka 11 sampai 20', ikon: '🔢', ringkasan: 'Bilangan 11–20 adalah 1 puluhan ditambah satuan.',
        bisa: ['Membilang benda sampai 20', 'Memahami 1 puluhan dan satuan'],
        langkah: [t('Sepuluh benda disebut 1 puluhan. 12 artinya 1 puluhan dan 2 satuan.', 'Puluhan dan satuan'), { jenis: 'nilai-tempat', angka: 12 }, { jenis: 'nilai-tempat', angka: 17 }, ka(15, '⭐'), ka(20, '🌸')],
        soal: [['15 terdiri dari 1 puluhan dan … satuan', '5', '1', '15', '10'], ['Bilangan sesudah 19 adalah…', '20', '18', '21', '10']],
        resep: [{ jenis: 'hitung-benda', min: 11, maks: 20 }, { jenis: 'urutan', maks: 20 }, { jenis: 'bandingkan', maks: 20 }] },
    ] },
    { s: 2, id: 'operasi-20', nama: 'Bab 6 · Penjumlahan dan Pengurangan sampai 20', ikon: '🧮', pelajaran: [
      { id: 'tambah-20', judul: 'Penjumlahan sampai 20', ikon: '➕', ringkasan: 'Menjumlahkan bilangan yang hasilnya sampai 20.',
        bisa: ['Menjumlahkan bilangan sampai 20', 'Memakai cara "membuat 10"'],
        langkah: [c('Cara membuat 10', '8 + 5 = ?\n8 + 2 = 10, sisa 3\n10 + 3 = 13'), hb('🍬', 9, '+', 4), tp('Hafalkan pasangan 10: 1+9, 2+8, 3+7, 4+6, 5+5.')],
        soal: [['9 + 6 = …', '15', '14', '16', '13'], ['Pasangan yang jumlahnya 10 adalah…', '3 + 7', '4 + 5', '2 + 6', '1 + 8']],
        resep: [{ jenis: 'tambah', maks: 20 }, { jenis: 'cerita', operasi: '+', maks: 20 }] },
      { id: 'kurang-20', judul: 'Pengurangan sampai 20', ikon: '➖', ringkasan: 'Mengurangkan bilangan sampai 20.',
        bisa: ['Mengurangkan bilangan sampai 20', 'Memeriksa jawaban dengan penjumlahan'],
        langkah: [c('Contoh', '15 − 4 = 11\nPeriksa: 11 + 4 = 15 ✅'), hb('🎈', 14, '-', 5), tp('Pengurangan bisa dicek dengan penjumlahan.')],
        soal: [['17 − 5 = …', '12', '22', '11', '13'], ['Jika 13 − 6 = 7, maka 7 + 6 = …', '13', '7', '19', '1']],
        resep: [{ jenis: 'kurang', maks: 20 }, { jenis: 'cerita', operasi: '-', maks: 20 }] },
    ] },
    { s: 2, id: 'bilangan-100', nama: 'Bab 7 · Bilangan sampai 100', ikon: '💯', pelajaran: [
      { id: 'puluhan', judul: 'Puluhan: 10, 20, 30 … 100', ikon: '🔟', ringkasan: 'Menghitung loncat sepuluh-sepuluh sampai 100.',
        bisa: ['Membilang loncat 10', 'Membaca bilangan puluhan'],
        langkah: [t('Sepuluh, dua puluh, tiga puluh … seratus. Ini disebut bilangan puluhan.'), { jenis: 'nilai-tempat', angka: 30 }, { jenis: 'nilai-tempat', angka: 70 }, c('Loncat 10', '10, 20, 30, 40, 50, 60, 70, 80, 90, 100')],
        soal: [['Sesudah 40, 50, 60 adalah…', '70', '61', '65', '80'], ['10 puluhan sama dengan…', '100', '10', '1000', '50']],
        resep: [{ jenis: 'loncat', langkah: [10] }, { jenis: 'nilai-tempat', maks: 100 }] },
      { id: 'papan-seratus', judul: 'Papan Seratus', ikon: '🟨', ringkasan: 'Membaca, mengurutkan, dan membandingkan bilangan sampai 100.',
        bisa: ['Membaca bilangan sampai 100', 'Mengurutkan dan membandingkan bilangan sampai 100'],
        langkah: [{ jenis: 'papan-angka', sampai: 100 }, tp('Pada papan seratus, ke kanan bertambah 1, ke bawah bertambah 10.')],
        soal: [['Bilangan 45 dibaca…', 'empat puluh lima', 'lima puluh empat', 'empat lima', 'empat ratus lima'], ['Mana yang lebih besar?', '72', '27', '57', '70']],
        resep: [{ jenis: 'urutan', maks: 100 }, { jenis: 'bandingkan', maks: 100 }, { jenis: 'dengar-angka', maks: 99 }] },
    ] },
    { s: 2, id: 'ukuran-waktu', nama: 'Bab 8 · Panjang, Berat, dan Waktu', ikon: '📏', pelajaran: [
      { id: 'panjang-pendek', judul: 'Panjang-Pendek dan Berat-Ringan', ikon: '📏', ringkasan: 'Membandingkan panjang dan berat benda; mengukur dengan jengkal.',
        bisa: ['Membandingkan panjang dan berat dua benda', 'Mengukur memakai satuan tidak baku (jengkal, langkah)'],
        langkah: [c('Panjang', '✏️ Pensil lebih pendek daripada 📏 penggaris.'), c('Berat', '🐘 Gajah lebih berat daripada 🐁 tikus.'), t('Kita bisa mengukur panjang meja dengan jengkal tangan, atau panjang kelas dengan langkah kaki.', 'Mengukur')],
        soal: [['Mana yang lebih berat?', 'sapi', 'ayam', 'kucing', 'burung'], ['Alat yang bisa dipakai mengukur panjang meja adalah…', 'jengkal tangan', 'gelas', 'jam', 'timbangan']] },
      { id: 'waktu', judul: 'Mengenal Waktu', ikon: '🕐', ringkasan: 'Pagi, siang, sore, malam; nama hari; dan jam tepat.',
        bisa: ['Menyebutkan bagian hari dan nama hari', 'Membaca jam tepat (pukul 7.00)'],
        langkah: [d('Bagian hari', ['🌅 Pagi: bangun dan berangkat sekolah', '☀️ Siang: makan siang', '🌇 Sore: bermain dan mandi', '🌙 Malam: belajar dan tidur']), d('Nama hari', ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']),
          c('Jam tepat', 'Jarum pendek di angka 7, jarum panjang di angka 12 → pukul 7.00')],
        soal: [['Sesudah hari Selasa adalah hari…', 'Rabu', 'Senin', 'Kamis', 'Minggu'], ['Satu minggu ada … hari', '7', '5', '10', '30'], ['Jarum pendek di 9 dan jarum panjang di 12 menunjukkan pukul…', '9.00', '12.00', '12.09', '3.00']] },
    ] },
  ],
};

// ===================================================================== PENDIDIKAN PANCASILA
const pancasila = {
  id: 'pendidikan-pancasila', nama: 'Pendidikan Pancasila', ikon: '🦅', warna: '#dc2626', ket: 'Simbol Pancasila, aturan, identitas diri, dan gotong royong',
  bab: [
    { s: 1, id: 'simbol-pancasila', nama: 'Bab 1 · Mengenal Simbol Pancasila', ikon: '🦅', pelajaran: [
      { id: 'garuda', judul: 'Garuda Pancasila', ikon: '🦅', ringkasan: 'Garuda Pancasila adalah lambang negara Indonesia; di dadanya ada perisai dengan lima simbol.',
        bisa: ['Menyebutkan lambang negara Indonesia', 'Menyebutkan semboyan Bhinneka Tunggal Ika'],
        langkah: [t('Lambang negara Indonesia adalah Garuda Pancasila. Garuda memegang pita bertuliskan "Bhinneka Tunggal Ika", artinya berbeda-beda tetapi tetap satu.', 'Lambang negaraku'), tp('Garuda Pancasila dipasang di dinding kelas, di atas antara foto Presiden dan Wakil Presiden.')],
        soal: [['Lambang negara Indonesia adalah…', 'Garuda Pancasila', 'Burung merpati', 'Harimau', 'Bendera'], ['Semboyan "Bhinneka Tunggal Ika" artinya…', 'berbeda-beda tetapi tetap satu', 'sama-sama berbeda', 'satu untuk semua', 'semua harus sama']] },
      { id: 'lima-simbol', judul: 'Lima Simbol Sila Pancasila', ikon: '⭐', ringkasan: 'Bintang, rantai, pohon beringin, kepala banteng, padi dan kapas.',
        bisa: ['Mencocokkan simbol dengan sila Pancasila'],
        langkah: [d('Simbol sila', ['⭐ Bintang → Sila 1: Ketuhanan Yang Maha Esa', '⛓️ Rantai → Sila 2: Kemanusiaan yang Adil dan Beradab', '🌳 Pohon beringin → Sila 3: Persatuan Indonesia', '🐂 Kepala banteng → Sila 4: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan', '🌾 Padi dan kapas → Sila 5: Keadilan Sosial bagi Seluruh Rakyat Indonesia']), tp('Ingat urutannya: bintang, rantai, pohon, banteng, padi-kapas.')],
        soal: [['Simbol sila pertama adalah…', 'bintang', 'rantai', 'pohon beringin', 'padi dan kapas'], ['Pohon beringin adalah simbol sila ke…', '3', '1', '5', '2'], ['Padi dan kapas adalah simbol sila ke…', '5', '4', '3', '1'], ['Kepala banteng adalah simbol sila ke…', '4', '2', '3', '5']] },
    ] },
    { s: 1, id: 'aturan', nama: 'Bab 2 · Aturan di Rumah dan di Sekolah', ikon: '📜', pelajaran: [
      { id: 'aturan-rumah', judul: 'Aturan di Rumah', ikon: '🏠', ringkasan: 'Aturan di rumah membuat keluarga hidup rukun, tertib, dan sehat.',
        bisa: ['Menyebutkan contoh aturan di rumah', 'Menjelaskan manfaat mematuhi aturan'],
        langkah: [d('Contoh aturan di rumah', ['Bangun pagi dan merapikan tempat tidur', 'Makan bersama keluarga', 'Menaruh barang di tempatnya', 'Belajar sebelum bermain gawai', 'Tidur tepat waktu']), t('Jika aturan dipatuhi, rumah menjadi rapi dan keluarga hidup rukun.', 'Manfaatnya')],
        soal: [['Contoh mematuhi aturan di rumah adalah…', 'merapikan mainan setelah dipakai', 'tidur larut malam', 'membuang sampah sembarangan', 'bermain terus tanpa belajar'], ['Manfaat mematuhi aturan di rumah adalah…', 'rumah rapi dan keluarga rukun', 'sering dimarahi', 'rumah berantakan', 'tidak punya teman']] },
      { id: 'aturan-sekolah', judul: 'Aturan di Sekolah', ikon: '🏫', ringkasan: 'Aturan sekolah membuat kegiatan belajar tertib dan nyaman.',
        bisa: ['Menyebutkan contoh aturan sekolah', 'Mempraktikkan sikap tertib di kelas'],
        langkah: [d('Contoh aturan sekolah', ['Datang tepat waktu', 'Memakai seragam yang rapi', 'Mengangkat tangan sebelum bertanya', 'Membuang sampah di tempat sampah', 'Antre dengan tertib']), tp('Mematuhi aturan bukan karena takut dihukum, tetapi karena kita ingin semua nyaman.')],
        soal: [['Sebelum bertanya kepada guru di kelas, sebaiknya kita…', 'mengangkat tangan', 'berteriak', 'berlari ke depan', 'diam saja selamanya'], ['Membuang sampah yang benar adalah…', 'di tempat sampah', 'di laci meja', 'di lantai kelas', 'di halaman']] },
    ] },
    { s: 2, id: 'identitas', nama: 'Bab 3 · Aku Istimewa', ikon: '🌟', pelajaran: [
      { id: 'identitas-diri', judul: 'Identitas Diriku', ikon: '🪪', ringkasan: 'Setiap anak punya nama, ciri tubuh, dan kesukaan yang berbeda-beda.',
        bisa: ['Menyebutkan identitas diri', 'Menghargai perbedaan dengan teman'],
        langkah: [d('Identitas diri', ['Nama lengkap dan nama panggilan', 'Tanggal lahir', 'Alamat rumah', 'Nama ayah dan ibu']), t('Ada teman berambut lurus, ada yang keriting. Ada yang suka menyanyi, ada yang suka sepak bola. Semua istimewa!', 'Kita berbeda'), tp('Hafalkan alamat rumah dan nomor telepon orang tuamu.')],
        soal: [['Contoh identitas diri adalah…', 'nama dan alamat rumah', 'warna mobil tetangga', 'nama hewan di kebun binatang', 'judul film'], ['Sikap yang baik terhadap teman yang berbeda adalah…', 'menghargai', 'mengejek', 'menjauhi', 'memarahi']] },
      { id: 'keberagaman', judul: 'Keberagaman di Sekitarku', ikon: '🌈', ringkasan: 'Indonesia punya banyak suku, bahasa, agama, dan budaya yang berbeda.',
        bisa: ['Memberi contoh keberagaman di Indonesia', 'Bermain bersama teman yang berbeda'],
        langkah: [t('Teman-teman kita bisa berbeda suku, agama, bahasa daerah, dan kebiasaan. Perbedaan itu membuat Indonesia indah, seperti pelangi.', 'Indonesia beragam'), d('Contoh keberagaman', ['Suku: Jawa, Sunda, Batak, Bugis, Papua, …', 'Bahasa daerah', 'Agama dan cara beribadah', 'Makanan khas daerah'])],
        soal: [['Sikap yang benar terhadap teman yang berbeda agama adalah…', 'saling menghormati', 'mengejek', 'tidak mau berteman', 'memaksa ikut kita'], ['Perbedaan di Indonesia diibaratkan seperti…', 'pelangi', 'hujan', 'batu', 'api']] },
    ] },
    { s: 2, id: 'gotong-royong', nama: 'Bab 4 · Gotong Royong', ikon: '🤝', pelajaran: [
      { id: 'bekerja-sama', judul: 'Bekerja Sama di Rumah dan Sekolah', ikon: '🤝', ringkasan: 'Gotong royong artinya bekerja bersama-sama agar pekerjaan cepat selesai.',
        bisa: ['Menjelaskan arti gotong royong', 'Memberi contoh kerja sama'],
        langkah: [t('Gotong royong artinya mengerjakan sesuatu bersama-sama. Pekerjaan berat menjadi ringan.', 'Gotong royong'), d('Contoh', ['Piket kelas bersama', 'Membersihkan rumah bersama keluarga', 'Kerja bakti di lingkungan']), tp('"Berat sama dipikul, ringan sama dijinjing."')],
        soal: [['Gotong royong artinya…', 'bekerja bersama-sama', 'bekerja sendirian', 'bermain sendiri', 'tidur siang'], ['Contoh gotong royong di sekolah adalah…', 'piket kelas bersama', 'mencontek', 'berkelahi', 'pulang lebih dulu']] },
      { id: 'menjaga-lingkungan', judul: 'Menjaga Lingkungan', ikon: '🌳', ringkasan: 'Menjaga kebersihan lingkungan adalah tanggung jawab bersama.',
        bisa: ['Memberi contoh menjaga lingkungan', 'Membiasakan membuang sampah pada tempatnya'],
        langkah: [d('Cara menjaga lingkungan', ['Membuang sampah pada tempatnya', 'Menyiram tanaman', 'Hemat air dan listrik', 'Tidak mencoret-coret dinding'])],
        soal: [['Cara menjaga lingkungan adalah…', 'membuang sampah pada tempatnya', 'mencoret dinding', 'membiarkan keran air menyala', 'memetik bunga di taman umum']] },
    ] },
  ],
};

// ===================================================================== SENI RUPA
const seniRupa = {
  id: 'seni-rupa', nama: 'Seni Rupa', ikon: '🎨', warna: '#a855f7', ket: 'Garis, bentuk, warna, kolase, dan karya tiga dimensi',
  bab: [
    { s: 1, id: 'garis-bentuk', nama: 'Bab 1 · Garis dan Bentuk', ikon: '〰️', pelajaran: [
      { id: 'macam-garis', judul: 'Macam-Macam Garis', ikon: '〰️', ringkasan: 'Garis lurus, lengkung, zig-zag, dan bergelombang.',
        bisa: ['Menyebutkan macam garis', 'Menggambar dengan berbagai garis'],
        langkah: [d('Macam garis', ['— Garis lurus', '⌒ Garis lengkung', '〰️ Garis bergelombang', '⚡ Garis zig-zag']), t('Semua gambar dibuat dari garis. Rumah dari garis lurus, matahari dari garis lengkung.', 'Garis di sekitar kita'), tp('Coba gambar ombak laut dengan garis bergelombang!')],
        soal: [['Garis yang cocok untuk menggambar ombak adalah…', 'bergelombang', 'lurus', 'putus-putus', 'titik-titik'], ['Gambar petir biasanya memakai garis…', 'zig-zag', 'lengkung', 'lurus mendatar', 'bergelombang']] },
      { id: 'warna', judul: 'Mengenal Warna', ikon: '🌈', ringkasan: 'Warna pokok merah, kuning, biru, dan warna campurannya.',
        bisa: ['Menyebutkan warna pokok', 'Mencampur dua warna menjadi warna baru'],
        langkah: [d('Warna pokok', ['🟥 Merah', '🟨 Kuning', '🟦 Biru']), d('Campuran warna', ['Merah + kuning = oranye 🟧', 'Kuning + biru = hijau 🟩', 'Merah + biru = ungu 🟪']), tp('Langit biasanya diwarnai biru, daun hijau, matahari kuning atau oranye.')],
        soal: [['Kuning dicampur biru menjadi…', 'hijau', 'ungu', 'oranye', 'cokelat'], ['Merah dicampur kuning menjadi…', 'oranye', 'hijau', 'ungu', 'biru'], ['Yang termasuk warna pokok adalah…', 'merah', 'hijau', 'ungu', 'oranye']] },
    ] },
    { s: 2, id: 'berkarya', nama: 'Bab 2 · Berkarya', ikon: '✂️', pelajaran: [
      { id: 'kolase', judul: 'Membuat Kolase', ikon: '🧩', ringkasan: 'Kolase adalah karya dari tempelan potongan kertas, daun, atau biji-bijian.',
        bisa: ['Menjelaskan apa itu kolase', 'Membuat kolase sederhana'],
        langkah: [t('Kolase adalah gambar yang dibuat dengan menempelkan potongan bahan, seperti kertas warna, daun kering, atau biji kacang.', 'Apa itu kolase?'), d('Langkah membuat kolase', ['Gambar bentuk sederhana, misalnya ikan', 'Sobek kertas warna kecil-kecil', 'Oleskan lem pada gambar', 'Tempelkan sobekan kertas sampai penuh']), tp('Gunakan gunting dengan hati-hati, dan minta bantuan orang dewasa.')],
        soal: [['Kolase dibuat dengan cara…', 'menempel potongan bahan', 'mewarnai dengan krayon saja', 'menyanyi', 'menari'], ['Bahan alam untuk kolase misalnya…', 'daun kering', 'plastik bekas berbahaya', 'pecahan kaca', 'paku']] },
      { id: 'tiga-dimensi', judul: 'Karya Tiga Dimensi', ikon: '🏺', ringkasan: 'Karya tiga dimensi bisa dilihat dari segala arah, misalnya bentuk dari plastisin.',
        bisa: ['Membedakan karya dua dan tiga dimensi', 'Membentuk benda dari plastisin atau tanah liat'],
        langkah: [t('Gambar di kertas disebut karya dua dimensi (punya panjang dan lebar). Patung atau bentuk plastisin disebut tiga dimensi (punya panjang, lebar, dan tinggi).'), d('Ide bentuk dari plastisin', ['🍎 Buah-buahan', '🐌 Siput', '🧁 Kue'])],
        soal: [['Contoh karya tiga dimensi adalah…', 'patung dari plastisin', 'gambar di buku', 'foto', 'tulisan di papan'], ['Plastisin dapat dibentuk dengan cara…', 'dipijat dan digulung', 'dibakar', 'direndam air panas', 'digunting saja']] },
    ] },
  ],
};

// ===================================================================== PJOK
const pjok = {
  id: 'pjok', nama: 'PJOK', ikon: '⚽', warna: '#16a34a', ket: 'Gerak dasar, permainan, kebugaran, dan hidup sehat',
  bab: [
    { s: 1, id: 'gerak-dasar', nama: 'Bab 1 · Gerak Dasar', ikon: '🏃', pelajaran: [
      { id: 'lokomotor', judul: 'Gerak Berpindah Tempat (Lokomotor)', ikon: '🏃', ringkasan: 'Berjalan, berlari, melompat, dan meloncat membuat tubuh berpindah tempat.',
        bisa: ['Menyebutkan contoh gerak lokomotor', 'Mempraktikkan berjalan, berlari, dan melompat dengan aman'],
        langkah: [d('Gerak lokomotor', ['🚶 Berjalan', '🏃 Berlari', '🦘 Melompat (tumpuan satu kaki)', '🐸 Meloncat (tumpuan dua kaki)']), tp('Selalu lakukan pemanasan sebelum berolahraga agar tidak cedera.')],
        soal: [['Contoh gerak berpindah tempat adalah…', 'berlari', 'mengangguk', 'membungkuk', 'bertepuk tangan'], ['Sebelum berolahraga sebaiknya kita…', 'pemanasan', 'tidur', 'makan banyak', 'langsung lari kencang']] },
      { id: 'non-lokomotor', judul: 'Gerak di Tempat (Non-Lokomotor)', ikon: '🙆', ringkasan: 'Membungkuk, memutar badan, mengayun lengan dilakukan tanpa berpindah tempat.',
        bisa: ['Membedakan gerak lokomotor dan non-lokomotor'],
        langkah: [d('Gerak non-lokomotor', ['🙇 Membungkuk', '🔄 Memutar pinggang', '💪 Mengayun lengan', '🧘 Meliukkan badan'])],
        soal: [['Contoh gerak di tempat adalah…', 'memutar pinggang', 'berlari', 'melompat jauh', 'berjalan'], ['Mengayun lengan termasuk gerak…', 'non-lokomotor', 'lokomotor', 'renang', 'manipulatif']] },
    ] },
    { s: 2, id: 'permainan-sehat', nama: 'Bab 2 · Permainan dan Hidup Sehat', ikon: '🍎', pelajaran: [
      { id: 'lempar-tangkap', judul: 'Melempar dan Menangkap Bola', ikon: '🏐', ringkasan: 'Gerak memakai alat seperti bola disebut gerak manipulatif.',
        bisa: ['Mempraktikkan melempar dan menangkap bola', 'Bermain dengan sportif'],
        langkah: [d('Cara menangkap bola', ['Lihat bola terus', 'Buka kedua telapak tangan', 'Tarik bola ke dada saat tertangkap']), t('Saat bermain, jangan curang dan terimalah jika kalah. Itu namanya sportif.', 'Sportif')],
        soal: [['Saat menangkap bola, mata kita harus melihat…', 'bola', 'langit', 'sepatu', 'teman lain'], ['Sikap sportif saat kalah adalah…', 'mengucapkan selamat kepada lawan', 'marah-marah', 'menangis dan pulang', 'merusak bola']] },
      { id: 'hidup-bersih', judul: 'Hidup Bersih dan Sehat', ikon: '🧼', ringkasan: 'Cuci tangan, gosok gigi, makan bergizi, dan cukup tidur agar tubuh sehat.',
        bisa: ['Mempraktikkan cuci tangan yang benar', 'Menyebutkan kebiasaan hidup sehat'],
        langkah: [d('Kebiasaan sehat', ['🧼 Cuci tangan pakai sabun sebelum makan', '🪥 Gosok gigi pagi dan sebelum tidur', '🥦 Makan sayur dan buah', '😴 Tidur cukup', '💧 Minum air putih']), tp('Cuci tangan sambil bernyanyi "Selamat Ulang Tahun" dua kali (±20 detik).')],
        soal: [['Sebelum makan, kita harus…', 'cuci tangan pakai sabun', 'bermain tanah', 'menonton TV', 'tidur'], ['Gosok gigi sebaiknya dilakukan…', 'pagi dan sebelum tidur', 'seminggu sekali', 'hanya saat sakit gigi', 'tidak perlu'], ['Minuman paling sehat adalah…', 'air putih', 'minuman bersoda', 'sirup manis', 'kopi']] },
    ] },
  ],
};


// ===================================================================== BAHAN SOAL ACAK TAMBAHAN
// Setiap pelajaran minimal 200 variasi soal: pernyataan benar/salah (P) dan tabel pasangan (T).
const P = (topik, benar, salah) => ({ jenis: 'pernyataan', topik, benar, salah });
const T = (baris, tanyaB, tanyaA) => ({ jenis: 'tabel', baris, tanyaB, ...(tanyaA ? { tanyaA } : {}) });
const BILANGAN = [['1', 'satu'], ['2', 'dua'], ['3', 'tiga'], ['4', 'empat'], ['5', 'lima'], ['6', 'enam'], ['7', 'tujuh'], ['8', 'delapan'], ['9', 'sembilan'], ['10', 'sepuluh']];
const TAMBAHAN = {
  'memperkenalkan-diri': [
    P('berkenalan', ['Saat berkenalan, kita menyebutkan nama.', 'Kita tersenyum saat berkenalan.', 'Kita menatap mata teman saat berbicara.', 'Kita berkata "terima kasih" saat dibantu.', 'Kita berkata "maaf" saat berbuat salah.', 'Kita menyapa guru dengan sopan.', 'Kita boleh menyebutkan hobi saat berkenalan.', 'Kita mendengarkan teman yang sedang berbicara.'],
      ['Saat berkenalan, kita berteriak keras.', 'Kita memalingkan muka saat diajak bicara.', 'Kita mengejek nama teman baru.', 'Kita diam saja saat ditanya nama.', 'Kita memotong pembicaraan teman.', 'Kita tidak perlu berterima kasih.', 'Kita menyapa guru sambil berlari pergi.', 'Kita marah saat diajak berkenalan.']),
    T([['Selamat pagi', 'bertemu orang di pagi hari'], ['Terima kasih', 'mendapat bantuan atau hadiah'], ['Maaf', 'berbuat salah'], ['Tolong', 'meminta bantuan'], ['Permisi', 'lewat di depan orang'], ['Selamat tidur', 'akan tidur malam'], ['Sampai jumpa', 'berpisah dengan teman']],
      ['Kata "{a}" diucapkan saat…', 'Kapan kita mengucapkan "{a}"?'], ['Saat {b}, kita mengucapkan…', 'Kata yang tepat saat {b} adalah…']),
  ],
  'anggota-tubuh': [
    T([['mata', 'melihat'], ['telinga', 'mendengar'], ['hidung', 'mencium bau'], ['lidah', 'mengecap rasa'], ['kulit', 'merasakan panas dan dingin'], ['tangan', 'memegang'], ['kaki', 'berjalan'], ['gigi', 'mengunyah makanan']],
      ['Kegunaan {a} adalah untuk…', '{a} kita pakai untuk…'], ['Kita {b} dengan…', 'Bagian tubuh untuk {b} adalah…']),
    P('merawat tubuh', ['Mandi dua kali sehari.', 'Gosok gigi sebelum tidur.', 'Cuci tangan sebelum makan.', 'Potong kuku setiap minggu.', 'Membaca di tempat yang terang.', 'Membersihkan telinga dengan hati-hati.', 'Memakai sandal saat keluar rumah.'],
      ['Mengorek telinga dengan pensil.', 'Membaca di tempat yang gelap.', 'Jarang mandi.', 'Makan tanpa cuci tangan.', 'Tidak pernah gosok gigi.', 'Menggigit kuku.', 'Mengucek mata dengan tangan kotor.']),
  ],
  'huruf-vokal': [
    P('huruf vokal', ['A adalah huruf vokal.', 'I adalah huruf vokal.', 'U adalah huruf vokal.', 'E adalah huruf vokal.', 'O adalah huruf vokal.', 'Ada lima huruf vokal.', 'Kata "ikan" diawali huruf vokal.', 'Kata "ular" diawali huruf vokal.'],
      ['B adalah huruf vokal.', 'K adalah huruf vokal.', 'Ada sepuluh huruf vokal.', 'Kata "bola" diawali huruf vokal.', 'M adalah huruf vokal.', 'Kata "sapi" diawali huruf vokal.', 'S adalah huruf vokal.', 'Huruf vokal hanya ada dua.']),
    T([['ayam', 'A'], ['ikan', 'I'], ['ular', 'U'], ['elang', 'E'], ['ombak', 'O'], ['apel', 'A'], ['itik', 'I'], ['udang', 'U'], ['ember', 'E'], ['obat', 'O'], ['anggur', 'A'], ['ulat', 'U']],
      ['Kata "{a}" diawali huruf…', 'Huruf pertama kata "{a}" adalah…']),
  ],
  'suku-kata-b-m': [
    T([['b + a', 'ba'], ['b + i', 'bi'], ['b + u', 'bu'], ['b + e', 'be'], ['b + o', 'bo'], ['m + a', 'ma'], ['m + i', 'mi'], ['m + u', 'mu'], ['m + e', 'me'], ['m + o', 'mo']],
      ['{a} dibaca…', 'Gabungan {a} menjadi…'], ['Suku kata "{b}" berasal dari…']),
    T([['ba + ju', 'baju'], ['bu + ku', 'buku'], ['ma + ta', 'mata'], ['bo + la', 'bola'], ['ma + du', 'madu'], ['mi + nu + man', 'minuman'], ['bu + mi', 'bumi'], ['ma + ma', 'mama'], ['bi + bi', 'bibi'], ['me + ja', 'meja']],
      ['{a} dibaca…', 'Jika digabung, {a} menjadi kata…']),
  ],
  'suku-kata-k-s-t': [
    T([['sa + pi', 'sapi'], ['ku + da', 'kuda'], ['to + pi', 'topi'], ['ka + ki', 'kaki'], ['su + su', 'susu'], ['ta + li', 'tali'], ['ki + ta', 'kita'], ['so + to', 'soto'], ['ka + tak', 'katak'], ['ti + kus', 'tikus']],
      ['{a} dibaca…', 'Jika digabung, {a} menjadi kata…'], ['Kata "{b}" terdiri dari suku kata…']),
  ],
  'huruf-kapital-titik': [
    P('penulisan kalimat', ['Kalimat diawali huruf kapital.', 'Kalimat berita diakhiri tanda titik.', 'Nama orang diawali huruf kapital.', 'Nama kota diawali huruf kapital.', 'Nama hari diawali huruf kapital.', 'Kata "Budi" ditulis dengan B besar.', 'Kata "Jakarta" ditulis dengan J besar.', 'Huruf kapital disebut juga huruf besar.'],
      ['Kalimat diawali huruf kecil.', 'Nama orang ditulis dengan huruf kecil semua.', 'Kalimat berita diakhiri tanda tanya.', 'Nama hari tidak perlu huruf kapital.', 'Tanda titik ditaruh di awal kalimat.', 'Kata "jakarta" sudah benar ditulis kecil.', 'Huruf kapital disebut huruf kecil.', 'Kalimat tidak perlu tanda baca.']),
    T([['Ani makan roti.', 'benar'], ['ani makan roti.', 'salah: awal kalimat harus kapital'], ['Ani makan roti', 'salah: kurang tanda titik'], ['Ayah pergi ke bandung.', 'salah: nama kota harus kapital'], ['Ayah pergi ke Bandung.', 'benar'], ['adik tidur.', 'salah: awal kalimat harus kapital'], ['Hari ini hari Senin.', 'benar'], ['Hari ini hari senin.', 'salah: nama hari harus kapital']],
      ['Penulisan "{a}" itu…']),
  ],
  'tanda-tanya-seru': [
    T([['Siapa namamu', '?'], ['Di mana rumahmu', '?'], ['Kapan kamu datang', '?'], ['Apa warna kesukaanmu', '?'], ['Ayo kita belajar', '!'], ['Tolong tutup pintunya', '!'], ['Ayo bermain bola', '!'], ['Adik minum susu', '.'], ['Ibu memasak di dapur', '.'], ['Mengapa kamu sedih', '?'], ['Jangan buang sampah sembarangan', '!'], ['Ayah membaca koran', '.']],
      ['Kalimat "{a}" sebaiknya diakhiri tanda…', 'Tanda baca yang tepat untuk "{a}" adalah…']),
    P('tanda baca', ['Tanda tanya dipakai untuk kalimat bertanya.', 'Tanda seru dipakai untuk ajakan atau perintah.', 'Tanda titik dipakai untuk kalimat berita.', '"Siapa" adalah kata tanya.', '"Di mana" adalah kata tanya.', '"Kapan" adalah kata tanya.'],
      ['Tanda tanya dipakai untuk kalimat berita.', 'Tanda seru dipakai untuk bertanya.', '"Ayo" adalah kata tanya.', 'Kalimat tanya diakhiri tanda titik.', '"Meja" adalah kata tanya.', 'Tanda titik dipakai untuk bertanya.']),
  ],
  'anggota-keluarga': [
    T([['ayah', 'orang tua laki-laki'], ['ibu', 'orang tua perempuan'], ['kakak', 'saudara yang lebih tua'], ['adik', 'saudara yang lebih muda'], ['kakek', 'ayah dari ayah atau ibu'], ['nenek', 'ibu dari ayah atau ibu'], ['paman', 'saudara laki-laki ayah atau ibu'], ['bibi', 'saudara perempuan ayah atau ibu'], ['sepupu', 'anak dari paman atau bibi']],
      ['{a} adalah…', 'Siapakah {a} itu?'], ['{b} disebut…', 'Sebutan untuk {b} adalah…']),
    P('keluarga', ['Ayah dan ibu adalah orang tua kita.', 'Kita harus sayang kepada keluarga.', 'Kita membantu orang tua di rumah.', 'Kakek dan nenek perlu kita hormati.', 'Kakak dan adik harus rukun.', 'Kita berpamitan sebelum pergi.'],
      ['Kita boleh membentak orang tua.', 'Kakak dan adik harus selalu bertengkar.', 'Kita tidak perlu membantu di rumah.', 'Kakek dan nenek boleh diejek.', 'Pergi tanpa pamit itu baik.', 'Keluarga tidak perlu disayangi.']),
  ],
  'kegiatan-di-rumah': [
    T([['bangun tidur', 'pagi'], ['sarapan', 'pagi'], ['berangkat sekolah', 'pagi'], ['makan siang', 'siang'], ['tidur siang', 'siang'], ['mandi sore', 'sore'], ['makan malam', 'malam'], ['tidur malam', 'malam']],
      ['Kegiatan "{a}" biasanya dilakukan pada…', 'Kapan kita biasanya {a}?']),
    P('kebiasaan baik di rumah', ['Merapikan tempat tidur setelah bangun.', 'Sarapan sebelum berangkat sekolah.', 'Menaruh sepatu di raknya.', 'Membantu ibu menyapu.', 'Belajar sebelum tidur.', 'Gosok gigi sebelum tidur.'],
      ['Tidur larut malam setiap hari.', 'Berangkat sekolah tanpa sarapan setiap hari.', 'Melempar sepatu sembarangan.', 'Tidak mau membantu orang tua.', 'Bermain gawai sampai tengah malam.', 'Tidur tanpa gosok gigi.']),
  ],
};
// Cerita: soal pemahaman bervariasi (siapa/apa/di mana) dibuat dari tabel tokoh & fakta cerita.
TAMBAHAN['cerita-kucing'] = [
  T([['Siapa pemilik Mimi?', 'Kiki'], ['Apa nama kucing Kiki?', 'Mimi'], ['Apa warna bulu Mimi?', 'putih'], ['Apa minuman kesukaan Mimi?', 'susu'], ['Kapan Kiki bermain dengan Mimi?', 'setiap sore'], ['Di mana Kiki bermain dengan Mimi?', 'di taman'], ['Bulu Mimi terasa…', 'lembut'], ['Mimi adalah seekor…', 'kucing']], ['Cerita "Kucing Kecil": {a}']),
  P('cerita "Kucing Kecil"', ['Kiki punya kucing.', 'Nama kucingnya Mimi.', 'Bulu Mimi putih.', 'Mimi suka susu.', 'Kiki bermain di taman.', 'Mimi masih kecil.'], ['Nama kucingnya Kiki.', 'Bulu Mimi hitam.', 'Mimi suka kopi.', 'Kiki bermain di pasar.', 'Mimi adalah anjing.', 'Kiki bermain setiap pagi buta.']),
];
TAMBAHAN['cerita-hujan'] = [
  T([['Bagaimana cuaca hari itu?', 'hujan deras'], ['Apa yang dibawa Doni?', 'payung'], ['Siapa yang lupa membawa payung?', 'Rara'], ['Apa yang dilakukan Doni?', 'berbagi payung dengan Rara'], ['Apa yang diucapkan Rara?', 'terima kasih'], ['Ke mana Doni pergi?', 'ke sekolah'], ['Pesan cerita ini adalah…', 'suka menolong teman']], ['Cerita "Hari Hujan": {a}']),
  P('cerita "Hari Hujan"', ['Hari itu hujan deras.', 'Doni membawa payung.', 'Rara lupa membawa payung.', 'Doni menolong Rara.', 'Rara berterima kasih.', 'Doni berangkat ke sekolah.'], ['Hari itu sangat panas.', 'Rara membawa dua payung.', 'Doni meninggalkan Rara.', 'Rara marah kepada Doni.', 'Doni pergi ke pasar.', 'Doni lupa membawa payung.']),
];
// Matematika
const ANGKA_BENDA = (maks) => BILANGAN.slice(0, maks);
TAMBAHAN['angka-1-5'] = [T(ANGKA_BENDA(5), ['Angka {a} dibaca…', 'Lambang {a} dibaca…'], ['Angka "{b}" ditulis…', 'Lambang bilangan "{b}" adalah…']), T([['🍎', '1'], ['🍎🍎', '2'], ['🍎🍎🍎', '3'], ['🍎🍎🍎🍎', '4'], ['🍎🍎🍎🍎🍎', '5'], ['⭐', '1'], ['⭐⭐', '2'], ['⭐⭐⭐', '3'], ['⭐⭐⭐⭐', '4'], ['⭐⭐⭐⭐⭐', '5']], ['Ada berapa? {a}', 'Hitung: {a}'])];
TAMBAHAN['angka-6-10'] = [T(BILANGAN, ['Angka {a} dibaca…', 'Lambang {a} dibaca…'], ['Angka "{b}" ditulis…', 'Lambang bilangan "{b}" adalah…'])];
TAMBAHAN['arti-penjumlahan'] = [P('penjumlahan', ['2 + 3 = 5', '4 + 4 = 8', '1 + 6 = 7', '5 + 5 = 10', '3 + 3 = 6', '0 + 7 = 7', '6 + 2 = 8', '1 + 1 = 2'], ['2 + 3 = 6', '4 + 4 = 7', '1 + 6 = 5', '5 + 5 = 9', '3 + 3 = 5', '0 + 7 = 0', '6 + 2 = 9', '1 + 1 = 3'])];
TAMBAHAN['arti-pengurangan'] = [P('pengurangan', ['5 − 2 = 3', '8 − 4 = 4', '7 − 1 = 6', '10 − 5 = 5', '6 − 6 = 0', '9 − 3 = 6', '4 − 0 = 4', '3 − 1 = 2'], ['5 − 2 = 4', '8 − 4 = 5', '7 − 1 = 8', '10 − 5 = 6', '6 − 6 = 1', '9 − 3 = 5', '4 − 0 = 0', '3 − 1 = 4'])];
TAMBAHAN['bangun-datar'] = [
  T([['jam dinding', 'lingkaran'], ['roda sepeda', 'lingkaran'], ['koin', 'lingkaran'], ['piring', 'lingkaran'], ['penggaris segitiga', 'segitiga'], ['segitiga pengaman mobil', 'segitiga'], ['ubin lantai', 'persegi'], ['papan catur', 'persegi'], ['sapu tangan', 'persegi'], ['papan tulis', 'persegi panjang'], ['pintu', 'persegi panjang'], ['buku tulis', 'persegi panjang'], ['layar TV', 'persegi panjang']],
    ['Bentuk permukaan {a} adalah…', '{a} berbentuk…']),
  P('bangun datar', ['Lingkaran tidak punya sudut.', 'Segitiga punya 3 sisi.', 'Persegi punya 4 sisi sama panjang.', 'Persegi panjang punya 4 sudut.', 'Segitiga punya 3 sudut.', 'Persegi punya 4 sudut.'], ['Lingkaran punya 4 sudut.', 'Segitiga punya 5 sisi.', 'Persegi punya 3 sisi.', 'Persegi panjang tidak punya sudut.', 'Segitiga punya 4 sudut.', 'Lingkaran punya 3 sisi lurus.']),
];
TAMBAHAN['bangun-ruang'] = [T([['dadu', 'kubus'], ['kotak kubus rubik', 'kubus'], ['kardus', 'balok'], ['lemari', 'balok'], ['batu bata', 'balok'], ['kotak pensil', 'balok'], ['kaleng susu', 'tabung'], ['pipa paralon', 'tabung'], ['drum', 'tabung'], ['bola sepak', 'bola'], ['kelereng', 'bola'], ['jeruk', 'bola']], ['Bentuk {a} seperti bangun…', '{a} berbentuk…'])];
TAMBAHAN['puluhan'] = [T([['10', 'sepuluh'], ['20', 'dua puluh'], ['30', 'tiga puluh'], ['40', 'empat puluh'], ['50', 'lima puluh'], ['60', 'enam puluh'], ['70', 'tujuh puluh'], ['80', 'delapan puluh'], ['90', 'sembilan puluh'], ['100', 'seratus']], ['Bilangan {a} dibaca…'], ['"{b}" ditulis…'])];
TAMBAHAN['panjang-pendek'] = [
  T([['gajah atau semut', 'gajah'], ['sapi atau ayam', 'sapi'], ['kerbau atau kucing', 'kerbau'], ['meja atau pensil', 'meja'], ['karung beras atau bulu ayam', 'karung beras'], ['batu besar atau kertas', 'batu besar']], ['Mana yang lebih berat: {a}?']),
  T([['jerapah atau kelinci', 'jerapah'], ['penggaris atau penghapus', 'penggaris'], ['tiang listrik atau pensil', 'tiang listrik'], ['ular atau cacing kecil', 'ular'], ['kereta atau sepeda', 'kereta'], ['pohon kelapa atau rumput', 'pohon kelapa']], ['Mana yang lebih panjang/tinggi: {a}?']),
  P('mengukur', ['Jengkal tangan bisa untuk mengukur meja.', 'Langkah kaki bisa untuk mengukur kelas.', 'Timbangan untuk mengukur berat.', 'Gajah lebih berat dari kucing.', 'Penggaris untuk mengukur panjang.'], ['Jam untuk mengukur berat.', 'Gelas untuk mengukur panjang meja.', 'Semut lebih berat dari gajah.', 'Timbangan untuk mengukur waktu.', 'Pensil lebih panjang dari tiang listrik.']),
];
TAMBAHAN['waktu'] = [
  T([['Senin', 'Selasa'], ['Selasa', 'Rabu'], ['Rabu', 'Kamis'], ['Kamis', 'Jumat'], ['Jumat', 'Sabtu'], ['Sabtu', 'Minggu'], ['Minggu', 'Senin']], ['Hari sesudah {a} adalah…'], ['Hari sebelum {b} adalah…']),
  T([['1', '1.00'], ['2', '2.00'], ['3', '3.00'], ['4', '4.00'], ['5', '5.00'], ['6', '6.00'], ['7', '7.00'], ['8', '8.00'], ['9', '9.00'], ['10', '10.00'], ['11', '11.00'], ['12', '12.00']], ['Jarum pendek di angka {a}, jarum panjang di angka 12. Pukul berapa?']),
];
// Pancasila
TAMBAHAN['garuda'] = [P('Garuda Pancasila', ['Garuda Pancasila adalah lambang negara.', 'Semboyan Indonesia adalah Bhinneka Tunggal Ika.', 'Bhinneka Tunggal Ika artinya berbeda-beda tetapi tetap satu.', 'Di dada Garuda ada perisai.', 'Garuda mencengkeram pita bertuliskan semboyan.', 'Perisai Garuda berisi lima simbol.', 'Garuda Pancasila dipasang di kelas.'],
  ['Lambang negara Indonesia adalah harimau.', 'Bhinneka Tunggal Ika artinya semua harus sama.', 'Di dada Garuda ada bintang saja.', 'Perisai Garuda berisi tiga simbol.', 'Garuda memegang bendera.', 'Semboyan Indonesia adalah Tut Wuri Handayani.', 'Garuda Pancasila adalah burung merpati.'])];
TAMBAHAN['lima-simbol'] = [T([['bintang', 'sila pertama'], ['rantai', 'sila kedua'], ['pohon beringin', 'sila ketiga'], ['kepala banteng', 'sila keempat'], ['padi dan kapas', 'sila kelima']], ['Simbol {a} melambangkan…', '{a} adalah simbol…'], ['Simbol untuk {b} adalah…', 'Lambang {b} berupa…']),
  P('simbol Pancasila', ['Bintang adalah simbol sila pertama.', 'Rantai adalah simbol sila kedua.', 'Pohon beringin adalah simbol sila ketiga.', 'Kepala banteng adalah simbol sila keempat.', 'Padi dan kapas adalah simbol sila kelima.', 'Pancasila punya lima sila.'], ['Bintang adalah simbol sila kelima.', 'Rantai adalah simbol sila pertama.', 'Pohon beringin adalah simbol sila kedua.', 'Padi dan kapas adalah simbol sila ketiga.', 'Kepala banteng adalah simbol sila pertama.', 'Pancasila punya tiga sila.'])];
const SIKAP = (topik, baik, buruk) => [P(topik, baik, buruk), T([...baik.map((x) => [x, 'sikap yang baik']), ...buruk.map((x) => [x, 'sikap yang tidak baik'])], ['"{a}" termasuk…'])];
TAMBAHAN['aturan-rumah'] = SIKAP('aturan di rumah', ['Merapikan tempat tidur sendiri.', 'Menaruh mainan di tempatnya.', 'Makan bersama keluarga.', 'Tidur tepat waktu.', 'Meminta izin sebelum keluar rumah.', 'Mematikan lampu yang tidak dipakai.', 'Membantu mencuci piring.'], ['Mencoret-coret dinding rumah.', 'Pulang terlambat tanpa kabar.', 'Membiarkan mainan berserakan.', 'Bermain gawai saat makan.', 'Membanting pintu.', 'Membiarkan keran air menyala.', 'Tidur sangat larut malam.']);
TAMBAHAN['aturan-sekolah'] = SIKAP('aturan di sekolah', ['Datang tepat waktu.', 'Memakai seragam rapi.', 'Mengangkat tangan sebelum bertanya.', 'Antre saat membeli jajan.', 'Membuang sampah di tempat sampah.', 'Mendengarkan guru menjelaskan.', 'Ikut piket kelas.'], ['Mencontek saat ulangan.', 'Berlari-lari di dalam kelas.', 'Mencoret meja kelas.', 'Menyerobot antrean.', 'Berbicara saat guru menjelaskan.', 'Bolos sekolah.', 'Membuang sampah ke laci.']);
TAMBAHAN['identitas-diri'] = [P('identitas diri', ['Nama adalah identitas diri.', 'Alamat rumah adalah identitas diri.', 'Tanggal lahir adalah identitas diri.', 'Setiap anak itu istimewa.', 'Kita harus menghargai perbedaan teman.', 'Kita perlu hafal alamat rumah.'], ['Warna mobil tetangga adalah identitas diri kita.', 'Semua anak harus sama persis.', 'Teman yang berbeda boleh diejek.', 'Kita tidak perlu tahu nama orang tua.', 'Alamat rumah tidak penting.', 'Rambut keriting itu jelek.']),
  T([['nama', 'Budi Santoso'], ['tanggal lahir', '12 Mei 2019'], ['alamat', 'Jalan Melati No. 5'], ['nama ayah', 'Pak Santoso'], ['nama ibu', 'Bu Ani'], ['hobi', 'menggambar']], ['Kartu identitas Budi. Isian "{a}" adalah…'])];
TAMBAHAN['keberagaman'] = SIKAP('keberagaman', ['Berteman dengan semua anak.', 'Menghormati teman yang sedang beribadah.', 'Mau mencoba makanan khas daerah lain.', 'Mendengarkan teman yang berbahasa daerah lain.', 'Bermain bersama tanpa memilih-milih.', 'Menghargai pendapat teman.'], ['Mengejek logat bahasa teman.', 'Hanya mau berteman dengan yang sama.', 'Mengganggu teman yang beribadah.', 'Menertawakan pakaian adat teman.', 'Memaksa teman mengikuti kebiasaan kita.', 'Menjauhi teman dari daerah lain.']);
TAMBAHAN['bekerja-sama'] = SIKAP('gotong royong', ['Piket kelas bersama.', 'Kerja bakti membersihkan lingkungan.', 'Membersihkan rumah bersama keluarga.', 'Membantu teman membawa barang berat.', 'Mengerjakan tugas kelompok bersama.', 'Menanam pohon bersama warga.'], ['Membiarkan teman piket sendirian.', 'Pulang saat kerja bakti dimulai.', 'Hanya menonton teman bekerja.', 'Tidak mau ikut tugas kelompok.', 'Merusak hasil kerja teman.', 'Menyuruh orang lain bekerja sendiri.']);
TAMBAHAN['menjaga-lingkungan'] = SIKAP('menjaga lingkungan', ['Membuang sampah pada tempatnya.', 'Menyiram tanaman.', 'Mematikan keran air setelah dipakai.', 'Mematikan lampu saat siang.', 'Memilah sampah plastik dan daun.', 'Membawa botol minum sendiri.'], ['Membuang sampah ke sungai.', 'Mencoret-coret dinding.', 'Memetik bunga di taman umum.', 'Membiarkan air terbuang.', 'Membakar sampah plastik.', 'Menginjak tanaman di taman.']);
// Seni Rupa
TAMBAHAN['macam-garis'] = [T([['ombak laut', 'bergelombang'], ['petir', 'zig-zag'], ['tiang bendera', 'lurus'], ['pelangi', 'lengkung'], ['gigi gergaji', 'zig-zag'], ['rambut keriting', 'bergelombang'], ['penggaris', 'lurus'], ['bulan sabit', 'lengkung'], ['ular berjalan', 'bergelombang']], ['Garis yang cocok untuk menggambar {a} adalah garis…']),
  P('garis', ['Garis lurus tidak berbelok.', 'Garis zig-zag berbentuk patah-patah.', 'Garis lengkung berbentuk melengkung.', 'Gambar dibuat dari garis.', 'Ombak cocok digambar dengan garis bergelombang.'], ['Garis lurus berbentuk bergelombang.', 'Garis zig-zag berbentuk melingkar.', 'Gambar tidak memakai garis.', 'Petir digambar dengan garis lengkung saja.', 'Garis lengkung sama dengan garis lurus.'])];
TAMBAHAN['warna'] = [T([['merah + kuning', 'oranye'], ['kuning + biru', 'hijau'], ['merah + biru', 'ungu'], ['merah + putih', 'merah muda'], ['hitam + putih', 'abu-abu']], ['{a} menjadi warna…', 'Campuran {a} menghasilkan…']),
  T([['langit cerah', 'biru'], ['daun segar', 'hijau'], ['pisang matang', 'kuning'], ['tomat matang', 'merah'], ['awan', 'putih'], ['batang pohon', 'cokelat'], ['wortel', 'oranye'], ['terong', 'ungu']], ['Warna yang cocok untuk {a} adalah…']),
  P('warna', ['Merah adalah warna pokok.', 'Kuning adalah warna pokok.', 'Biru adalah warna pokok.', 'Hijau adalah warna campuran.', 'Ungu adalah warna campuran.', 'Oranye adalah warna campuran.'], ['Hijau adalah warna pokok.', 'Ungu adalah warna pokok.', 'Merah adalah warna campuran.', 'Biru adalah warna campuran.', 'Oranye adalah warna pokok.', 'Kuning dan biru menjadi merah.'])];
TAMBAHAN['kolase'] = [P('kolase', ['Kolase dibuat dengan menempel potongan bahan.', 'Daun kering bisa untuk kolase.', 'Kertas warna bisa untuk kolase.', 'Biji-bijian bisa untuk kolase.', 'Kolase memerlukan lem.', 'Gunting dipakai dengan hati-hati.'], ['Kolase dibuat dengan menyanyi.', 'Pecahan kaca aman untuk kolase.', 'Kolase tidak perlu lem.', 'Gunting boleh dipakai untuk bercanda.', 'Kolase hanya bisa dari cat.', 'Paku adalah bahan kolase anak.']),
  T([['menggambar pola', 'langkah pertama'], ['menyobek kertas warna', 'langkah kedua'], ['mengoles lem', 'langkah ketiga'], ['menempel sobekan kertas', 'langkah keempat']], ['Dalam membuat kolase, "{a}" adalah…'], ['Dalam membuat kolase, {b} adalah…'])];
TAMBAHAN['tiga-dimensi'] = [T([['patung', 'tiga dimensi'], ['vas bunga', 'tiga dimensi'], ['bentuk plastisin', 'tiga dimensi'], ['mainan tanah liat', 'tiga dimensi'], ['gambar di buku', 'dua dimensi'], ['lukisan', 'dua dimensi'], ['foto', 'dua dimensi'], ['gambar di papan tulis', 'dua dimensi']], ['{a} termasuk karya…']),
  P('karya tiga dimensi', ['Karya tiga dimensi bisa dilihat dari segala arah.', 'Plastisin bisa dibentuk dengan dipijat.', 'Patung termasuk karya tiga dimensi.', 'Karya tiga dimensi punya tinggi.'], ['Lukisan termasuk karya tiga dimensi.', 'Plastisin dibentuk dengan dibakar.', 'Foto adalah karya tiga dimensi.', 'Karya tiga dimensi tidak bisa dipegang.'])];
// PJOK
const GERAK = [['berjalan', 'lokomotor (berpindah tempat)'], ['berlari', 'lokomotor (berpindah tempat)'], ['melompat', 'lokomotor (berpindah tempat)'], ['meloncat', 'lokomotor (berpindah tempat)'], ['merangkak', 'lokomotor (berpindah tempat)'], ['membungkuk', 'non-lokomotor (di tempat)'], ['memutar pinggang', 'non-lokomotor (di tempat)'], ['mengayun lengan', 'non-lokomotor (di tempat)'], ['menekuk lutut', 'non-lokomotor (di tempat)'], ['menoleh', 'non-lokomotor (di tempat)'], ['melempar bola', 'manipulatif (memakai alat)'], ['menangkap bola', 'manipulatif (memakai alat)'], ['menendang bola', 'manipulatif (memakai alat)'], ['memantulkan bola', 'manipulatif (memakai alat)']];
TAMBAHAN['lokomotor'] = [T(GERAK, ['Gerak {a} termasuk gerak…']), P('gerak dan olahraga', ['Pemanasan dilakukan sebelum olahraga.', 'Berlari termasuk gerak berpindah tempat.', 'Melompat memakai tumpuan satu kaki.', 'Meloncat memakai tumpuan dua kaki.', 'Olahraga membuat tubuh sehat.'], ['Pemanasan tidak perlu dilakukan.', 'Berlari termasuk gerak di tempat.', 'Olahraga membuat tubuh sakit.', 'Berjalan tidak berpindah tempat.', 'Lebih baik olahraga tanpa minum seharian.'])];
TAMBAHAN['non-lokomotor'] = [T(GERAK, ['Gerak {a} termasuk gerak…'])];
TAMBAHAN['lempar-tangkap'] = [T(GERAK, ['Gerak {a} termasuk gerak…']), SIKAP('bermain sportif', ['Mengucapkan selamat kepada lawan yang menang.', 'Bermain sesuai aturan.', 'Bergantian memakai bola.', 'Menolong teman yang jatuh.', 'Menerima kekalahan dengan lapang.'], ['Curang saat bermain.', 'Marah-marah saat kalah.', 'Merebut bola dari teman.', 'Mengejek teman yang kalah.', 'Merusak alat permainan.'])[0]];
TAMBAHAN['hidup-bersih'] = SIKAP('hidup bersih dan sehat', ['Cuci tangan pakai sabun sebelum makan.', 'Gosok gigi pagi dan sebelum tidur.', 'Makan sayur dan buah.', 'Minum air putih yang cukup.', 'Tidur cukup setiap malam.', 'Mandi dua kali sehari.', 'Memotong kuku yang panjang.'], ['Jajan sembarangan di pinggir jalan.', 'Jarang mandi.', 'Makan permen sebelum tidur tanpa gosok gigi.', 'Minum minuman bersoda setiap hari.', 'Tidur sangat larut malam.', 'Makan tanpa cuci tangan.', 'Membiarkan kuku panjang dan kotor.']);


// Bahan tambahan agar setiap pelajaran ≥ 200 variasi.
const P_GERAK = P('gerak tubuh', ['Berjalan termasuk gerak lokomotor.', 'Berlari termasuk gerak lokomotor.', 'Merangkak termasuk gerak lokomotor.', 'Membungkuk termasuk gerak non-lokomotor.', 'Memutar pinggang dilakukan di tempat.', 'Menoleh dilakukan di tempat.', 'Menendang bola termasuk gerak manipulatif.', 'Gerak manipulatif memakai alat seperti bola.', 'Meloncat memakai tumpuan dua kaki.'],
  ['Berjalan termasuk gerak di tempat.', 'Membungkuk membuat kita berpindah tempat.', 'Menendang bola termasuk gerak non-lokomotor.', 'Merangkak dilakukan tanpa berpindah tempat.', 'Gerak manipulatif tidak memakai alat.', 'Menoleh termasuk gerak lokomotor.', 'Meloncat memakai tumpuan satu tangan.', 'Berlari termasuk gerak manipulatif.', 'Memutar pinggang membuat kita berpindah tempat.']);
GERAK.push(['berjingkat', 'lokomotor (berpindah tempat)'], ['berlari zig-zag', 'lokomotor (berpindah tempat)'], ['meregangkan tangan', 'non-lokomotor (di tempat)'], ['mengangguk', 'non-lokomotor (di tempat)'], ['memukul bola kasti', 'manipulatif (memakai alat)'], ['menggiring bola', 'manipulatif (memakai alat)']);
TAMBAHAN['lokomotor'].push(P_GERAK);
TAMBAHAN['non-lokomotor'].push(P_GERAK, T([['membungkuk', 'badan condong ke depan'], ['memutar pinggang', 'pinggang berputar ke kiri dan kanan'], ['mengayun lengan', 'lengan bergerak maju-mundur'], ['menekuk lutut', 'lutut dilipat lalu diluruskan'], ['menoleh', 'kepala bergerak ke kiri dan kanan'], ['meliukkan badan', 'badan melengkung ke samping']], ['Gerak "{a}" dilakukan dengan cara…'], ['Gerakan "{b}" disebut…']));
TAMBAHAN['lempar-tangkap'].push(P_GERAK, T([['menangkap bola', 'lihat bola dan buka kedua telapak tangan'], ['melempar bola ke teman', 'ayunkan lengan ke arah teman'], ['menendang bola', 'kaki mengayun mengenai bola'], ['memantulkan bola', 'dorong bola ke lantai dengan telapak tangan'], ['menggiring bola', 'dorong bola pelan-pelan dengan kaki sambil berjalan']], ['Cara {a} yang benar adalah…'], ['"{b}" adalah cara…']));
TAMBAHAN['bangun-ruang'].push(P('bangun ruang', ['Dadu berbentuk kubus.', 'Kardus berbentuk balok.', 'Kaleng susu berbentuk tabung.', 'Bola sepak berbentuk bola.', 'Bangun ruang bisa dipegang.', 'Kubus punya 6 sisi sama besar.', 'Bola tidak punya sudut.', 'Tabung bisa menggelinding.'], ['Dadu berbentuk tabung.', 'Kaleng susu berbentuk kubus.', 'Bola punya banyak sudut tajam.', 'Lemari berbentuk bola.', 'Kubus punya 3 sisi.', 'Kelereng berbentuk balok.', 'Bangun ruang tidak bisa dipegang.', 'Batu bata berbentuk bola.']),
  T([['kubus', 'semua sisinya persegi sama besar'], ['balok', 'sisinya persegi panjang'], ['tabung', 'alas dan tutupnya lingkaran'], ['bola', 'bulat tanpa sudut'], ['kerucut', 'alasnya lingkaran dan ujungnya runcing'], ['limas', 'alasnya segi empat dan ujungnya runcing']], ['Ciri bangun {a} adalah…'], ['Bangun yang {b} adalah…']));
TAMBAHAN['macam-garis'].push(T([['garis lurus', '—'], ['garis lengkung', '⌒'], ['garis bergelombang', '〰️'], ['garis zig-zag', '⚡'], ['garis putus-putus', '- - -'], ['garis titik-titik', '· · ·']], ['Bentuk {a} adalah…'], ['Garis "{b}" disebut…']),
  T([['tiang listrik', 'lurus'], ['senyum', 'lengkung'], ['sungai berkelok', 'bergelombang'], ['tepi meja', 'lurus'], ['pinggiran piring', 'lengkung'], ['pagar runcing', 'zig-zag']], ['Garis untuk menggambar {a} adalah garis…']));
TAMBAHAN['tiga-dimensi'].push(T([['plastisin', 'dipijat, digulung, dan dibentuk'], ['tanah liat', 'dibentuk lalu dikeringkan'], ['kertas lipat', 'dilipat menjadi bentuk (origami)'], ['kardus bekas', 'digunting dan ditempel menjadi mainan'], ['botol plastik bekas', 'dihias menjadi pot bunga']], ['Bahan {a} dapat dibuat karya dengan cara…'], ['Bahan yang {b} adalah…']),
  P('karya dua dan tiga dimensi', ['Gambar di kertas adalah karya dua dimensi.', 'Karya dua dimensi punya panjang dan lebar.', 'Karya tiga dimensi punya panjang, lebar, dan tinggi.', 'Origami adalah karya tiga dimensi dari kertas.', 'Patung bisa dibuat dari tanah liat.', 'Barang bekas bisa dibuat karya tiga dimensi.'], ['Gambar di kertas adalah karya tiga dimensi.', 'Karya tiga dimensi tidak punya tinggi.', 'Origami dibuat dari batu.', 'Patung hanya bisa dibuat dari kertas tipis.', 'Barang bekas tidak bisa dibuat karya.', 'Lukisan bisa dilihat dari belakang.']));

for (const m of [bahasaIndonesia, matematika, pancasila, seniRupa, pjok])
  for (const b of m.bab) for (const p of b.pelajaran) if (TAMBAHAN[p.id]) p.resep = [...(p.resep ?? []), ...TAMBAHAN[p.id]];

export default {
  dir: '03-sd/01-kelas-1',
  info: { nama: 'Kelas 1', ikon: '1️⃣', keterangan: 'Fase A · Membaca, menulis, berhitung, dan mengenal diri' },
  bank: { kata: bankSD.kata, benda: bankSD.benda, nama: bankSD.nama, barang: bankSD.barang, kalimat: bankSD.kalimat },
  permainan: permainanSD,
  mapel: [bahasaIndonesia, matematika, pancasila, seniRupa, pjok],
};
