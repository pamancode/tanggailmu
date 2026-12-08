// SD KELAS 3 (Fase B Kurikulum Merdeka, awal) — Semester 1 & 2.
// Mapel: Bahasa Indonesia, Matematika, IPAS, Pendidikan Pancasila, Seni Rupa, PJOK, Bahasa Inggris.
import { bankDasar, permainanSD, t, c, d, tp, kl, nt, en, P, T, TA, SIKAP } from './_alat.mjs';

// ===================================================================== BAHASA INDONESIA
const BAKU = [['apotek', 'apotik'], ['aktivitas', 'aktifitas'], ['jadwal', 'jadual'], ['nasihat', 'nasehat'], ['izin', 'ijin'], ['karier', 'karir'], ['kualitas', 'kwalitas'], ['risiko', 'resiko'], ['sistem', 'sistim'], ['telur', 'telor'], ['silakan', 'silahkan'], ['cabai', 'cabe'], ['praktik', 'praktek'], ['zaman', 'jaman'], ['Februari', 'Pebruari'], ['hakikat', 'hakekat']];
const bahasaIndonesia = {
  id: 'bahasa-indonesia', nama: 'Bahasa Indonesia', ikon: '📖', warna: '#ef4444', ket: 'Ide pokok, kata baku, imbuhan, kata depan, teks petunjuk, dan dongeng',
  bab: [
    { s: 1, id: 'membaca-paham', nama: 'Membaca Pemahaman', ikon: '🔎', pelajaran: [
      { id: 'ide-pokok', judul: 'Menemukan Ide Pokok Paragraf', ikon: '💡', ringkasan: 'Ide pokok adalah gagasan utama paragraf, biasanya ada di kalimat pertama atau terakhir.',
        bisa: ['Menemukan kalimat utama paragraf', 'Menyebutkan ide pokok dengan kalimat sendiri'],
        langkah: [t('Paragraf adalah kumpulan kalimat tentang satu hal. Hal utama itu disebut ide pokok, dan kalimat yang memuatnya disebut kalimat utama.', 'Ide pokok'),
          c('Contoh paragraf', 'Kucing adalah hewan peliharaan yang lucu. Bulunya lembut. Kucing suka bermain bola benang. Kucing juga suka tidur di tempat yang hangat.\n\nIde pokok: kucing hewan peliharaan yang lucu (kalimat pertama).'),
          tp('Tanyakan: paragraf ini terutama membicarakan apa? Kalimat lain biasanya menjelaskan kalimat utama.')],
        soal: [['Kalimat utama yang terletak di awal paragraf disebut paragraf…', 'deduktif', 'induktif', 'campuran', 'puisi']],
        resep: [T([['Pantai Kuta sangat indah. Pasirnya putih. Ombaknya cocok untuk berselancar. Banyak wisatawan datang setiap hari.', 'Pantai Kuta sangat indah'], ['Ibu bangun paling pagi. Ibu memasak sarapan. Setelah itu ibu menyapu halaman. Ibu memang rajin bekerja.', 'Ibu rajin bekerja'], ['Sayur bermanfaat bagi tubuh. Sayur mengandung vitamin. Sayur juga membantu pencernaan.', 'sayur bermanfaat bagi tubuh'], ['Sekolahku bersih dan rapi. Halamannya disapu setiap pagi. Tempat sampah ada di setiap kelas.', 'sekolahku bersih dan rapi'], ['Hari Minggu kami bergotong royong. Bapak-bapak membersihkan selokan. Ibu-ibu menyiapkan makanan. Anak-anak memungut sampah.', 'warga bergotong royong pada hari Minggu'], ['Ayam berkokok di pagi hari. Ayam bertelur. Ayam adalah unggas yang banyak dipelihara.', 'ayam unggas yang banyak dipelihara'], ['Perpustakaan sekolah kami nyaman. Ruangannya sejuk. Bukunya tersusun rapi di rak.', 'perpustakaan sekolah yang nyaman'], ['Olahraga membuat tubuh sehat. Jantung menjadi kuat. Badan terasa segar dan tidur lebih nyenyak.', 'olahraga membuat tubuh sehat'], ['Pak Budi seorang petani. Setiap pagi ia pergi ke sawah. Ia menanam padi dan menyiram sayuran.', 'Pak Budi seorang petani'], ['Hujan turun sangat deras. Jalan-jalan tergenang air. Anak-anak memakai jas hujan ke sekolah.', 'hujan turun sangat deras']], ['Paragraf: "{a}" Ide pokoknya adalah…']),
          P('ide pokok', ['Setiap paragraf memiliki satu ide pokok.', 'Kalimat utama memuat ide pokok.', 'Kalimat penjelas menjelaskan kalimat utama.', 'Paragraf deduktif memiliki kalimat utama di awal.', 'Paragraf induktif memiliki kalimat utama di akhir.'], ['Satu paragraf harus memiliki lima ide pokok.', 'Kalimat penjelas selalu berada di judul.', 'Paragraf deduktif memiliki kalimat utama di akhir.', 'Ide pokok tidak berhubungan dengan isi paragraf.', 'Paragraf induktif memiliki kalimat utama di awal.'])] },
      { id: 'kata-baku', judul: 'Kata Baku dan Tidak Baku', ikon: '📘', ringkasan: 'Kata baku adalah kata yang sesuai kaidah KBBI.',
        bisa: ['Membedakan kata baku dan tidak baku', 'Memakai kata baku dalam tulisan resmi'],
        langkah: [t('Kata baku adalah kata yang penulisannya sesuai Kamus Besar Bahasa Indonesia (KBBI). Kata baku dipakai dalam tulisan resmi seperti surat dan laporan.', 'Kata baku'), d('Contoh (baku – tidak baku)', BAKU.slice(0, 8).map(([a, b]) => `${a} – ${b}`))],
        soal: [['Kata baku yang benar adalah…', 'apotek', 'apotik', 'apothek', 'apotiek']],
        resep: [T(BAKU, ['Kata "{a}" adalah bentuk baku. Bentuk tidak bakunya adalah…'], ['Bentuk baku dari kata "{b}" adalah…']),
          P('kata baku', BAKU.slice(0, 8).map(([a]) => `"${a}" adalah kata baku.`), BAKU.slice(0, 8).map(([, b]) => `"${b.split(' ')[0]}" adalah kata baku.`))] },
    ] },
    { s: 1, id: 'imbuhan', nama: 'Kata Berimbuhan', ikon: '🧩', pelajaran: [
      { id: 'awalan-me-ber', judul: 'Awalan me- dan ber-', ikon: '➕', ringkasan: 'Awalan me- dan ber- membentuk kata kerja: baca → membaca, main → bermain.',
        bisa: ['Membentuk kata dengan awalan me- dan ber-', 'Memahami arti kata berimbuhan'],
        langkah: [d('Awalan me-', ['baca → membaca', 'tulis → menulis', 'sapu → menyapu', 'pukul → memukul', 'gambar → menggambar']), d('Awalan ber-', ['main → bermain', 'lari → berlari', 'sepeda → bersepeda', 'renang → berenang', 'ajar → belajar']), tp('Huruf awal k, p, t, s biasanya luluh: tulis → menulis, sapu → menyapu, pukul → memukul, kirim → mengirim.')],
        soal: [['Kata dasar "tulis" mendapat awalan me- menjadi…', 'menulis', 'metulis', 'mentulis', 'mengtulis']],
        resep: [T([['baca', 'membaca'], ['tulis', 'menulis'], ['sapu', 'menyapu'], ['pukul', 'memukul'], ['gambar', 'menggambar'], ['kirim', 'mengirim'], ['tanam', 'menanam'], ['siram', 'menyiram'], ['potong', 'memotong'], ['dengar', 'mendengar'], ['lihat', 'melihat'], ['cuci', 'mencuci']], ['Kata "{a}" diberi awalan me- menjadi…'], ['Kata dasar dari "{b}" adalah…']),
          T([['main', 'bermain'], ['lari', 'berlari'], ['sepeda', 'bersepeda'], ['renang', 'berenang'], ['ajar', 'belajar'], ['nyanyi', 'bernyanyi'], ['kerja', 'bekerja'], ['jalan', 'berjalan'], ['doa', 'berdoa'], ['cerita', 'bercerita']], ['Kata "{a}" diberi awalan ber- menjadi…'], ['Kata dasar dari "{b}" adalah…'])] },
    ] },
    { s: 1, id: 'dongeng', nama: 'Dongeng Nusantara', ikon: '🏰', pelajaran: [
      { id: 'timun-mas', judul: 'Dongeng: Timun Mas', ikon: '🥒', ringkasan: 'Dongeng dari Jawa Tengah tentang gadis pemberani yang lolos dari raksasa.',
        bisa: ['Menceritakan kembali isi dongeng', 'Menyebutkan tokoh, latar, dan amanat'],
        langkah: [kl('Mbok Srini mendapat biji timun dari raksasa, dengan janji anaknya kelak diserahkan.', '👵'), kl('Dari timun emas lahirlah bayi perempuan yang diberi nama Timun Mas.', '🥒'), kl('Saat Timun Mas remaja, raksasa datang menagih janji.', '👹'), kl('Mbok Srini memberi Timun Mas bekal: biji timun, jarum, garam, dan terasi.', '🎒'), kl('Biji timun menjadi ladang timun, jarum menjadi hutan bambu, garam menjadi lautan, dan terasi menjadi lumpur mendidih.', '🌊'), kl('Raksasa tenggelam di lumpur. Timun Mas pulang dan hidup bahagia bersama ibunya.', '🏡'),
          d('Unsur cerita', ['Tokoh: Timun Mas, Mbok Srini, raksasa', 'Latar: desa dan hutan', 'Amanat: berani, cerdik, dan sayang kepada orang tua'])],
        soal: [['Bekal terakhir yang dilemparkan Timun Mas adalah…', 'terasi', 'jarum', 'garam', 'biji timun']],
        resep: [T([['biji timun', 'ladang timun'], ['jarum', 'hutan bambu'], ['garam', 'lautan'], ['terasi', 'lumpur mendidih']], ['Dalam dongeng Timun Mas, {a} berubah menjadi…'], ['Dalam dongeng Timun Mas, yang berubah menjadi {b} adalah…']),
          T([['Siapa ibu Timun Mas?', 'Mbok Srini'], ['Siapa tokoh jahat dalam cerita?', 'raksasa'], ['Dari mana Timun Mas lahir?', 'dari buah timun emas'], ['Apa yang ditagih raksasa?', 'janji menyerahkan anak'], ['Bagaimana akhir cerita?', 'raksasa tenggelam di lumpur'], ['Apa amanat cerita?', 'berani, cerdik, dan sayang orang tua'], ['Dongeng ini berasal dari…', 'Jawa Tengah']], ['Dongeng Timun Mas: {a}'])] },
    ] },
    { s: 2, id: 'kata-depan', nama: 'Kata Depan dan Awalan di-', ikon: '📍', pelajaran: [
      { id: 'di-dipisah-disambung', judul: '"di" Dipisah atau Disambung?', ikon: '✂️', ringkasan: 'Kata depan "di" (tempat) ditulis terpisah; awalan "di-" (kata kerja) ditulis serangkai.',
        bisa: ['Membedakan kata depan di dan awalan di-', 'Menulis keduanya dengan benar'],
        langkah: [d('Kata depan → dipisah', ['di rumah', 'di sekolah', 'di atas meja', 'di pasar']), d('Awalan → disambung', ['dimakan', 'dibaca', 'ditulis', 'disapu']), tp('Cek: jika diikuti tempat → pisah. Jika bisa diganti "me-" (dimakan → memakan) → sambung.')],
        soal: [['Penulisan yang benar adalah…', 'Buku itu dibaca di kelas.', 'Buku itu di baca dikelas.', 'Buku itu dibaca dikelas.', 'Buku itu di baca di kelas.']],
        resep: [T([['di rumah', 'kata depan (ditulis terpisah)'], ['di pasar', 'kata depan (ditulis terpisah)'], ['di atas', 'kata depan (ditulis terpisah)'], ['di sekolah', 'kata depan (ditulis terpisah)'], ['di kebun', 'kata depan (ditulis terpisah)'], ['di bawah', 'kata depan (ditulis terpisah)'], ['dimakan', 'awalan (ditulis serangkai)'], ['dibaca', 'awalan (ditulis serangkai)'], ['ditulis', 'awalan (ditulis serangkai)'], ['disapu', 'awalan (ditulis serangkai)'], ['dimasak', 'awalan (ditulis serangkai)'], ['dicuci', 'awalan (ditulis serangkai)']], ['"di" pada "{a}" adalah…'], ['Contoh {b} adalah…']),
          ...[['Kue', 'dimakan', 'meja'], ['Surat', 'ditulis', 'kantor'], ['Lantai', 'disapu', 'dapur'], ['Baju', 'dicuci', 'sungai'], ['Sayur', 'dimasak', 'dapur']].map(([s, k, tempat]) => P(`penulisan kalimat tentang ${s.toLowerCase()}`, [`${s} ${k} di ${tempat}.`], [`${s} di ${k.slice(2)} di${tempat}.`, `${s} ${k} di${tempat}.`, `${s} di ${k.slice(2)} di ${tempat}.`, `${s} di${k.slice(2)} di-${tempat}.`]))] },
    ] },
    { s: 2, id: 'teks-petunjuk', nama: 'Teks Petunjuk', ikon: '📋', pelajaran: [
      { id: 'teks-prosedur', judul: 'Membaca dan Menulis Petunjuk', ikon: '📋', ringkasan: 'Teks petunjuk berisi langkah-langkah berurutan untuk melakukan sesuatu.',
        bisa: ['Mengurutkan langkah dalam teks petunjuk', 'Menulis petunjuk sederhana'],
        langkah: [c('Cara mencuci tangan', '1. Basahi tangan dengan air mengalir.\n2. Gosok tangan dengan sabun.\n3. Gosok sela-sela jari dan kuku.\n4. Bilas sampai bersih.\n5. Keringkan dengan lap bersih.'), d('Ciri teks petunjuk', ['Ada tujuan (judul)', 'Ada alat dan bahan (jika perlu)', 'Langkah berurutan dan bernomor', 'Memakai kata perintah: siapkan, masukkan, aduk'])],
        soal: [['Langkah pertama mencuci tangan adalah…', 'membasahi tangan dengan air mengalir', 'mengeringkan tangan', 'membilas tangan', 'menggosok kuku']],
        resep: [T([['membasahi tangan dengan air mengalir', 'langkah 1'], ['menggosok tangan dengan sabun', 'langkah 2'], ['menggosok sela-sela jari dan kuku', 'langkah 3'], ['membilas sampai bersih', 'langkah 4'], ['mengeringkan dengan lap bersih', 'langkah 5']], ['Cara mencuci tangan: "{a}" adalah…'], ['Cara mencuci tangan: {b} adalah…']),
          P('teks petunjuk', ['Teks petunjuk berisi langkah-langkah berurutan.', 'Teks petunjuk memakai kata perintah.', 'Langkah dalam teks petunjuk biasanya diberi nomor.', 'Urutan langkah tidak boleh ditukar sembarangan.', 'Resep masakan termasuk teks petunjuk.'], ['Teks petunjuk tidak perlu urutan.', 'Teks petunjuk selalu berupa puisi.', 'Langkah terakhir boleh dikerjakan paling awal.', 'Teks petunjuk tidak memiliki tujuan.', 'Dongeng termasuk teks petunjuk.'])] },
    ] },
    { s: 2, id: 'menulis-surat', nama: 'Menulis Surat dan Undangan', ikon: '✉️', pelajaran: [
      { id: 'surat-undangan', judul: 'Surat Pribadi dan Undangan', ikon: '✉️', ringkasan: 'Bagian surat: tempat & tanggal, salam pembuka, isi, salam penutup, nama pengirim.',
        bisa: ['Menyebutkan bagian surat', 'Menulis undangan sederhana'],
        langkah: [c('Contoh undangan', 'Jakarta, 5 Maret 2027\n\nHalo Rina,\nAku mengundangmu ke acara ulang tahunku pada hari Sabtu, 8 Maret 2027, pukul 15.00, di rumahku Jalan Mawar No. 3.\nDatang ya!\n\nSalam,\nDina'), d('Bagian surat', ['Tempat dan tanggal surat', 'Salam pembuka', 'Isi surat', 'Salam penutup', 'Nama pengirim']), tp('Undangan harus memuat: acara apa, hari dan tanggal, jam, serta tempat.')],
        soal: [['Pada contoh undangan, acara diadakan pukul…', '15.00', '08.00', '13.00', '19.00']],
        resep: [T([['Jakarta, 5 Maret 2027', 'tempat dan tanggal surat'], ['Halo Rina,', 'salam pembuka'], ['Aku mengundangmu ke acara ulang tahunku…', 'isi surat'], ['Salam,', 'salam penutup'], ['Dina', 'nama pengirim']], ['Pada surat, "{a}" adalah bagian…'], ['Pada contoh undangan, {b} adalah…']),
          T([['Siapa pengirim undangan?', 'Dina'], ['Siapa yang diundang?', 'Rina'], ['Acara apa yang diadakan?', 'ulang tahun'], ['Hari apa acaranya?', 'Sabtu'], ['Di mana acaranya?', 'Jalan Mawar No. 3'], ['Kapan surat ditulis?', '5 Maret 2027']], ['Contoh undangan: {a}'])] },
    ] },
  ],
};

// ===================================================================== MATEMATIKA
const matematika = {
  id: 'matematika', nama: 'Matematika', ikon: '🔢', warna: '#3b82f6', ket: 'Bilangan sampai 10.000, perkalian & pembagian, pecahan, pengukuran, waktu, bangun datar, diagram',
  bab: [
    { s: 1, id: 'bilangan-10000', nama: 'Bilangan sampai 10.000', ikon: '🔟', pelajaran: [
      { id: 'ribuan', judul: 'Ribuan, Ratusan, Puluhan, Satuan', ikon: '🧱', ringkasan: 'Bilangan empat angka, misalnya 4.256 = 4 ribuan + 2 ratusan + 5 puluhan + 6 satuan.',
        bisa: ['Membaca dan menulis bilangan sampai 10.000', 'Menentukan nilai tempat'],
        langkah: [c('Uraian', '4.256 = 4.000 + 200 + 50 + 6\nDibaca: empat ribu dua ratus lima puluh enam'), tp('Bilangan ribuan ditulis dengan titik: 4.256 (bukan 4,256).')],
        soal: [['Nilai angka 3 pada 3.482 adalah…', '3.000', '300', '30', '3']],
        resep: [{ jenis: 'nilai-angka', maks: 9999 },
          T([['1.250', 'seribu dua ratus lima puluh'], ['2.008', 'dua ribu delapan'], ['3.470', 'tiga ribu empat ratus tujuh puluh'], ['4.615', 'empat ribu enam ratus lima belas'], ['5.900', 'lima ribu sembilan ratus'], ['6.031', 'enam ribu tiga puluh satu'], ['7.777', 'tujuh ribu tujuh ratus tujuh puluh tujuh'], ['8.104', 'delapan ribu seratus empat'], ['9.999', 'sembilan ribu sembilan ratus sembilan puluh sembilan'], ['10.000', 'sepuluh ribu']], ['Bilangan {a} dibaca…'], ['"{b}" ditulis…'])] },
      { id: 'banding-urut-10000', judul: 'Membandingkan dan Membulatkan', ikon: '⚖️', ringkasan: 'Membandingkan bilangan dan membulatkan ke puluhan atau ratusan terdekat.',
        bisa: ['Membandingkan bilangan sampai 10.000', 'Membulatkan ke puluhan dan ratusan terdekat'],
        langkah: [d('Aturan membulatkan', ['Angka 5 ke atas → dibulatkan ke atas', 'Angka 4 ke bawah → dibulatkan ke bawah']), c('Contoh', '47 → 50 (puluhan terdekat)\n342 → 300 (ratusan terdekat)\n1.650 → 1.700 (ratusan terdekat)')],
        soal: [['368 dibulatkan ke ratusan terdekat menjadi…', '400', '300', '370', '360']],
        resep: [{ jenis: 'bandingkan', maks: 9999 },
          T([['23', '20'], ['47', '50'], ['65', '70'], ['81', '80'], ['134', '130'], ['258', '260'], ['995', '1.000'], ['72', '70'], ['36', '40'], ['415', '420']], ['{a} dibulatkan ke puluhan terdekat menjadi…']),
          T([['342', '300'], ['368', '400'], ['750', '800'], ['1.249', '1.200'], ['1.650', '1.700'], ['2.480', '2.500'], ['5.050', '5.100'], ['8.320', '8.300']], ['{a} dibulatkan ke ratusan terdekat menjadi…'])] },
      { id: 'tambah-kurang-10000', judul: 'Penjumlahan dan Pengurangan Ribuan', ikon: '🧮', ringkasan: 'Menjumlahkan dan mengurangkan bilangan sampai 10.000 dengan bersusun.',
        bisa: ['Menjumlahkan dan mengurangkan bilangan empat angka'],
        langkah: [c('Bersusun', '  2.345\n+ 1.278\n-------\n  3.623'), tp('Periksa pengurangan dengan penjumlahan.')],
        soal: [['3.500 + 2.500 = …', '6.000', '5.000', '6.500', '60.000']],
        resep: [{ jenis: 'tambah', maks: 10000 }, { jenis: 'kurang', maks: 10000 }, { jenis: 'cerita', operasi: '+', maks: 1000 }, { jenis: 'cerita', operasi: '-', maks: 1000 }] },
    ] },
    { s: 1, id: 'kali-bagi', nama: 'Perkalian dan Pembagian', ikon: '✖️', pelajaran: [
      { id: 'perkalian-100', judul: 'Perkalian sampai 100', ikon: '✖️', ringkasan: 'Menghafal perkalian 1–10 dan sifat pertukaran.',
        bisa: ['Menyelesaikan perkalian bilangan 1–10', 'Memakai sifat pertukaran (komutatif)'],
        langkah: [c('Sifat pertukaran', '4 × 7 = 7 × 4 = 28'), c('Trik perkalian 9', '9 × 6 = 54 → angkanya 5 dan 4, jumlahnya 9'), tp('Perkalian dengan 10: tambahkan nol di belakang. 7 × 10 = 70.')],
        soal: [['7 × 8 = …', '56', '54', '64', '48']],
        resep: [{ jenis: 'kali', maks: 10 }, P('perkalian', ['6 × 7 = 42', '8 × 8 = 64', '9 × 4 = 36', '7 × 5 = 35', '3 × 9 = 27', '10 × 6 = 60', '4 × 8 = 32'], ['6 × 7 = 48', '8 × 8 = 68', '9 × 4 = 32', '7 × 5 = 30', '3 × 9 = 24', '10 × 6 = 16', '4 × 8 = 36'])] },
      { id: 'pembagian-100', judul: 'Pembagian sampai 100', ikon: '➗', ringkasan: 'Pembagian adalah kebalikan perkalian.',
        bisa: ['Menyelesaikan pembagian dengan hasil 1–10', 'Menyelesaikan soal cerita pembagian'],
        langkah: [c('Kebalikan perkalian', '6 × 7 = 42, maka 42 : 6 = 7 dan 42 : 7 = 6'), c('Soal cerita', '36 kue dibagi rata ke 4 piring → 36 : 4 = 9 kue per piring')],
        soal: [['56 : 8 = …', '7', '6', '8', '9']],
        resep: [{ jenis: 'bagi', maks: 10 }, T([['24 buku dibagi rata ke 6 rak', '4 buku per rak'], ['45 siswa dibagi menjadi 5 kelompok sama banyak', '9 siswa per kelompok'], ['32 kelereng dibagi rata untuk 8 anak', '4 kelereng per anak'], ['63 telur dimasukkan ke 7 wadah sama banyak', '9 telur per wadah'], ['28 pensil dibagi rata ke 4 kotak', '7 pensil per kotak'], ['50 permen dibagi rata untuk 10 anak', '5 permen per anak'], ['18 kursi disusun menjadi 3 baris sama panjang', '6 kursi per baris']], ['{a}. Hasilnya…'])] },
    ] },
    { s: 1, id: 'pecahan', nama: 'Pecahan', ikon: '🍕', pelajaran: [
      { id: 'pembilang-penyebut', judul: 'Pembilang dan Penyebut', ikon: '🍰', ringkasan: 'Pada pecahan ¾, angka 3 adalah pembilang dan 4 adalah penyebut.',
        bisa: ['Menyebutkan pembilang dan penyebut', 'Membandingkan pecahan berpenyebut sama'],
        langkah: [t('Penyebut (angka bawah) = banyak bagian sama besar. Pembilang (angka atas) = banyak bagian yang diambil.', 'Bagian pecahan'), c('Contoh', 'Kue dipotong 8 sama besar, dimakan 3 → 3/8\nPembilang 3, penyebut 8'), tp('Jika penyebutnya sama, pecahan dengan pembilang lebih besar nilainya lebih besar: 5/8 > 3/8.')],
        soal: [['Pada pecahan 5/6, penyebutnya adalah…', '6', '5', '11', '1']],
        resep: [T([['2/5', 'pembilang 2, penyebut 5'], ['3/4', 'pembilang 3, penyebut 4'], ['1/8', 'pembilang 1, penyebut 8'], ['5/6', 'pembilang 5, penyebut 6'], ['4/7', 'pembilang 4, penyebut 7'], ['7/10', 'pembilang 7, penyebut 10'], ['2/3', 'pembilang 2, penyebut 3']], ['Pecahan {a} memiliki…'], ['Pecahan yang memiliki {b} adalah…']),
          T([['3/5 atau 1/5', '3/5'], ['2/7 atau 6/7', '6/7'], ['4/9 atau 7/9', '7/9'], ['5/8 atau 3/8', '5/8'], ['1/4 atau 3/4', '3/4'], ['9/10 atau 4/10', '9/10'], ['2/6 atau 5/6', '5/6']], ['Pecahan yang lebih besar: {a}?']),
          T([['Pizza dipotong 8 sama besar, dimakan 3.', '3/8'], ['Kue dipotong 4 sama besar, dimakan 1.', '1/4'], ['Roti dipotong 6 sama besar, dimakan 5.', '5/6'], ['Semangka dipotong 10 sama besar, dimakan 7.', '7/10'], ['Martabak dipotong 5 sama besar, dimakan 2.', '2/5'], ['Cokelat dipotong 3 sama besar, dimakan 2.', '2/3']], ['{a} Bagian yang dimakan adalah…'])] },
    ] },
    { s: 2, id: 'pengukuran', nama: 'Pengukuran dan Waktu', ikon: '📏', pelajaran: [
      { id: 'panjang-berat', judul: 'Satuan Panjang dan Berat', ikon: '📏', ringkasan: 'km, m, cm untuk panjang; kg dan g untuk berat.',
        bisa: ['Mengubah satuan panjang dan berat', 'Memilih satuan yang tepat'],
        langkah: [d('Satuan panjang', ['1 km = 1.000 m', '1 m = 100 cm', '1 cm = 10 mm']), d('Satuan berat', ['1 kg = 1.000 g', '1 ons = 100 g', '1 kg = 10 ons'])],
        soal: [['2 km = … m', '2.000', '200', '20', '20.000']],
        resep: [{ jenis: 'konversi', satuan: [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['kg', 'ons', 10], ['ons', 'g', 100]], maks: 20 },
          T([['jarak Jakarta ke Bandung', 'kilometer (km)'], ['jarak rumah ke kota lain', 'kilometer (km)'], ['panjang lapangan sepak bola', 'meter (m)'], ['tinggi pohon kelapa', 'meter (m)'], ['panjang buku tulis', 'sentimeter (cm)'], ['panjang pensil', 'sentimeter (cm)'], ['tebal koin', 'milimeter (mm)'], ['panjang semut', 'milimeter (mm)']], ['Satuan yang paling cocok untuk {a} adalah…'], ['Contoh yang paling cocok diukur dalam {b} adalah…'])] },
      { id: 'waktu-menit', judul: 'Membaca Jam dan Lama Waktu', ikon: '⏰', ringkasan: 'Membaca jam sampai 5 menit dan menghitung lama kegiatan.',
        bisa: ['Membaca jam sampai lima menit', 'Menghitung lama waktu'],
        langkah: [d('Membaca jam', ['Setiap angka pada jam = 5 menit untuk jarum panjang', 'Jarum panjang di 3 → 15 menit', 'Jarum panjang di 9 → 45 menit']), c('Lama waktu', 'Mulai pukul 07.00, selesai pukul 09.30 → lama 2 jam 30 menit'), d('Satuan waktu', ['1 jam = 60 menit', '1 menit = 60 detik', '1 hari = 24 jam'])],
        soal: [['Mulai pukul 08.00 selesai pukul 10.00. Lamanya…', '2 jam', '10 jam', '8 jam', '1 jam']],
        resep: [{ jenis: 'jam', menit: 5 }, { jenis: 'konversi', satuan: [['jam', 'menit', 60], ['menit', 'detik', 60], ['hari', 'jam', 24]], maks: 10 },
          T([['07.00 sampai 09.00', '2 jam'], ['08.00 sampai 08.30', '30 menit'], ['13.00 sampai 16.00', '3 jam'], ['06.15 sampai 06.45', '30 menit'], ['10.00 sampai 11.15', '1 jam 15 menit'], ['14.30 sampai 15.00', '30 menit'], ['09.00 sampai 13.00', '4 jam'], ['07.30 sampai 09.00', '1 jam 30 menit']], ['Lama waktu dari pukul {a} adalah…'])] },
    ] },
    { s: 2, id: 'bangun-datar', nama: 'Bangun Datar', ikon: '🔷', pelajaran: [
      { id: 'ciri-bangun-datar', judul: 'Ciri-Ciri Bangun Datar dan Sudut', ikon: '📐', ringkasan: 'Sisi, sudut, sudut siku-siku, dan ciri bangun datar.',
        bisa: ['Menyebutkan ciri bangun datar', 'Mengenali sudut siku-siku, lancip, dan tumpul'],
        langkah: [d('Jenis sudut', ['Sudut siku-siku: tepat seperti pojok buku (90°)', 'Sudut lancip: lebih kecil dari siku-siku', 'Sudut tumpul: lebih besar dari siku-siku']), d('Ciri bangun', ['Persegi: 4 sisi sama panjang, 4 sudut siku-siku', 'Persegi panjang: sisi berhadapan sama panjang, 4 sudut siku-siku', 'Segitiga: 3 sisi, 3 sudut', 'Jajargenjang: sisi berhadapan sejajar dan sama panjang', 'Trapesium: hanya sepasang sisi yang sejajar'])],
        soal: [['Sudut pada pojok buku termasuk sudut…', 'siku-siku', 'lancip', 'tumpul', 'lurus']],
        resep: [T([['persegi', '4 sisi sama panjang dan 4 sudut siku-siku'], ['persegi panjang', 'sisi berhadapan sama panjang dan 4 sudut siku-siku'], ['segitiga', '3 sisi dan 3 sudut'], ['jajargenjang', 'dua pasang sisi sejajar tetapi sudutnya tidak siku-siku'], ['trapesium', 'hanya sepasang sisi yang sejajar'], ['lingkaran', 'tidak memiliki sudut']], ['Ciri bangun {a} adalah…'], ['Bangun dengan ciri "{b}" adalah…']),
          T([['pojok meja', 'sudut siku-siku'], ['pojok papan tulis', 'sudut siku-siku'], ['jarum jam pukul 3.00', 'sudut siku-siku'], ['jarum jam pukul 1.00', 'sudut lancip'], ['jarum jam pukul 2.00', 'sudut lancip'], ['ujung potongan pizza kecil', 'sudut lancip'], ['jarum jam pukul 5.00', 'sudut tumpul'], ['jarum jam pukul 4.00', 'sudut tumpul']], ['Sudut pada {a} termasuk…'], ['Contoh {b} adalah…'])] },
    ] },
    { s: 2, id: 'diagram', nama: 'Penyajian Data', ikon: '📊', pelajaran: [
      { id: 'diagram-gambar', judul: 'Diagram Gambar dan Batang', ikon: '📊', ringkasan: 'Membaca data dari diagram gambar dan diagram batang.',
        bisa: ['Membaca diagram gambar', 'Menentukan nilai terbanyak, tersedikit, dan selisih'],
        langkah: [t('Diagram batang memakai batang yang tingginya menunjukkan jumlah. Diagram gambar memakai gambar sebagai lambang.', 'Diagram'), c('Contoh', 'Hobi siswa kelas 3:\nMembaca: ▇▇▇▇ (4)\nOlahraga: ▇▇▇▇▇▇▇ (7)\nMenggambar: ▇▇▇ (3)\nHobi terbanyak: olahraga')],
        soal: [['Pada contoh, selisih siswa hobi olahraga dan membaca adalah…', '3', '4', '7', '11']],
        resep: [{ jenis: 'data', maks: 10 }] },
    ] },
  ],
};

// ===================================================================== IPAS
const ipas = {
  id: 'ipas', nama: 'IPAS', ikon: '🔬', warna: '#22c55e', ket: 'Tumbuhan, hewan, wujud benda, energi, gaya, lingkungan, dan pekerjaan',
  bab: [
    { s: 1, id: 'tumbuhan', nama: 'Bagian Tubuh Tumbuhan', ikon: '🌱', pelajaran: [
      { id: 'bagian-tumbuhan', judul: 'Akar, Batang, Daun, Bunga, Buah', ikon: '🌻', ringkasan: 'Setiap bagian tumbuhan memiliki fungsi.',
        bisa: ['Menyebutkan bagian tumbuhan dan fungsinya'],
        langkah: [d('Bagian dan fungsi', ['Akar: menyerap air dan zat hara, menguatkan tumbuhan', 'Batang: menyalurkan air dan makanan, menopang tumbuhan', 'Daun: tempat membuat makanan (fotosintesis)', 'Bunga: alat perkembangbiakan', 'Buah: melindungi biji', 'Biji: calon tumbuhan baru'])],
        soal: [['Bagian tumbuhan tempat membuat makanan adalah…', 'daun', 'akar', 'batang', 'biji']],
        resep: [T([['akar', 'menyerap air dan zat hara dari tanah'], ['batang', 'menyalurkan air dan makanan ke seluruh tumbuhan'], ['daun', 'tempat membuat makanan (fotosintesis)'], ['bunga', 'alat perkembangbiakan'], ['buah', 'melindungi biji'], ['biji', 'calon tumbuhan baru']], ['Fungsi {a} adalah…'], ['Bagian tumbuhan yang berfungsi {b} adalah…']),
          T([['wortel', 'akar'], ['singkong', 'akar'], ['lobak', 'akar'], ['tebu', 'batang'], ['kentang', 'batang (umbi batang)'], ['bayam', 'daun'], ['kangkung', 'daun dan batang muda'], ['kembang kol', 'bunga'], ['brokoli', 'bunga'], ['kacang tanah', 'biji'], ['jagung', 'biji']], ['Bagian {a} yang biasa kita makan adalah…'])] },
      { id: 'kebutuhan-tumbuhan', judul: 'Kebutuhan dan Perkembangbiakan Tumbuhan', ikon: '🌤️', ringkasan: 'Tumbuhan butuh air, cahaya, udara, dan tanah; berkembang biak dengan biji, umbi, stek, dan lainnya.',
        bisa: ['Menyebutkan kebutuhan tumbuhan', 'Menyebutkan cara tumbuhan berkembang biak'],
        langkah: [d('Kebutuhan tumbuhan', ['Air', 'Cahaya matahari', 'Udara (karbon dioksida)', 'Tanah yang subur']), d('Perkembangbiakan', ['Biji: mangga, jagung', 'Umbi: kentang, bawang', 'Stek batang: singkong, mawar', 'Tunas: pisang, bambu', 'Spora: paku-pakuan, jamur'])],
        soal: [['Singkong biasa dikembangbiakkan dengan…', 'stek batang', 'spora', 'biji saja', 'telur']],
        resep: [T([['mangga', 'biji'], ['jagung', 'biji'], ['kentang', 'umbi'], ['bawang merah', 'umbi'], ['singkong', 'stek batang'], ['mawar', 'stek batang'], ['pisang', 'tunas'], ['bambu', 'tunas'], ['tumbuhan paku', 'spora'], ['jamur', 'spora']], ['{a} biasa berkembang biak dengan…'], ['Tumbuhan yang berkembang biak dengan {b} adalah…'])] },
    ] },
    { s: 1, id: 'hewan', nama: 'Hewan di Sekitarku', ikon: '🐾', pelajaran: [
      { id: 'ciri-hewan', judul: 'Ciri, Makanan, dan Perkembangbiakan Hewan', ikon: '🐔', ringkasan: 'Hewan berkembang biak dengan bertelur, melahirkan, atau bertelur-melahirkan.',
        bisa: ['Mengelompokkan hewan menurut cara berkembang biak', 'Mengelompokkan hewan menurut makanannya'],
        langkah: [d('Cara berkembang biak', ['Bertelur (ovipar): ayam, ikan mas, katak, penyu', 'Melahirkan (vivipar): kucing, sapi, kambing, paus', 'Bertelur dan melahirkan (ovovivipar): kadal tertentu, ikan hiu tertentu']), d('Menurut makanan', ['Herbivora: pemakan tumbuhan', 'Karnivora: pemakan daging', 'Omnivora: pemakan segala'])],
        soal: [['Paus berkembang biak dengan cara…', 'melahirkan', 'bertelur', 'membelah diri', 'spora']],
        resep: [T([['ayam', 'bertelur'], ['bebek', 'bertelur'], ['ikan mas', 'bertelur'], ['katak', 'bertelur'], ['penyu', 'bertelur'], ['buaya', 'bertelur'], ['kucing', 'melahirkan'], ['sapi', 'melahirkan'], ['kambing', 'melahirkan'], ['paus', 'melahirkan'], ['kelelawar', 'melahirkan'], ['lumba-lumba', 'melahirkan']], ['{a} berkembang biak dengan cara…'], ['Hewan yang berkembang biak dengan cara {b} adalah…']),
          T([['kambing', 'herbivora'], ['kerbau', 'herbivora'], ['kelinci', 'herbivora'], ['ulat', 'herbivora'], ['harimau', 'karnivora'], ['elang', 'karnivora'], ['buaya', 'karnivora'], ['ayam', 'omnivora'], ['tikus', 'omnivora'], ['beruang', 'omnivora']], ['Menurut makanannya, {a} termasuk…'], ['Contoh hewan {b} adalah…'])] },
      { id: 'metamorfosis', judul: 'Daur Hidup Hewan', ikon: '🦋', ringkasan: 'Kupu-kupu dan katak mengalami perubahan bentuk (metamorfosis).',
        bisa: ['Mengurutkan daur hidup kupu-kupu dan katak'],
        langkah: [c('Daur hidup kupu-kupu', 'telur → ulat (larva) → kepompong (pupa) → kupu-kupu'), c('Daur hidup katak', 'telur → berudu → katak muda (berkaki, masih berekor) → katak dewasa'), tp('Metamorfosis sempurna melewati tahap kepompong; metamorfosis tidak sempurna tidak (misalnya belalang: telur → nimfa → dewasa).')],
        soal: [['Setelah ulat, kupu-kupu menjadi…', 'kepompong', 'telur', 'berudu', 'nimfa']],
        resep: [T([['telur kupu-kupu', 'ulat'], ['ulat', 'kepompong'], ['kepompong', 'kupu-kupu'], ['telur katak', 'berudu'], ['berudu', 'katak muda'], ['katak muda', 'katak dewasa'], ['telur belalang', 'nimfa'], ['nimfa belalang', 'belalang dewasa']], ['Dalam daur hidupnya, {a} berubah menjadi…'], ['Tahap sebelum {b} adalah…']),
          T([['kupu-kupu', 'metamorfosis sempurna'], ['nyamuk', 'metamorfosis sempurna'], ['lalat', 'metamorfosis sempurna'], ['belalang', 'metamorfosis tidak sempurna'], ['kecoak', 'metamorfosis tidak sempurna'], ['jangkrik', 'metamorfosis tidak sempurna']], ['{a} mengalami…'])] },
    ] },
    { s: 1, id: 'wujud-benda', nama: 'Wujud Benda', ikon: '🧊', pelajaran: [
      { id: 'padat-cair-gas', judul: 'Padat, Cair, Gas dan Perubahannya', ikon: '💧', ringkasan: 'Benda padat bentuknya tetap; benda cair mengikuti wadah; gas memenuhi ruang.',
        bisa: ['Membedakan sifat benda padat, cair, dan gas', 'Menyebutkan perubahan wujud benda'],
        langkah: [d('Sifat wujud benda', ['Padat: bentuk dan volume tetap (batu, kayu)', 'Cair: bentuk mengikuti wadah, volume tetap (air, minyak)', 'Gas: bentuk dan volume mengikuti ruang (udara, uap)']), d('Perubahan wujud', ['Mencair: es → air', 'Membeku: air → es', 'Menguap: air → uap', 'Mengembun: uap → air', 'Menyublim: kapur barus padat → gas'])],
        soal: [['Air dimasukkan ke freezer menjadi es. Peristiwa ini disebut…', 'membeku', 'mencair', 'menguap', 'mengembun']],
        resep: [T([['batu', 'padat'], ['kayu', 'padat'], ['kelereng', 'padat'], ['es batu', 'padat'], ['air', 'cair'], ['minyak goreng', 'cair'], ['susu', 'cair'], ['kecap', 'cair'], ['udara', 'gas'], ['uap air', 'gas'], ['oksigen', 'gas']], ['{a} termasuk benda…'], ['Contoh benda {b} adalah…']),
          T([['es krim meleleh', 'mencair'], ['mentega dipanaskan', 'mencair'], ['air menjadi es di freezer', 'membeku'], ['lilin cair mengeras kembali', 'membeku'], ['air mendidih berkurang', 'menguap'], ['jemuran menjadi kering', 'menguap'], ['embun pagi di daun', 'mengembun'], ['gelas es basah di luarnya', 'mengembun'], ['kapur barus mengecil', 'menyublim']], ['Peristiwa "{a}" disebut…'], ['Contoh peristiwa {b} adalah…'])] },
    ] },
    { s: 2, id: 'energi-gaya', nama: 'Energi dan Gaya', ikon: '⚡', pelajaran: [
      { id: 'sumber-energi', judul: 'Sumber dan Bentuk Energi', ikon: '☀️', ringkasan: 'Energi panas, cahaya, gerak, bunyi, listrik; sumber terbarukan dan tidak terbarukan.',
        bisa: ['Menyebutkan bentuk dan sumber energi', 'Membedakan energi terbarukan dan tidak terbarukan', 'Menghemat energi'],
        langkah: [d('Sumber energi', ['Matahari: panas dan cahaya', 'Angin: menggerakkan kincir', 'Air: pembangkit listrik tenaga air', 'Makanan: energi untuk tubuh', 'Bahan bakar minyak: kendaraan']), d('Terbarukan vs tidak', ['Terbarukan (tidak habis): matahari, angin, air', 'Tidak terbarukan (bisa habis): minyak bumi, batu bara, gas alam'])],
        soal: [['Contoh energi terbarukan adalah…', 'matahari', 'minyak bumi', 'batu bara', 'gas alam']],
        resep: [T([['matahari', 'terbarukan'], ['angin', 'terbarukan'], ['air terjun', 'terbarukan'], ['panas bumi', 'terbarukan'], ['minyak bumi', 'tidak terbarukan'], ['batu bara', 'tidak terbarukan'], ['gas alam', 'tidak terbarukan'], ['bensin', 'tidak terbarukan']], ['Sumber energi {a} termasuk…'], ['Contoh sumber energi {b} adalah…']),
          T([['lampu menyala', 'listrik menjadi cahaya'], ['setrika panas', 'listrik menjadi panas'], ['kipas angin berputar', 'listrik menjadi gerak'], ['radio berbunyi', 'listrik menjadi bunyi'], ['senter dinyalakan', 'kimia (baterai) menjadi cahaya'], ['kompor gas menyala', 'kimia menjadi panas']], ['Perubahan energi pada {a} adalah…'], ['Contoh perubahan {b} adalah…']),
          SIKAP('menghemat energi', ['Mematikan lampu saat siang hari.', 'Mencabut pengisi daya setelah baterai penuh.', 'Mematikan TV saat tidak ditonton.', 'Berjalan kaki atau bersepeda untuk jarak dekat.', 'Menutup pintu kulkas rapat-rapat.'], ['Membiarkan lampu menyala seharian.', 'Membiarkan TV menyala tanpa ditonton.', 'Membuka pintu kulkas lama-lama.', 'Naik motor untuk jarak sangat dekat setiap hari.', 'Membiarkan pengisi daya tercolok terus.'])[0]] },
      { id: 'gaya', judul: 'Gaya Dorong dan Tarik', ikon: '🛒', ringkasan: 'Gaya adalah dorongan atau tarikan yang dapat mengubah gerak dan bentuk benda.',
        bisa: ['Membedakan gaya dorong dan tarik', 'Menyebutkan pengaruh gaya'],
        langkah: [d('Pengaruh gaya', ['Benda diam menjadi bergerak (menendang bola)', 'Benda bergerak menjadi diam (menangkap bola)', 'Arah gerak berubah (memukul bola kasti)', 'Bentuk benda berubah (meremas plastisin)']), d('Gaya lain', ['Gaya gravitasi: menarik benda jatuh ke bawah', 'Gaya magnet: menarik benda dari besi', 'Gaya gesek: memperlambat gerak'])],
        soal: [['Membuka laci termasuk gaya…', 'tarik', 'dorong', 'magnet', 'gravitasi']],
        resep: [T([['membuka laci', 'gaya tarik'], ['menimba air dari sumur', 'gaya tarik'], ['menarik tali layang-layang', 'gaya tarik'], ['mencabut rumput', 'gaya tarik'], ['mendorong troli belanja', 'gaya dorong'], ['menutup pintu dengan mendorongnya', 'gaya dorong'], ['menendang bola', 'gaya dorong'], ['menekan tombol lift', 'gaya dorong']], ['Kegiatan "{a}" menggunakan…'], ['Contoh {b} adalah…']),
          T([['buah jatuh dari pohon', 'gaya gravitasi'], ['paku menempel pada magnet', 'gaya magnet'], ['sepeda melambat saat direm', 'gaya gesek'], ['plastisin berubah bentuk saat diremas', 'gaya otot']], ['Peristiwa "{a}" disebabkan oleh…'])] },
    ] },
    { s: 2, id: 'lingkungan', nama: 'Lingkungan dan Pekerjaan', ikon: '🗺️', pelajaran: [
      { id: 'arah-mata-angin', judul: 'Arah Mata Angin dan Denah', ikon: '🧭', ringkasan: 'Utara, timur, selatan, barat; membaca denah sederhana.',
        bisa: ['Menyebutkan arah mata angin', 'Membaca denah sederhana'],
        langkah: [d('Arah mata angin utama', ['Utara (U)', 'Timur (T): arah matahari terbit', 'Selatan (S)', 'Barat (B): arah matahari terbenam']), d('Arah antara', ['Timur laut: antara utara dan timur', 'Tenggara: antara timur dan selatan', 'Barat daya: antara selatan dan barat', 'Barat laut: antara barat dan utara']), tp('Denah adalah gambar sederhana letak suatu tempat dilihat dari atas.')],
        soal: [['Matahari terbit dari arah…', 'timur', 'barat', 'utara', 'selatan']],
        resep: [T([['utara', 'selatan'], ['timur', 'barat'], ['timur laut', 'barat daya'], ['tenggara', 'barat laut']], ['Lawan arah {a} adalah…'], ['Lawan arah {b} adalah…']),
          T([['antara utara dan timur', 'timur laut'], ['antara timur dan selatan', 'tenggara'], ['antara selatan dan barat', 'barat daya'], ['antara barat dan utara', 'barat laut'], ['arah matahari terbit', 'timur'], ['arah matahari terbenam', 'barat']], ['Arah {a} disebut…'], ['Arah {b} adalah…'])] },
      { id: 'pekerjaan', judul: 'Pekerjaan: Barang dan Jasa', ikon: '👩‍⚕️', ringkasan: 'Ada pekerjaan yang menghasilkan barang dan ada yang menghasilkan jasa.',
        bisa: ['Membedakan pekerjaan penghasil barang dan jasa', 'Menghargai semua pekerjaan'],
        langkah: [d('Penghasil barang', ['Petani: padi, sayur', 'Nelayan: ikan', 'Penjahit: pakaian', 'Peternak: susu, telur, daging']), d('Penghasil jasa', ['Dokter: memeriksa kesehatan', 'Guru: mengajar', 'Sopir: mengantar penumpang', 'Polisi: menjaga keamanan']), tp('Semua pekerjaan yang halal patut dihargai.')],
        soal: [['Guru termasuk pekerjaan penghasil…', 'jasa', 'barang', 'makanan', 'pakaian']],
        resep: [T([['petani', 'barang'], ['nelayan', 'barang'], ['penjahit', 'barang'], ['peternak', 'barang'], ['perajin gerabah', 'barang'], ['tukang roti', 'barang'], ['dokter', 'jasa'], ['guru', 'jasa'], ['sopir', 'jasa'], ['polisi', 'jasa'], ['tukang cukur', 'jasa'], ['pemadam kebakaran', 'jasa']], ['{a} termasuk pekerjaan penghasil…'], ['Contoh pekerjaan penghasil {b} adalah…']),
          T([['petani', 'sawah atau ladang'], ['nelayan', 'laut'], ['dokter', 'rumah sakit'], ['guru', 'sekolah'], ['pilot', 'pesawat'], ['koki', 'dapur restoran'], ['pustakawan', 'perpustakaan']], ['{a} biasanya bekerja di…'], ['Orang yang bekerja di {b} adalah…'])] },
    ] },
  ],
};

// ===================================================================== PENDIDIKAN PANCASILA
const pancasila = {
  id: 'pendidikan-pancasila', nama: 'Pendidikan Pancasila', ikon: '🦅', warna: '#dc2626', ket: 'Makna sila, aturan, keberagaman agama dan budaya, cinta tanah air',
  bab: [
    { s: 1, id: 'makna-sila', nama: 'Makna Sila Pancasila', ikon: '⭐', pelajaran: [
      { id: 'arti-simbol', judul: 'Arti Simbol Sila', ikon: '🛡️', ringkasan: 'Makna bintang, rantai, pohon beringin, kepala banteng, padi dan kapas.',
        bisa: ['Menjelaskan arti simbol sila Pancasila'],
        langkah: [d('Arti simbol', ['⭐ Bintang: cahaya kerohanian dari Tuhan', '⛓️ Rantai: hubungan manusia yang saling membantu', '🌳 Pohon beringin: tempat berteduh, lambang persatuan', '🐂 Kepala banteng: hewan yang suka berkumpul, lambang musyawarah', '🌾 Padi dan kapas: kebutuhan pangan dan sandang, lambang keadilan sosial'])],
        soal: [['Rantai melambangkan…', 'hubungan manusia yang saling membantu', 'persatuan bangsa', 'musyawarah', 'kebutuhan pangan']],
        resep: [T([['bintang', 'cahaya kerohanian dari Tuhan'], ['rantai', 'hubungan manusia yang saling membantu'], ['pohon beringin', 'tempat berteduh bagi semua, lambang persatuan'], ['kepala banteng', 'hewan yang suka berkumpul, lambang musyawarah'], ['padi dan kapas', 'pangan dan sandang, lambang keadilan sosial']], ['Simbol {a} bermakna…'], ['Simbol yang bermakna "{b}" adalah…'])] },
      { id: 'norma', judul: 'Norma dan Aturan', ikon: '📜', ringkasan: 'Norma agama, kesusilaan, kesopanan, dan hukum mengatur kehidupan bersama.',
        bisa: ['Menyebutkan jenis norma dan contohnya'],
        langkah: [d('Jenis norma', ['Norma agama: berasal dari Tuhan (beribadah)', 'Norma kesusilaan: berasal dari hati nurani (jujur, tidak mencuri)', 'Norma kesopanan: berasal dari kebiasaan masyarakat (memberi salam, berbicara sopan)', 'Norma hukum: dibuat negara, ada sanksi tegas (memakai helm, lampu lalu lintas)'])],
        soal: [['Memakai helm saat naik motor diatur oleh norma…', 'hukum', 'agama', 'kesopanan', 'kesusilaan']],
        resep: [T([['beribadah sesuai agama', 'norma agama'], ['berdoa sebelum makan', 'norma agama'], ['berkata jujur', 'norma kesusilaan'], ['tidak mengambil milik orang lain', 'norma kesusilaan'], ['memberi salam kepada orang tua', 'norma kesopanan'], ['makan tidak berbicara keras', 'norma kesopanan'], ['berjalan membungkuk di depan orang tua', 'norma kesopanan'], ['memakai helm saat naik motor', 'norma hukum'], ['berhenti saat lampu merah', 'norma hukum'], ['membayar pajak', 'norma hukum']], ['"{a}" diatur oleh…'], ['Contoh {b} adalah…'])] },
    ] },
    { s: 2, id: 'keberagaman', nama: 'Keberagaman Indonesia', ikon: '🕌', pelajaran: [
      { id: 'agama', judul: 'Keberagaman Agama', ikon: '🙏', ringkasan: 'Enam agama yang dianut di Indonesia, tempat ibadah, dan hari besarnya; kita saling menghormati.',
        bisa: ['Menyebutkan agama, tempat ibadah, dan hari besarnya', 'Menghormati teman yang berbeda agama'],
        langkah: [d('Agama dan tempat ibadah', ['Islam — masjid', 'Kristen Protestan — gereja', 'Katolik — gereja', 'Hindu — pura', 'Buddha — vihara', 'Khonghucu — klenteng (litang)']), d('Contoh hari besar', ['Islam: Idulfitri, Iduladha', 'Kristen dan Katolik: Natal, Paskah', 'Hindu: Nyepi, Galungan', 'Buddha: Waisak', 'Khonghucu: Imlek']), tp('Hormati teman yang sedang beribadah dan rayakan perbedaan dengan rukun.')],
        soal: [['Tempat ibadah umat Hindu adalah…', 'pura', 'vihara', 'masjid', 'gereja']],
        resep: [T([['Islam', 'masjid'], ['Kristen Protestan', 'gereja'], ['Katolik', 'gereja'], ['Hindu', 'pura'], ['Buddha', 'vihara'], ['Khonghucu', 'klenteng']], ['Tempat ibadah umat {a} adalah…'], ['{b} adalah tempat ibadah umat…']),
          T([['Idulfitri', 'Islam'], ['Iduladha', 'Islam'], ['Nyepi', 'Hindu'], ['Galungan', 'Hindu'], ['Waisak', 'Buddha'], ['Imlek', 'Khonghucu']], ['Hari raya {a} dirayakan oleh umat…'], ['Hari raya umat {b} adalah…']),
          SIKAP('kerukunan umat beragama', ['Menghormati teman yang sedang beribadah.', 'Mengucapkan selamat hari raya kepada teman yang merayakan.', 'Tidak membuat keributan di dekat tempat ibadah.', 'Bermain bersama teman berbeda agama.', 'Membantu tetangga yang merayakan hari raya.'], ['Mengejek cara beribadah orang lain.', 'Memaksa teman ikut agama kita.', 'Membuat keributan di dekat tempat ibadah.', 'Menjauhi teman karena berbeda agama.', 'Merusak tempat ibadah.'])[0]] },
      { id: 'lagu-wajib', judul: 'Cinta Tanah Air dan Lagu Wajib Nasional', ikon: '🇮🇩', ringkasan: 'Lagu wajib nasional dan penciptanya; sikap cinta tanah air.',
        bisa: ['Menyebutkan lagu wajib nasional dan penciptanya', 'Memberi contoh sikap cinta tanah air'],
        langkah: [d('Lagu wajib nasional', ['Indonesia Raya — W.R. Supratman', 'Hari Merdeka — H. Mutahar', 'Tanah Airku — Ibu Sud', 'Garuda Pancasila — Sudharnoto', 'Bagimu Negeri — Kusbini']), d('Cinta tanah air', ['Memakai produk dalam negeri', 'Mengikuti upacara dengan khidmat', 'Menjaga kebersihan lingkungan', 'Belajar dengan rajin'])],
        soal: [['Pencipta lagu Indonesia Raya adalah…', 'W.R. Supratman', 'Ibu Sud', 'H. Mutahar', 'Kusbini']],
        resep: [T([['Indonesia Raya', 'W.R. Supratman'], ['Hari Merdeka', 'H. Mutahar'], ['Syukur', 'H. Mutahar'], ['Tanah Airku', 'Ibu Sud'], ['Berkibarlah Benderaku', 'Ibu Sud'], ['Garuda Pancasila', 'Sudharnoto'], ['Bagimu Negeri', 'Kusbini'], ['Maju Tak Gentar', 'Cornel Simanjuntak'], ['Satu Nusa Satu Bangsa', 'L. Manik'], ['Indonesia Pusaka', 'Ismail Marzuki']], ['Lagu "{a}" diciptakan oleh…'], ['Lagu ciptaan {b} adalah…']),
          SIKAP('cinta tanah air', ['Memakai produk buatan Indonesia.', 'Mengikuti upacara bendera dengan khidmat.', 'Mempelajari tarian daerah.', 'Menjaga kebersihan lingkungan.', 'Belajar rajin agar bisa membangun negeri.'], ['Bercanda saat upacara bendera.', 'Malu memakai batik.', 'Mencoret-coret fasilitas umum.', 'Merendahkan budaya daerah lain.', 'Membuang sampah ke sungai.'])[0]] },
    ] },
  ],
};

// ===================================================================== SENI RUPA
const seniRupa = {
  id: 'seni-rupa', nama: 'Seni Rupa', ikon: '🎨', warna: '#a855f7', ket: 'Warna, gambar ilustrasi, dan kerajinan kertas',
  bab: [
    { s: 1, id: 'warna', nama: 'Mengenal Warna', ikon: '🌈', pelajaran: [
      { id: 'warna-primer-sekunder', judul: 'Warna Primer, Sekunder, Panas, dan Dingin', ikon: '🎨', ringkasan: 'Warna primer, warna sekunder, serta kesan warna panas dan dingin.',
        bisa: ['Mencampur warna primer menjadi sekunder', 'Membedakan warna panas dan dingin'],
        langkah: [d('Warna primer', ['Merah', 'Kuning', 'Biru']), d('Warna sekunder', ['Oranye = merah + kuning', 'Hijau = kuning + biru', 'Ungu = merah + biru']), d('Kesan warna', ['Warna panas: merah, oranye, kuning (kesan hangat, semangat)', 'Warna dingin: biru, hijau, ungu (kesan sejuk, tenang)'])],
        soal: [['Warna sekunder hasil merah + biru adalah…', 'ungu', 'hijau', 'oranye', 'cokelat']],
        resep: [T([['merah + kuning', 'oranye'], ['kuning + biru', 'hijau'], ['merah + biru', 'ungu']], ['{a} menghasilkan warna…'], ['Warna {b} dibuat dari campuran…']),
          T([['merah', 'warna panas'], ['oranye', 'warna panas'], ['kuning', 'warna panas'], ['biru', 'warna dingin'], ['hijau', 'warna dingin'], ['ungu', 'warna dingin']], ['Warna {a} termasuk…'], ['Contoh {b} adalah…']),
          T([['merah', 'warna primer'], ['kuning', 'warna primer'], ['biru', 'warna primer'], ['oranye', 'warna sekunder'], ['hijau', 'warna sekunder'], ['ungu', 'warna sekunder']], ['Warna {a} termasuk…'], ['Contoh {b} adalah…'])] },
      { id: 'gambar-ilustrasi', judul: 'Menggambar Ilustrasi Cerita', ikon: '🖍️', ringkasan: 'Gambar ilustrasi adalah gambar yang menjelaskan isi cerita.',
        bisa: ['Membuat gambar ilustrasi dari sebuah cerita'],
        langkah: [t('Gambar ilustrasi membantu pembaca memahami cerita. Contohnya gambar di buku cerita dan komik.', 'Gambar ilustrasi'), d('Langkah', ['Baca ceritanya', 'Pilih bagian yang paling menarik', 'Buat sketsa dengan pensil', 'Tebalkan garisnya', 'Beri warna'])],
        soal: [['Gambar yang menjelaskan isi cerita disebut gambar…', 'ilustrasi', 'pemandangan', 'teknik', 'peta']],
        resep: [T([['membaca cerita', 'langkah pertama'], ['memilih bagian menarik', 'langkah kedua'], ['membuat sketsa dengan pensil', 'langkah ketiga'], ['menebalkan garis', 'langkah keempat'], ['mewarnai', 'langkah kelima']], ['Membuat ilustrasi: "{a}" adalah…'], ['Membuat ilustrasi: {b} adalah…']),
          P('gambar ilustrasi', ['Gambar ilustrasi menjelaskan isi cerita.', 'Komik memakai gambar ilustrasi.', 'Sketsa dibuat sebelum mewarnai.', 'Ilustrasi membuat cerita lebih mudah dipahami.', 'Buku cerita anak biasanya memiliki ilustrasi.'], ['Gambar ilustrasi tidak berhubungan dengan cerita.', 'Mewarnai dilakukan sebelum membuat sketsa.', 'Ilustrasi hanya boleh hitam putih.', 'Komik tidak memakai gambar.', 'Ilustrasi membuat cerita sulit dipahami.'])] },
    ] },
    { s: 2, id: 'kerajinan', nama: 'Kerajinan Kertas', ikon: '✂️', pelajaran: [
      { id: 'melipat-menggunting', judul: 'Melipat, Menggunting, dan Menempel', ikon: '🦢', ringkasan: 'Origami (melipat kertas), menggunting pola, dan membuat kolase.',
        bisa: ['Membuat karya origami sederhana', 'Menggunting pola dengan aman'],
        langkah: [d('Teknik kerajinan kertas', ['Melipat (origami): kertas dilipat menjadi bentuk, misalnya burung atau kapal', 'Menggunting: memotong kertas sesuai pola', 'Menempel: menempel potongan kertas menjadi kolase atau mozaik']), tp('Gunakan gunting berujung tumpul dan arahkan bilahnya menjauhi tubuh.')],
        soal: [['Seni melipat kertas disebut…', 'origami', 'kolase', 'batik', 'patung']],
        resep: [T([['origami', 'melipat kertas menjadi suatu bentuk'], ['kolase', 'menempel potongan berbagai bahan'], ['mozaik', 'menempel kepingan kecil dengan celah'], ['menggunting pola', 'memotong kertas mengikuti garis']], ['Teknik {a} adalah…'], ['Teknik "{b}" disebut…']),
          SIKAP('memakai gunting', ['Memakai gunting berujung tumpul.', 'Mengembalikan gunting ke tempatnya.', 'Memberikan gunting dengan pegangan menghadap teman.', 'Menggunting sambil duduk.', 'Membuang sisa kertas ke tempat sampah.'], ['Berlari sambil membawa gunting.', 'Mengarahkan gunting ke wajah teman.', 'Bermain gunting untuk bercanda.', 'Meninggalkan gunting terbuka di lantai.', 'Menggunting rambut teman tanpa izin.'])[0]] },
    ] },
  ],
};

// ===================================================================== PJOK
const pjok = {
  id: 'pjok', nama: 'PJOK', ikon: '⚽', warna: '#16a34a', ket: 'Kasti, atletik, senam lantai, kebugaran, dan kesehatan',
  bab: [
    { s: 1, id: 'permainan-atletik', nama: 'Permainan dan Atletik', ikon: '🏃', pelajaran: [
      { id: 'kasti', judul: 'Permainan Bola Kecil: Kasti', ikon: '🥎', ringkasan: 'Memukul, melempar, dan menangkap bola dalam permainan kasti.',
        bisa: ['Melakukan gerak dasar memukul, melempar, dan menangkap', 'Bermain kasti dengan sportif'],
        langkah: [d('Gerak dasar kasti', ['Memukul bola dengan kayu pemukul', 'Melempar bola ke teman satu regu', 'Menangkap bola dengan dua tangan', 'Berlari ke tiang hinggap']), tp('Selalu perhatikan teman di sekitar saat mengayunkan pemukul.')],
        soal: [['Alat untuk memukul bola dalam kasti disebut…', 'kayu pemukul', 'raket', 'tongkat golf', 'sepatu']],
        resep: [T([['kasti', 'kayu pemukul dan bola kecil'], ['bulu tangkis', 'raket dan kok'], ['tenis meja', 'bet dan bola pingpong'], ['sepak bola', 'bola besar dan gawang'], ['bola basket', 'bola basket dan ring'], ['bola voli', 'bola voli dan net']], ['Alat utama permainan {a} adalah…'], ['Permainan yang memakai {b} adalah…']),
          P('permainan kasti', ['Kasti dimainkan oleh dua regu.', 'Bola kasti dipukul dengan kayu pemukul.', 'Pemain berlari ke tiang hinggap setelah memukul.', 'Bola ditangkap dengan dua tangan agar tidak lepas.', 'Kasti termasuk permainan bola kecil.'], ['Kasti dimainkan oleh satu orang saja.', 'Bola kasti dipukul dengan raket.', 'Kasti termasuk permainan bola besar.', 'Pemain kasti tidak boleh berlari.', 'Bola kasti ditendang ke gawang.'])] },
      { id: 'lompat-jauh', judul: 'Atletik: Lari dan Lompat Jauh', ikon: '🏅', ringkasan: 'Lari cepat dan tahapan lompat jauh: awalan, tolakan, melayang, mendarat.',
        bisa: ['Menyebutkan tahapan lompat jauh', 'Melakukan lari cepat dengan sikap yang benar'],
        langkah: [d('Tahapan lompat jauh', ['1. Awalan: berlari secepatnya', '2. Tolakan: menolak dengan satu kaki di papan tolakan', '3. Melayang di udara', '4. Mendarat dengan dua kaki di bak pasir']), d('Lari cepat (sprint)', ['Aba-aba: bersedia – siap – ya!', 'Badan condong ke depan', 'Lengan diayun']), tp('Mendarat dengan dua kaki dan lutut sedikit ditekuk agar tidak cedera.')],
        soal: [['Tahap lompat jauh setelah tolakan adalah…', 'melayang', 'awalan', 'mendarat', 'pemanasan']],
        resep: [T([['awalan', 'tahap pertama'], ['tolakan', 'tahap kedua'], ['melayang', 'tahap ketiga'], ['mendarat', 'tahap keempat']], ['Dalam lompat jauh, {a} adalah…'], ['Dalam lompat jauh, {b} adalah…']),
          T([['bersedia', 'aba-aba pertama'], ['siap', 'aba-aba kedua'], ['ya (atau bunyi peluit/pistol)', 'aba-aba ketiga (mulai berlari)']], ['Dalam lari cepat, "{a}" adalah…'], ['Dalam lari cepat, {b} adalah…']),
          P('atletik', ['Lompat jauh mendarat di bak pasir.', 'Tolakan lompat jauh memakai satu kaki.', 'Lari cepat disebut juga sprint.', 'Saat lari cepat, lengan diayun.', 'Mendarat dengan lutut sedikit ditekuk mengurangi cedera.'], ['Lompat jauh mendarat di kolam renang.', 'Tolakan lompat jauh memakai dua tangan.', 'Lari cepat dilakukan sambil berjalan santai.', 'Saat lari cepat, tangan dimasukkan ke saku.', 'Mendarat dengan kaki lurus kaku lebih aman.'])] },
    ] },
    { s: 2, id: 'senam-sehat', nama: 'Senam dan Hidup Sehat', ikon: '🤸', pelajaran: [
      { id: 'senam-lantai', judul: 'Senam Lantai: Guling Depan dan Sikap Lilin', ikon: '🤸', ringkasan: 'Gerakan dasar senam lantai di atas matras.',
        bisa: ['Melakukan guling depan dengan aman', 'Melakukan sikap lilin'],
        langkah: [d('Guling depan', ['Jongkok, kedua tangan di matras', 'Masukkan dagu ke dada', 'Dorong dengan kaki, berguling ke depan', 'Kembali ke posisi jongkok']), d('Sikap lilin', ['Berbaring telentang', 'Angkat kedua kaki lurus ke atas', 'Topang pinggang dengan kedua tangan']), tp('Senam lantai selalu dilakukan di atas matras dan dengan pengawasan guru.')],
        soal: [['Saat guling depan, dagu harus…', 'dimasukkan ke dada', 'diangkat ke atas', 'menyentuh matras lebih dulu', 'ditolehkan ke samping']],
        resep: [T([['jongkok dengan tangan di matras', 'guling depan langkah 1'], ['memasukkan dagu ke dada', 'guling depan langkah 2'], ['mendorong dengan kaki lalu berguling', 'guling depan langkah 3'], ['kembali ke posisi jongkok', 'guling depan langkah 4']], ['"{a}" adalah…'], ['Gerakan untuk {b} adalah…']),
          P('senam lantai', ['Senam lantai dilakukan di atas matras.', 'Saat guling depan, dagu dimasukkan ke dada.', 'Pada sikap lilin, pinggang ditopang dengan tangan.', 'Senam lantai melatih kelenturan tubuh.', 'Pemanasan dilakukan sebelum senam.'], ['Senam lantai dilakukan di atas aspal.', 'Saat guling depan, kepala bagian atas yang menumpu.', 'Sikap lilin dilakukan sambil berdiri.', 'Senam lantai tidak memerlukan pemanasan.', 'Guling depan dilakukan dengan dagu diangkat.'])] },
      { id: 'penyakit-menular', judul: 'Mencegah Penyakit Menular', ikon: '🦠', ringkasan: 'Penyakit seperti flu, diare, dan demam berdarah bisa dicegah dengan hidup bersih.',
        bisa: ['Menyebutkan cara penularan dan pencegahan penyakit'],
        langkah: [d('Penyakit dan penularannya', ['Flu/batuk: lewat percikan bersin dan batuk', 'Diare: lewat makanan dan minuman kotor', 'Demam berdarah: lewat gigitan nyamuk Aedes aegypti', 'Cacingan: lewat tangan dan kaki yang kotor']), d('3M Plus (demam berdarah)', ['Menguras tempat penampungan air', 'Menutup tempat penampungan air', 'Mendaur ulang barang bekas', 'Plus: memakai losion antinyamuk, menanam tanaman pengusir nyamuk'])],
        soal: [['Demam berdarah ditularkan oleh…', 'nyamuk Aedes aegypti', 'lalat', 'kucing', 'air hujan']],
        resep: [T([['flu', 'percikan bersin dan batuk'], ['diare', 'makanan dan minuman yang kotor'], ['demam berdarah', 'gigitan nyamuk Aedes aegypti'], ['cacingan', 'tangan dan kaki yang kotor'], ['malaria', 'gigitan nyamuk Anopheles']], ['Penyakit {a} menular melalui…'], ['Penyakit yang menular melalui {b} adalah…']),
          ...SIKAP('mencegah penyakit', ['Menutup mulut dengan lengan saat batuk.', 'Mencuci tangan dengan sabun.', 'Menguras bak mandi seminggu sekali.', 'Memakai alas kaki saat bermain di tanah.', 'Minum air yang sudah dimasak.', 'Memotong kuku secara rutin.'], ['Batuk tanpa menutup mulut.', 'Jajan makanan yang dihinggapi lalat.', 'Membiarkan genangan air di kaleng bekas.', 'Bermain di tanah tanpa alas kaki lalu makan tanpa cuci tangan.', 'Minum air mentah dari sungai.', 'Membiarkan kuku panjang dan kotor.'])] },
    ] },
  ],
};

// ===================================================================== BAHASA INGGRIS
const ANGKA_EN = [['one', '1'], ['two', '2'], ['three', '3'], ['four', '4'], ['five', '5'], ['six', '6'], ['seven', '7'], ['eight', '8'], ['nine', '9'], ['ten', '10'], ['eleven', '11'], ['twelve', '12'], ['thirteen', '13'], ['fourteen', '14'], ['fifteen', '15'], ['sixteen', '16'], ['seventeen', '17'], ['eighteen', '18'], ['nineteen', '19'], ['twenty', '20']];
const WARNA_EN = [['red', 'merah'], ['blue', 'biru'], ['green', 'hijau'], ['yellow', 'kuning'], ['black', 'hitam'], ['white', 'putih'], ['pink', 'merah muda'], ['orange', 'oranye'], ['purple', 'ungu'], ['brown', 'cokelat']];
const KELUARGA_EN = [['father', 'ayah'], ['mother', 'ibu'], ['brother', 'saudara laki-laki'], ['sister', 'saudara perempuan'], ['grandfather', 'kakek'], ['grandmother', 'nenek'], ['uncle', 'paman'], ['aunt', 'bibi'], ['baby', 'bayi'], ['family', 'keluarga']];
const KELAS_EN = [['book', 'buku'], ['pen', 'pulpen'], ['pencil', 'pensil'], ['eraser', 'penghapus'], ['ruler', 'penggaris'], ['bag', 'tas'], ['chair', 'kursi'], ['table', 'meja'], ['board', 'papan tulis'], ['door', 'pintu'], ['teacher', 'guru'], ['student', 'murid']];
const HEWAN_EN = [['cat', 'kucing'], ['dog', 'anjing'], ['bird', 'burung'], ['fish', 'ikan'], ['cow', 'sapi'], ['chicken', 'ayam'], ['duck', 'bebek'], ['rabbit', 'kelinci'], ['goat', 'kambing'], ['horse', 'kuda'], ['elephant', 'gajah'], ['tiger', 'harimau'], ['lion', 'singa'], ['bear', 'beruang'], ['snake', 'ular'], ['frog', 'katak'], ['butterfly', 'kupu-kupu']];
const kosakata = (daftar) => [TA(daftar, ['Arti kata "{a}" adalah…', '"{a}" dalam bahasa Indonesia adalah…'], ['Bahasa Inggris dari "{b}" adalah…'])];
const bahasaInggris = {
  id: 'bahasa-inggris', nama: 'Bahasa Inggris', ikon: '🇬🇧', warna: '#0ea5e9', ket: 'Sapaan, angka, warna, keluarga, benda di kelas, dan hewan',
  bab: [
    { s: 1, id: 'greetings', nama: 'Greetings — Sapaan', ikon: '👋', pelajaran: [
      { id: 'sapaan', judul: 'Hello! Sapaan dan Perkenalan', ikon: '👋', ringkasan: 'Menyapa, berkenalan, dan menanyakan kabar dalam bahasa Inggris.',
        bisa: ['Menyapa sesuai waktu', 'Memperkenalkan diri dalam bahasa Inggris'],
        langkah: [en('Hello!', 'Halo!'), en('Good morning!', 'Selamat pagi!'), en('Good afternoon!', 'Selamat siang/sore!'), en('Good evening!', 'Selamat malam! (saat bertemu)'), en('Good night!', 'Selamat tidur! (saat berpisah malam)'), en('My name is Dina.', 'Nama saya Dina.'), en('How are you?', 'Apa kabar?'), en('I am fine, thank you.', 'Saya baik, terima kasih.'), en('Goodbye!', 'Selamat tinggal!')],
        soal: [['Saat bertemu guru pada pagi hari, kita berkata…', 'Good morning!', 'Good night!', 'Goodbye!', 'Good evening!']],
        resep: [TA([['Good morning', 'Selamat pagi'], ['Good afternoon', 'Selamat siang/sore'], ['Good evening', 'Selamat malam (saat bertemu)'], ['Good night', 'Selamat tidur (saat berpisah malam)'], ['Goodbye', 'Selamat tinggal'], ['Thank you', 'Terima kasih'], ['How are you?', 'Apa kabar?'], ['My name is…', 'Nama saya…']], ['Arti "{a}" adalah…'], ['Bahasa Inggris dari "{b}" adalah…'])] },
    ] },
    { s: 1, id: 'numbers-colors', nama: 'Numbers and Colors', ikon: '🔢', pelajaran: [
      { id: 'angka-inggris', judul: 'Numbers 1–20', ikon: '🔢', ringkasan: 'Angka satu sampai dua puluh dalam bahasa Inggris.',
        bisa: ['Menyebutkan angka 1–20 dalam bahasa Inggris'],
        langkah: [en('one, two, three, four, five', '1, 2, 3, 4, 5'), en('six, seven, eight, nine, ten', '6, 7, 8, 9, 10'), en('eleven, twelve, thirteen, fourteen, fifteen', '11, 12, 13, 14, 15'), en('sixteen, seventeen, eighteen, nineteen, twenty', '16, 17, 18, 19, 20'), tp('Angka 13–19 berakhiran "-teen".')],
        soal: [['"Twelve" adalah angka…', '12', '20', '2', '11']],
        resep: [TA(ANGKA_EN, ['"{a}" adalah angka…'], ['Angka {b} dalam bahasa Inggris adalah…'])] },
      { id: 'warna-inggris', judul: 'Colors', ikon: '🎨', ringkasan: 'Nama-nama warna dalam bahasa Inggris.',
        bisa: ['Menyebutkan warna dalam bahasa Inggris'],
        langkah: WARNA_EN.map(([a, b]) => en(a, b)),
        soal: [['"Yellow" artinya…', 'kuning', 'hijau', 'merah', 'biru']],
        resep: kosakata(WARNA_EN) },
    ] },
    { s: 2, id: 'my-family', nama: 'My Family and Classroom', ikon: '👨‍👩‍👧', pelajaran: [
      { id: 'keluarga-inggris', judul: 'My Family', ikon: '👨‍👩‍👧', ringkasan: 'Anggota keluarga dalam bahasa Inggris.',
        bisa: ['Menyebutkan anggota keluarga dalam bahasa Inggris'],
        langkah: [...KELUARGA_EN.map(([a, b]) => en(a, b)), en('This is my mother.', 'Ini ibu saya.')],
        soal: [['"Grandmother" artinya…', 'nenek', 'kakek', 'ibu', 'bibi']],
        resep: kosakata(KELUARGA_EN) },
      { id: 'kelas-inggris', judul: 'In the Classroom', ikon: '🏫', ringkasan: 'Benda-benda di kelas dalam bahasa Inggris.',
        bisa: ['Menyebutkan benda di kelas dalam bahasa Inggris'],
        langkah: [...KELAS_EN.map(([a, b]) => en(a, b)), en('This is a book.', 'Ini sebuah buku.')],
        soal: [['"Eraser" artinya…', 'penghapus', 'penggaris', 'pensil', 'tas']],
        resep: kosakata(KELAS_EN) },
    ] },
    { s: 2, id: 'animals', nama: 'Animals', ikon: '🐘', pelajaran: [
      { id: 'hewan-inggris', judul: 'Animals Around Us', ikon: '🐘', ringkasan: 'Nama-nama hewan dalam bahasa Inggris.',
        bisa: ['Menyebutkan nama hewan dalam bahasa Inggris'],
        langkah: [...HEWAN_EN.map(([a, b]) => en(a, b)), en('It is a cat.', 'Itu seekor kucing.')],
        soal: [['"Rabbit" artinya…', 'kelinci', 'kambing', 'katak', 'kuda']],
        resep: kosakata(HEWAN_EN) },
    ] },
  ],
};


// ===================================================================== BAHAN TAMBAHAN (≥ 200 variasi per pelajaran)
const TAMBAH = {
  'ide-pokok': [T([['kalimat utama di awal paragraf', 'paragraf deduktif'], ['kalimat utama di akhir paragraf', 'paragraf induktif'], ['kalimat utama di awal dan akhir paragraf', 'paragraf campuran']], ['Paragraf dengan {a} disebut…'], ['Letak kalimat utama pada {b} adalah…'])],
  'timun-mas': [P('dongeng Timun Mas', ['Timun Mas lahir dari buah timun emas.', 'Raksasa menagih janji Mbok Srini.', 'Garam berubah menjadi lautan.', 'Jarum berubah menjadi hutan bambu.', 'Raksasa tenggelam di lumpur mendidih.', 'Timun Mas hidup bahagia bersama ibunya.'], ['Timun Mas lahir dari buah semangka.', 'Mbok Srini adalah raksasa.', 'Garam berubah menjadi gunung.', 'Terasi berubah menjadi hutan bambu.', 'Timun Mas dimakan raksasa.', 'Raksasa menjadi teman baik Timun Mas.'])],
  'teks-prosedur': [T([['siapkan', 'kata perintah'], ['masukkan', 'kata perintah'], ['aduk', 'kata perintah'], ['tuangkan', 'kata perintah'], ['potong', 'kata perintah'], ['pertama', 'kata urutan'], ['kemudian', 'kata urutan'], ['setelah itu', 'kata urutan'], ['terakhir', 'kata urutan']], ['Dalam teks petunjuk, "{a}" termasuk…'], ['Contoh {b} dalam teks petunjuk adalah…'])],
  'surat-undangan': [P('surat undangan', ['Undangan memuat nama acara.', 'Undangan memuat hari dan tanggal acara.', 'Undangan memuat waktu acara.', 'Undangan memuat tempat acara.', 'Surat diawali dengan salam pembuka.', 'Nama pengirim ditulis di akhir surat.'], ['Undangan tidak perlu mencantumkan tempat acara.', 'Salam penutup ditulis di awal surat.', 'Nama pengirim ditulis di tengah isi surat.', 'Undangan tidak perlu menyebut waktu acara.', 'Tanggal surat ditulis paling akhir setelah nama.', 'Surat tidak memerlukan isi.'])],
  'gaya': [P('gaya', ['Gaya dapat membuat benda diam menjadi bergerak.', 'Gaya dapat mengubah bentuk benda.', 'Gaya dapat mengubah arah gerak benda.', 'Gravitasi menarik benda ke bawah.', 'Magnet menarik benda dari besi.', 'Gaya gesek memperlambat gerak benda.', 'Membuka laci memakai gaya tarik.'], ['Gaya tidak dapat mengubah bentuk benda.', 'Magnet dapat menarik kayu.', 'Gravitasi mendorong benda ke atas langit.', 'Gaya gesek mempercepat benda tanpa batas.', 'Mendorong troli memakai gaya tarik.', 'Benda jatuh karena gaya magnet bumi saja.', 'Gaya hanya bisa dilakukan oleh mesin.']),
    T([['menendang bola diam hingga bergerak', 'benda diam menjadi bergerak'], ['menangkap bola yang meluncur', 'benda bergerak menjadi diam'], ['memukul bola kasti yang datang', 'arah gerak benda berubah'], ['meremas plastisin', 'bentuk benda berubah'], ['menginjak kaleng bekas', 'bentuk benda berubah'], ['mendorong mobil mainan', 'benda diam menjadi bergerak']], ['Kegiatan "{a}" menunjukkan gaya dapat…'])],
  'arah-mata-angin': [P('arah mata angin', ['Matahari terbit di timur.', 'Matahari terbenam di barat.', 'Kompas dipakai untuk menunjukkan arah.', 'Jarum kompas menunjuk ke arah utara.', 'Tenggara terletak di antara timur dan selatan.', 'Denah menggambarkan letak tempat dilihat dari atas.'], ['Matahari terbit di barat.', 'Jarum kompas selalu menunjuk ke barat.', 'Tenggara terletak di antara barat dan utara.', 'Denah digambar dari samping.', 'Kompas dipakai untuk mengukur suhu.', 'Matahari terbenam di timur.'])],
  'arti-simbol': [T([['bintang', 'sila pertama'], ['rantai', 'sila kedua'], ['pohon beringin', 'sila ketiga'], ['kepala banteng', 'sila keempat'], ['padi dan kapas', 'sila kelima']], ['Simbol {a} adalah lambang…'], ['Simbol {b} adalah…']),
    P('simbol Pancasila', ['Bintang bermakna cahaya kerohanian.', 'Rantai melambangkan hubungan manusia yang saling membantu.', 'Pohon beringin melambangkan persatuan.', 'Kepala banteng melambangkan musyawarah.', 'Padi dan kapas melambangkan keadilan sosial.', 'Rantai terdiri atas mata rantai bulat dan persegi.'], ['Bintang melambangkan musyawarah.', 'Pohon beringin melambangkan keadilan sosial.', 'Kepala banteng melambangkan kerohanian.', 'Padi dan kapas melambangkan persatuan.', 'Rantai melambangkan hewan yang suka berkumpul.', 'Bintang adalah simbol sila kelima.'])],
  'warna-primer-sekunder': [P('warna', ['Merah, kuning, dan biru adalah warna primer.', 'Hijau dibuat dari kuning dan biru.', 'Oranye dibuat dari merah dan kuning.', 'Ungu dibuat dari merah dan biru.', 'Merah memberi kesan panas atau semangat.', 'Biru memberi kesan sejuk dan tenang.', 'Warna sekunder adalah hasil campuran dua warna primer.'], ['Hijau adalah warna primer.', 'Oranye dibuat dari biru dan hijau.', 'Ungu dibuat dari kuning dan hijau.', 'Biru termasuk warna panas.', 'Merah memberi kesan dingin.', 'Warna primer dibuat dari campuran warna sekunder.', 'Kuning dan biru menghasilkan merah.']),
    T([['api unggun', 'warna panas'], ['matahari terbenam', 'warna panas'], ['laut dalam', 'warna dingin'], ['hutan lebat', 'warna dingin'], ['langit malam', 'warna dingin'], ['buah jeruk', 'warna panas']], ['Untuk melukis {a}, warna yang cocok adalah…'])],
  'gambar-ilustrasi': [T([['komik', 'gambar berurutan disertai balon kata'], ['ilustrasi buku cerita', 'gambar yang menjelaskan isi cerita'], ['karikatur', 'gambar lucu yang melebih-lebihkan ciri seseorang'], ['poster', 'gambar dan tulisan berisi ajakan']], ['{a} adalah…'], ['Karya berupa {b} disebut…'])],
  'melipat-menggunting': [P('kerajinan kertas', ['Origami adalah seni melipat kertas.', 'Kertas lipat berbentuk persegi.', 'Kolase dibuat dengan cara menempel.', 'Gunting berujung tumpul lebih aman untuk anak.', 'Lem dipakai untuk menempel potongan kertas.'], ['Origami adalah seni membakar kertas.', 'Kolase dibuat dengan cara melipat saja.', 'Gunting tajam lebih aman untuk bercanda.', 'Origami harus memakai lem dan paku.', 'Kertas lipat selalu berbentuk lingkaran.']),
    T([['burung bangau', 'origami'], ['kapal', 'origami'], ['katak lompat', 'origami'], ['gambar dari sobekan kertas warna', 'kolase'], ['gambar dari daun kering', 'kolase'], ['gambar dari kepingan kertas kecil berjarak rapi', 'mozaik']], ['Karya "{a}" dibuat dengan teknik…'])],
  'lompat-jauh': [T([['lompat jauh', 'bak pasir'], ['lari cepat', 'lintasan lari'], ['lompat tinggi', 'matras busa tebal'], ['lempar lembing', 'lapangan rumput luas'], ['renang', 'kolam renang']], ['Cabang olahraga {a} dilakukan di…'], ['Di {b} biasanya dilakukan…'])],
  'senam-lantai': [T([['guling depan', 'berguling ke depan dengan dagu masuk ke dada'], ['guling belakang', 'berguling ke belakang dengan tangan menumpu di samping telinga'], ['sikap lilin', 'berbaring lalu mengangkat kaki lurus ke atas dengan pinggang ditopang'], ['kayang', 'melengkungkan badan ke belakang dengan tangan dan kaki menumpu'], ['berdiri dengan kepala', 'kepala dan tangan menumpu, kaki lurus ke atas']], ['Gerakan {a} adalah…'], ['Gerakan "{b}" disebut…'])],
};
TAMBAH['gambar-ilustrasi'].push(P('jenis gambar', ['Komik memakai balon kata.', 'Karikatur melebih-lebihkan ciri seseorang.', 'Poster berisi ajakan.', 'Ilustrasi buku cerita menjelaskan isi cerita.', 'Gambar ilustrasi bisa dibuat dengan pensil warna.'], ['Komik tidak pernah memakai gambar.', 'Poster tidak boleh memuat tulisan.', 'Karikatur harus sangat mirip foto aslinya tanpa dilebihkan.', 'Ilustrasi tidak berhubungan dengan cerita.', 'Gambar ilustrasi hanya bisa dibuat dengan komputer.']));
TAMBAH['lompat-jauh'].push(P('lari cepat', ['Lari cepat dimulai dengan aba-aba bersedia, siap, ya.', 'Pelari harus tetap di lintasannya.', 'Badan condong ke depan saat berlari cepat.', 'Pandangan lurus ke depan saat berlari.'], ['Pelari boleh pindah ke lintasan lawan.', 'Lari cepat dimulai tanpa aba-aba kapan saja.', 'Saat lari cepat, pandangan ke belakang terus.', 'Lari cepat dilakukan sambil melompat-lompat.']), T([['lari cepat', 'kecepatan'], ['lari jarak jauh', 'daya tahan'], ['lompat jauh', 'daya ledak otot kaki'], ['senam kelenturan', 'kelenturan'], ['push-up', 'kekuatan otot lengan']], ['Olahraga {a} terutama melatih…'], ['Olahraga yang terutama melatih {b} adalah…']));
TAMBAH['senam-lantai'].push(P('keselamatan senam lantai', ['Senam lantai dilakukan di atas matras.', 'Pemanasan dilakukan sebelum senam lantai.', 'Guru atau teman membantu menjaga saat latihan.', 'Pakaian olahraga membuat gerakan lebih leluasa.', 'Benda tajam di saku dikeluarkan sebelum senam.'], ['Senam lantai dilakukan di atas lantai keramik tanpa alas.', 'Pemanasan tidak diperlukan sebelum senam.', 'Berguling sambil membawa pensil di saku itu aman.', 'Senam lantai sebaiknya dilakukan sendirian tanpa pengawasan.', 'Memakai rok panjang membuat senam lebih aman.']));
for (const m of [bahasaIndonesia, matematika, ipas, pancasila, seniRupa, pjok, bahasaInggris])
  for (const b of m.bab) for (const pl of b.pelajaran) if (TAMBAH[pl.id]) pl.resep = [...(pl.resep ?? []), ...TAMBAH[pl.id]];

export default {
  dir: '03-sd/03-kelas-3',
  info: { nama: 'Kelas 3', ikon: '3️⃣', keterangan: 'Fase B · Bilangan sampai 10.000, IPAS, Bahasa Inggris, dan budaya' },
  bank: bankDasar,
  permainan: permainanSD,
  mapel: [bahasaIndonesia, matematika, ipas, pancasila, seniRupa, pjok, bahasaInggris],
};
