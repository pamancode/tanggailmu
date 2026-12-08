// SD KELAS 4 (Fase B Kurikulum Merdeka, akhir) — Semester 1 & 2.
// Mapel: Bahasa Indonesia, Matematika, IPAS, Pendidikan Pancasila, Seni Rupa, PJOK, Bahasa Inggris.
import { bankDasar, permainanSD, t, c, d, tp, en, P, T, TA, SIKAP } from './_alat.mjs';

// ===================================================================== BAHASA INDONESIA
const SINONIM = [['pandai', 'pintar'], ['indah', 'elok'], ['gembira', 'senang'], ['cepat', 'lekas'], ['sedih', 'pilu'], ['hadiah', 'kado'], ['rumah', 'kediaman'], ['bohong', 'dusta'], ['wanita', 'perempuan'], ['marah', 'murka'], ['ibu', 'bunda'], ['sunyi', 'sepi'], ['benar', 'betul'], ['pria', 'laki-laki']];
const ANTONIM = [['tinggi', 'rendah'], ['panas', 'dingin'], ['siang', 'malam'], ['kaya', 'miskin'], ['rajin', 'malas'], ['maju', 'mundur'], ['buka', 'tutup'], ['naik', 'turun'], ['kuat', 'lemah'], ['jujur', 'curang'], ['terang', 'gelap'], ['masuk', 'keluar'], ['lama', 'baru'], ['ramai', 'sepi'], ['pandai', 'bodoh'], ['tebal', 'tipis']];
const KONJUNGSI = [['Ibu membeli bayam dan wortel.', 'dan'], ['Adik ingin bermain, tetapi hujan turun deras.', 'tetapi'], ['Ia tidak masuk sekolah karena sakit.', 'karena'], ['Hujan turun deras sehingga jalan tergenang.', 'sehingga'], ['Kamu memilih teh atau susu?', 'atau'], ['Kami berdoa sebelum belajar.', 'sebelum'], ['Kakak tidur sesudah mengerjakan PR.', 'sesudah'], ['Ayah membaca koran sementara ibu memasak.', 'sementara']];
const HUBUNGAN = [['Ibu membeli bayam dan wortel.', 'penambahan (menggabungkan)'], ['Adik ingin bermain, tetapi hujan turun deras.', 'pertentangan'], ['Ia tidak masuk sekolah karena sakit.', 'sebab'], ['Hujan turun deras sehingga jalan tergenang.', 'akibat'], ['Kamu memilih teh atau susu?', 'pilihan'], ['Kami berdoa sebelum belajar.', 'waktu'], ['Rani tidak ikut lomba karena kakinya terkilir.', 'sebab'], ['Doni lupa membawa payung sehingga bajunya basah.', 'akibat'], ['Rumahnya jauh, tetapi ia tidak pernah terlambat.', 'pertentangan'], ['Kita bisa naik bus atau kereta.', 'pilihan']];
const bahasaIndonesia = {
  id: 'bahasa-indonesia', nama: 'Bahasa Indonesia', ikon: '📖', warna: '#ef4444', ket: 'Kalimat utama, sinonim-antonim, berita, kata hubung, puisi, dan pantun',
  bab: [
    { s: 1, id: 'paragraf', nama: 'Kalimat Utama dan Penjelas', ikon: '📄', pelajaran: [
      { id: 'utama-penjelas', judul: 'Kalimat Utama dan Kalimat Penjelas', ikon: '🔎', ringkasan: 'Kalimat utama memuat ide pokok; kalimat penjelas menerangkannya.',
        bisa: ['Menunjukkan kalimat utama dan kalimat penjelas', 'Menentukan letak kalimat utama'],
        langkah: [t('Kalimat utama berisi ide pokok paragraf. Kalimat penjelas memberi keterangan, contoh, atau alasan untuk kalimat utama.', 'Dua jenis kalimat'),
          c('Contoh', '(1) Lingkungan sekolah kami asri. (2) Banyak pohon rindang di halaman. (3) Taman bunga tertata rapi. (4) Udaranya sejuk.\n\nKalimat utama: (1). Kalimat penjelas: (2), (3), (4).'),
          d('Letak kalimat utama', ['Di awal paragraf → paragraf deduktif', 'Di akhir paragraf → paragraf induktif', 'Di awal dan akhir → paragraf campuran'])],
        soal: [['Kalimat yang berisi ide pokok disebut kalimat…', 'utama', 'penjelas', 'tanya', 'seru']],
        resep: [T([['Lingkungan sekolah kami asri.', 'kalimat utama'], ['Banyak pohon rindang di halaman.', 'kalimat penjelas'], ['Taman bunga tertata rapi.', 'kalimat penjelas'], ['Udaranya sejuk.', 'kalimat penjelas']], ['Pada paragraf "Lingkungan sekolah kami asri. Banyak pohon rindang di halaman. Taman bunga tertata rapi. Udaranya sejuk.", kalimat "{a}" adalah…']),
          T([['Kebun Paman ditanami cabai, tomat, dan terong. Ada juga pohon mangga di sudut kebun. Jadi, kebun Paman ditanami berbagai tanaman.', 'paragraf induktif (kalimat utama di akhir)'], ['Kucingku sangat manja. Ia suka tidur di pangkuanku. Ia selalu mengeong minta dielus.', 'paragraf deduktif (kalimat utama di awal)'], ['Membaca itu penting. Membaca menambah pengetahuan. Membaca juga melatih daya pikir. Karena itu, membaca sangat penting.', 'paragraf campuran (kalimat utama di awal dan akhir)'], ['Pasar itu selalu ramai. Pedagang berjualan sejak subuh. Pembeli datang silih berganti.', 'paragraf deduktif (kalimat utama di awal)'], ['Andi bangun pagi. Ia membersihkan kamar. Ia membantu ibu menyapu. Andi memang anak yang rajin.', 'paragraf induktif (kalimat utama di akhir)']], ['Paragraf "{a}" termasuk…']),
          P('kalimat utama dan penjelas', ['Kalimat utama memuat ide pokok.', 'Satu paragraf memiliki satu kalimat utama.', 'Kalimat penjelas mendukung kalimat utama.', 'Paragraf deduktif diawali kalimat utama.', 'Paragraf induktif diakhiri kalimat utama.'], ['Kalimat penjelas memuat ide pokok.', 'Satu paragraf harus memiliki tiga kalimat utama.', 'Paragraf induktif diawali kalimat utama.', 'Kalimat penjelas tidak berhubungan dengan kalimat utama.', 'Paragraf deduktif diakhiri kalimat utama.'])] },
    ] },
    { s: 1, id: 'makna-kata', nama: 'Sinonim dan Antonim', ikon: '🔁', pelajaran: [
      { id: 'sinonim-antonim', judul: 'Persamaan dan Lawan Kata', ikon: '🔁', ringkasan: 'Sinonim adalah kata yang maknanya sama; antonim adalah kata yang maknanya berlawanan.',
        bisa: ['Menyebutkan sinonim sebuah kata', 'Menyebutkan antonim sebuah kata'],
        langkah: [d('Sinonim (persamaan kata)', SINONIM.slice(0, 6).map(([a, b]) => `${a} = ${b}`)), d('Antonim (lawan kata)', ANTONIM.slice(0, 6).map(([a, b]) => `${a} >< ${b}`))],
        soal: [['Sinonim kata "pandai" adalah…', 'pintar', 'bodoh', 'malas', 'lambat']],
        resep: [T(SINONIM, ['Sinonim kata "{a}" adalah…', 'Persamaan kata "{a}" adalah…'], ['Sinonim kata "{b}" adalah…']),
          T(ANTONIM, ['Antonim kata "{a}" adalah…', 'Lawan kata "{a}" adalah…'], ['Antonim kata "{b}" adalah…'])] },
    ] },
    { s: 1, id: 'berita', nama: 'Teks Berita Sederhana', ikon: '📰', pelajaran: [
      { id: 'adiksimba', judul: 'Unsur Berita (5W + 1H)', ikon: '📰', ringkasan: 'Berita menjawab apa, siapa, kapan, di mana, mengapa, dan bagaimana.',
        bisa: ['Menemukan unsur apa, siapa, kapan, di mana, mengapa, bagaimana dalam berita'],
        langkah: [c('Contoh berita', 'Pada hari Sabtu, 12 Oktober 2026, siswa SD Melati menanam 100 pohon di tepi Sungai Ciliwung. Kegiatan ini dilakukan karena tepi sungai mulai longsor. Siswa menanam bibit trembesi dibantu warga dan petugas kebersihan.'),
          d('Unsur berita (ADIKSIMBA)', ['Apa: menanam 100 pohon', 'Di mana: tepi Sungai Ciliwung', 'Kapan: Sabtu, 12 Oktober 2026', 'Siapa: siswa SD Melati', 'Mengapa: tepi sungai mulai longsor', 'Bagaimana: menanam bibit trembesi dibantu warga'])],
        soal: [['Pada contoh berita, kegiatan dilakukan karena…', 'tepi sungai mulai longsor', 'ada lomba', 'hari libur', 'sungai banjir besar']],
        resep: [T([['Apa kegiatannya?', 'menanam 100 pohon'], ['Di mana kegiatannya?', 'tepi Sungai Ciliwung'], ['Kapan kegiatannya?', 'Sabtu, 12 Oktober 2026'], ['Siapa yang melakukannya?', 'siswa SD Melati'], ['Mengapa kegiatan dilakukan?', 'tepi sungai mulai longsor'], ['Bagaimana kegiatannya?', 'menanam bibit trembesi dibantu warga']], ['Berita penanaman pohon: {a}']),
          T([['Kapan', 'waktu kejadian'], ['Di mana', 'tempat kejadian'], ['Siapa', 'pelaku atau tokoh'], ['Mengapa', 'sebab atau alasan'], ['Bagaimana', 'cara atau proses kejadian'], ['Apa', 'peristiwa yang terjadi']], ['Pertanyaan "{a}" dalam berita menanyakan…'], ['Kata tanya untuk menanyakan {b} adalah…'])] },
    ] },
    { s: 2, id: 'kata-hubung', nama: 'Kata Hubung', ikon: '🔗', pelajaran: [
      { id: 'konjungsi', judul: 'Dan, Tetapi, Karena, Sehingga', ikon: '🔗', ringkasan: 'Kata hubung (konjungsi) menghubungkan kata atau kalimat.',
        bisa: ['Memilih kata hubung yang tepat dalam kalimat'],
        langkah: [d('Kata hubung dan gunanya', ['dan: menggabungkan', 'atau: memilih', 'tetapi: berlawanan', 'karena: sebab', 'sehingga: akibat', 'sebelum, sesudah, sementara: waktu'])],
        soal: [['Ia tidak masuk sekolah ___ sakit. Kata hubung yang tepat adalah…', 'karena', 'tetapi', 'atau', 'sehingga']],
        resep: [T(KONJUNGSI, ['Kata hubung dalam kalimat "{a}" adalah…']), T(HUBUNGAN, ['Kata hubung dalam kalimat "{a}" menyatakan hubungan…']),
          T([['dan', 'menggabungkan'], ['atau', 'memilih'], ['tetapi', 'menyatakan hal berlawanan'], ['karena', 'menyatakan sebab'], ['sehingga', 'menyatakan akibat']], ['Kata hubung "{a}" berguna untuk…'], ['Kata hubung untuk {b} adalah…'])] },
    ] },
    { s: 2, id: 'puisi-pantun', nama: 'Puisi dan Pantun', ikon: '🎭', pelajaran: [
      { id: 'puisi', judul: 'Bait, Larik, dan Rima Puisi', ikon: '🖋️', ringkasan: 'Puisi tersusun atas bait dan larik, dan sering memakai rima (persamaan bunyi).',
        bisa: ['Menyebutkan bait, larik, dan rima', 'Membaca puisi dengan ekspresi'],
        langkah: [c('Puisi "Ibu"', 'Ibu, engkau pelita hatiku\nCahaya di setiap langkahku\nKasihmu tak pernah layu\nSepanjang waktu selalu baru'),
          d('Istilah puisi', ['Larik: satu baris puisi', 'Bait: kumpulan larik', 'Rima: persamaan bunyi di akhir larik (hatiku – langkahku)']), tp('Saat membaca puisi, perhatikan lafal, intonasi, dan ekspresi wajah.')],
        soal: [['Satu baris dalam puisi disebut…', 'larik', 'bait', 'rima', 'judul']],
        resep: [T([['larik', 'satu baris dalam puisi'], ['bait', 'kumpulan beberapa larik'], ['rima', 'persamaan bunyi dalam puisi'], ['judul', 'nama atau kepala puisi'], ['lafal', 'cara mengucapkan kata'], ['intonasi', 'tinggi rendahnya suara'], ['ekspresi', 'mimik wajah sesuai isi puisi']], ['Dalam puisi, {a} adalah…'], ['Dalam puisi, {b} disebut…']),
          T([['bulan', 'jalan'], ['sekolah', 'sejarah'], ['pagi', 'lagi'], ['bintang', 'datang'], ['malam', 'dalam'], ['pintu', 'waktu'], ['dengar', 'lebar'], ['bunga', 'mata']], ['Kata yang berima akhir dengan "{a}" adalah…'])] },
      { id: 'pantun', judul: 'Pantun', ikon: '🎐', ringkasan: 'Pantun terdiri atas 4 baris berima a-b-a-b: 2 baris sampiran dan 2 baris isi.',
        bisa: ['Membedakan sampiran dan isi pantun', 'Menyebutkan ciri pantun'],
        langkah: [c('Contoh pantun nasihat', 'Pergi ke pasar membeli tomat (a)\nTomat dibawa dalam keranjang (b)\nMari belajar dengan semangat (a)\nAgar menjadi anak cemerlang (b)\n\nBaris 1–2 = sampiran, baris 3–4 = isi.'),
          c('Contoh lain', 'Burung camar terbang tinggi (a)\nHinggap sebentar di atas dahan (b)\nRajin belajar setiap hari (a)\nSupaya pintar di masa depan (b)'),
          d('Ciri pantun', ['Satu bait terdiri atas 4 baris', 'Baris 1–2 sampiran, baris 3–4 isi', 'Rima akhir a-b-a-b', 'Setiap baris terdiri atas 8–12 suku kata']), tp('Isi pantun berada di baris ketiga dan keempat.')],
        soal: [['Isi pantun terdapat pada baris…', 'ketiga dan keempat', 'pertama dan kedua', 'pertama dan ketiga', 'kedua dan keempat']],
        resep: [T([['baris pertama', 'sampiran'], ['baris kedua', 'sampiran'], ['baris ketiga', 'isi'], ['baris keempat', 'isi']], ['Pada pantun, {a} termasuk bagian…']),
          P('ciri pantun', ['Pantun terdiri atas empat baris setiap bait.', 'Sampiran pantun ada di baris pertama dan kedua.', 'Isi pantun ada di baris ketiga dan keempat.', 'Rima pantun adalah a-b-a-b.', 'Setiap baris pantun terdiri atas 8–12 suku kata.'], ['Pantun terdiri atas dua baris setiap bait.', 'Isi pantun ada di baris pertama dan kedua.', 'Rima pantun adalah a-a-b-b.', 'Pantun tidak memiliki sampiran.', 'Setiap baris pantun harus terdiri atas 2 suku kata.'])] },
    ] },
  ],
};

// ===================================================================== MATEMATIKA
const matematika = {
  id: 'matematika', nama: 'Matematika', ikon: '🔢', warna: '#3b82f6', ket: 'Bilangan sampai 100.000, faktor & kelipatan, KPK & FPB, pecahan & desimal, keliling & luas, sudut, data',
  bab: [
    { s: 1, id: 'bilangan-besar', nama: 'Bilangan sampai 100.000', ikon: '🔢', pelajaran: [
      { id: 'puluh-ribuan', judul: 'Puluh Ribuan dan Nilai Tempat', ikon: '🧱', ringkasan: 'Bilangan lima angka, misalnya 47.362.',
        bisa: ['Membaca dan menulis bilangan sampai 100.000', 'Menentukan nilai tempat dan membandingkan bilangan'],
        langkah: [c('Uraian', '47.362 = 40.000 + 7.000 + 300 + 60 + 2\nDibaca: empat puluh tujuh ribu tiga ratus enam puluh dua'), tp('Bandingkan angka dari tempat paling kiri: 52.100 > 49.999 karena 5 puluh ribuan > 4 puluh ribuan.')],
        soal: [['Nilai angka 4 pada 47.362 adalah…', '40.000', '4.000', '400', '4']],
        resep: [{ jenis: 'nilai-angka', maks: 99999 }, { jenis: 'bandingkan', maks: 99999 },
          T([['12.500', 'dua belas ribu lima ratus'], ['20.020', 'dua puluh ribu dua puluh'], ['35.708', 'tiga puluh lima ribu tujuh ratus delapan'], ['48.000', 'empat puluh delapan ribu'], ['50.315', 'lima puluh ribu tiga ratus lima belas'], ['66.660', 'enam puluh enam ribu enam ratus enam puluh'], ['71.009', 'tujuh puluh satu ribu sembilan'], ['89.430', 'delapan puluh sembilan ribu empat ratus tiga puluh'], ['99.999', 'sembilan puluh sembilan ribu sembilan ratus sembilan puluh sembilan'], ['100.000', 'seratus ribu']], ['Bilangan {a} dibaca…'], ['"{b}" ditulis…'])] },
      { id: 'operasi-hitung', judul: 'Operasi Hitung Campuran', ikon: '🧮', ringkasan: 'Penjumlahan, pengurangan, perkalian bersusun, dan urutan operasi.',
        bisa: ['Menjumlahkan dan mengurangkan bilangan besar', 'Mengerjakan operasi hitung campuran dengan urutan yang benar'],
        langkah: [d('Urutan operasi hitung', ['Kerjakan yang di dalam kurung lebih dulu', 'Perkalian dan pembagian sama kuat: kerjakan dari kiri', 'Penjumlahan dan pengurangan sama kuat: kerjakan dari kiri']), c('Contoh', '5 + 3 × 4 = 5 + 12 = 17\n(5 + 3) × 4 = 8 × 4 = 32\n20 − 12 : 4 = 20 − 3 = 17')],
        soal: [['6 + 2 × 5 = …', '16', '40', '13', '30']],
        resep: [{ jenis: 'tambah', maks: 100000 }, { jenis: 'kurang', maks: 100000 }, { jenis: 'kali', maks: 25 },
          T([['5 + 3 × 4', '17'], ['(5 + 3) × 4', '32'], ['20 − 12 : 4', '17'], ['(20 − 12) : 4', '2'], ['6 × 3 + 2', '20'], ['6 × (3 + 2)', '30'], ['18 : 3 × 2', '12'], ['40 − 4 × 5', '20'], ['(40 − 4) : 6', '6'], ['7 + 8 : 2', '11'], ['9 × 2 − 3 × 4', '6'], ['100 − 10 × 9', '10']], ['Hasil {a} = …'])] },
    ] },
    { s: 1, id: 'faktor-kelipatan', nama: 'Faktor dan Kelipatan', ikon: '🧩', pelajaran: [
      { id: 'faktor-kelipatan', judul: 'Faktor, Kelipatan, dan Bilangan Prima', ikon: '🧩', ringkasan: 'Faktor membagi habis sebuah bilangan; kelipatan adalah hasil perkalian bilangan itu.',
        bisa: ['Menentukan faktor dan kelipatan bilangan', 'Mengenali bilangan prima'],
        langkah: [c('Faktor', 'Faktor 12 = 1, 2, 3, 4, 6, 12 (semuanya membagi habis 12)'), c('Kelipatan', 'Kelipatan 4 = 4, 8, 12, 16, 20, …'), t('Bilangan prima hanya mempunyai dua faktor: 1 dan bilangan itu sendiri. Contoh: 2, 3, 5, 7, 11, 13. Angka 1 bukan bilangan prima.', 'Bilangan prima')],
        soal: [['Faktor dari 15 adalah…', '1, 3, 5, 15', '1, 2, 3, 15', '3, 5, 10, 15', '1, 5, 10, 15']],
        resep: [{ jenis: 'faktor-kelipatan', maks: 60, mode: ['faktor', 'kelipatan', 'prima'] },
          P('faktor, kelipatan, dan prima', ['2 adalah satu-satunya bilangan prima yang genap.', '1 bukan bilangan prima.', 'Setiap bilangan adalah kelipatan dirinya sendiri.', '1 adalah faktor dari semua bilangan cacah selain nol.', '7 adalah bilangan prima.', '24 adalah kelipatan 6.'], ['9 adalah bilangan prima.', '1 adalah bilangan prima.', '5 adalah faktor dari 12.', 'Semua bilangan ganjil adalah bilangan prima.', '20 adalah kelipatan 3.', '15 adalah bilangan prima.'])] },
      { id: 'kpk-fpb', judul: 'KPK dan FPB', ikon: '🔗', ringkasan: 'KPK = kelipatan persekutuan terkecil; FPB = faktor persekutuan terbesar.',
        bisa: ['Menentukan KPK dan FPB dua bilangan', 'Memakai KPK dan FPB dalam soal cerita'],
        langkah: [c('KPK 4 dan 6', 'Kelipatan 4: 4, 8, 12, 16, 20, 24\nKelipatan 6: 6, 12, 18, 24\nKelipatan persekutuan: 12, 24, … → KPK = 12'), c('FPB 12 dan 18', 'Faktor 12: 1, 2, 3, 4, 6, 12\nFaktor 18: 1, 2, 3, 6, 9, 18\nFaktor persekutuan: 1, 2, 3, 6 → FPB = 6'),
          tp('Soal "bersamaan lagi" biasanya memakai KPK. Soal "dibagi sama banyak sebanyak-banyaknya" memakai FPB.')],
        soal: [['KPK dari 4 dan 6 adalah…', '12', '24', '2', '10']],
        resep: [{ jenis: 'faktor-kelipatan', maks: 60, mode: ['kpk', 'fpb'] },
          T([['Lampu A berkedip setiap 4 detik dan lampu B setiap 6 detik. Jika berkedip bersamaan sekarang, keduanya berkedip bersamaan lagi setelah…', '12 detik'], ['Andi berenang setiap 3 hari dan Budi setiap 5 hari. Hari ini berenang bersama. Mereka berenang bersama lagi setelah…', '15 hari'], ['Bus A berangkat setiap 10 menit dan bus B setiap 15 menit. Setelah berangkat bersama, keduanya berangkat bersama lagi setelah…', '30 menit'], ['Ada 12 apel dan 18 jeruk dibagi ke keranjang sama banyak. Banyak keranjang paling banyak adalah…', '6 keranjang'], ['Ada 20 buku dan 30 pensil dibagikan sama banyak kepada siswa. Banyak siswa paling banyak adalah…', '10 siswa'], ['Ada 16 kue cokelat dan 24 kue keju dimasukkan ke kotak sama banyak. Banyak kotak paling banyak adalah…', '8 kotak']], ['{a}'])] },
    ] },
    { s: 1, id: 'pecahan', nama: 'Pecahan dan Desimal', ikon: '🍕', pelajaran: [
      { id: 'pecahan-senilai', judul: 'Pecahan Senilai dan Menyederhanakan', ikon: '🍰', ringkasan: 'Pecahan senilai nilainya sama walau angkanya berbeda: 1/2 = 2/4 = 3/6.',
        bisa: ['Menentukan pecahan senilai', 'Menyederhanakan pecahan', 'Membandingkan pecahan'],
        langkah: [c('Pecahan senilai', '1/2 = 2/4 = 3/6 = 4/8\nKalikan (atau bagi) pembilang dan penyebut dengan bilangan yang sama.'), c('Menyederhanakan', '6/8 → bagi dengan FPB 2 → 3/4'), tp('Untuk membandingkan 2/3 dan 3/5, samakan penyebutnya: 10/15 dan 9/15, jadi 2/3 lebih besar.')],
        soal: [['Pecahan yang senilai dengan 1/2 adalah…', '3/6', '2/6', '1/4', '2/3']],
        resep: [{ jenis: 'pecahan', mode: ['senilai', 'sederhana', 'banding', 'tambah'] }] },
      { id: 'desimal', judul: 'Pecahan Desimal', ikon: '🔟', ringkasan: 'Pecahan berpenyebut 10 atau 100 dapat ditulis sebagai desimal: 3/10 = 0,3.',
        bisa: ['Mengubah pecahan persepuluhan dan perseratusan menjadi desimal'],
        langkah: [c('Contoh', '3/10 = 0,3 (nol koma tiga)\n25/100 = 0,25\n7/100 = 0,07'), tp('Di Indonesia, tanda desimal ditulis dengan koma.')],
        soal: [['7/10 dalam bentuk desimal adalah…', '0,7', '0,07', '7,0', '0,17']],
        resep: [{ jenis: 'pecahan', mode: ['desimal'] },
          T([['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/5', '0,2'], ['2/5', '0,4'], ['3/5', '0,6'], ['4/5', '0,8'], ['1/10', '0,1'], ['1/20', '0,05'], ['1/25', '0,04'], ['1/50', '0,02']], ['Pecahan {a} dalam bentuk desimal adalah…'], ['Desimal {b} dalam bentuk pecahan biasa paling sederhana adalah…'])] },
    ] },
    { s: 2, id: 'geometri', nama: 'Keliling, Luas, dan Sudut', ikon: '📐', pelajaran: [
      { id: 'keliling-luas', judul: 'Keliling dan Luas Persegi dan Persegi Panjang', ikon: '⬛', ringkasan: 'Keliling = jumlah panjang sisi; luas = banyak persegi satuan yang menutupi bangun.',
        bisa: ['Menghitung keliling persegi dan persegi panjang', 'Menghitung luas persegi dan persegi panjang'],
        langkah: [d('Rumus persegi (sisi s)', ['Keliling = 4 × s', 'Luas = s × s']), d('Rumus persegi panjang (panjang p, lebar l)', ['Keliling = 2 × (p + l)', 'Luas = p × l']), tp('Satuan luas memakai pangkat dua: cm², m².')],
        soal: [['Persegi panjang dengan panjang 8 cm dan lebar 5 cm. Luasnya…', '40 cm²', '26 cm²', '13 cm²', '80 cm²']],
        resep: [{ jenis: 'keliling-luas', maks: 15 },
          T([['keliling persegi', '4 × sisi'], ['luas persegi', 'sisi × sisi'], ['keliling persegi panjang', '2 × (panjang + lebar)'], ['luas persegi panjang', 'panjang × lebar']], ['Rumus {a} adalah…'], ['Rumus "{b}" dipakai untuk menghitung…'])] },
      { id: 'sudut', judul: 'Mengukur Sudut', ikon: '📐', ringkasan: 'Sudut diukur dengan busur derajat dalam satuan derajat (°).',
        bisa: ['Menentukan jenis sudut dari besarnya', 'Memakai busur derajat'],
        langkah: [d('Jenis sudut', ['Sudut lancip: lebih dari 0° dan kurang dari 90°', 'Sudut siku-siku: tepat 90°', 'Sudut tumpul: lebih dari 90° dan kurang dari 180°', 'Sudut lurus: tepat 180°']), tp('Letakkan titik tengah busur di titik sudut dan garis 0° berimpit dengan salah satu kaki sudut.')],
        soal: [['Sudut 120° termasuk sudut…', 'tumpul', 'lancip', 'siku-siku', 'lurus']],
        resep: [T([['30°', 'sudut lancip'], ['45°', 'sudut lancip'], ['60°', 'sudut lancip'], ['75°', 'sudut lancip'], ['89°', 'sudut lancip'], ['90°', 'sudut siku-siku'], ['100°', 'sudut tumpul'], ['120°', 'sudut tumpul'], ['135°', 'sudut tumpul'], ['150°', 'sudut tumpul'], ['179°', 'sudut tumpul'], ['180°', 'sudut lurus']], ['Sudut {a} termasuk…'], ['Contoh besar {b} adalah…']),
          T([['3.00', '90°'], ['6.00', '180°'], ['9.00', '90°'], ['1.00', '30°'], ['2.00', '60°'], ['4.00', '120°'], ['5.00', '150°']], ['Sudut terkecil yang dibentuk jarum jam pada pukul {a} adalah…'])] },
    ] },
    { s: 2, id: 'satuan-data', nama: 'Satuan dan Penyajian Data', ikon: '📊', pelajaran: [
      { id: 'tangga-satuan', judul: 'Tangga Satuan Panjang dan Berat', ikon: '🪜', ringkasan: 'Setiap turun satu anak tangga dikali 10; naik satu tangga dibagi 10.',
        bisa: ['Mengubah satuan panjang km–hm–dam–m–dm–cm–mm', 'Mengubah satuan berat kg–hg–dag–g'],
        langkah: [c('Tangga satuan panjang', 'km → hm → dam → m → dm → cm → mm\nTurun 1 tangga: × 10\nNaik 1 tangga: : 10'), c('Tangga satuan berat', 'kg → hg → dag → g → dg → cg → mg\n1 hg = 1 ons = 100 g')],
        soal: [['3 hm = … m', '300', '30', '3.000', '3']],
        resep: [{ jenis: 'konversi', satuan: [['km', 'hm', 10], ['hm', 'dam', 10], ['dam', 'm', 10], ['km', 'm', 1000], ['hm', 'm', 100], ['m', 'dm', 10], ['m', 'cm', 100], ['m', 'mm', 1000], ['kg', 'hg', 10], ['kg', 'dag', 100], ['kg', 'g', 1000], ['hg', 'g', 100]], maks: 20 }] },
      { id: 'diagram-batang', judul: 'Diagram Batang dan Uang', ikon: '📊', ringkasan: 'Membaca diagram batang dan menghitung uang belanja.',
        bisa: ['Membaca data diagram batang', 'Menghitung jumlah dan kembalian uang'],
        langkah: [c('Contoh diagram batang', 'Buah kesukaan kelas 4:\nApel ▇▇▇▇▇ 5\nMangga ▇▇▇▇▇▇▇▇ 8\nJeruk ▇▇▇▇ 4\nTerbanyak: mangga. Total: 17 siswa.'), c('Kembalian', 'Belanja Rp7.500, membayar Rp10.000 → kembalian Rp2.500')],
        soal: [['Pada contoh, jumlah siswa yang suka apel dan jeruk adalah…', '9', '8', '13', '1']],
        resep: [{ jenis: 'data', maks: 12 }, { jenis: 'uang', maks: 100000 },
          T([['Belanja Rp7.500, membayar Rp10.000', 'Rp2.500'], ['Belanja Rp13.000, membayar Rp20.000', 'Rp7.000'], ['Belanja Rp24.500, membayar Rp50.000', 'Rp25.500'], ['Belanja Rp61.000, membayar Rp100.000', 'Rp39.000'], ['Belanja Rp4.200, membayar Rp5.000', 'Rp800'], ['Belanja Rp36.750, membayar Rp40.000', 'Rp3.250'], ['Belanja Rp18.000, membayar Rp20.000', 'Rp2.000']], ['{a}. Kembaliannya…'])] },
    ] },
  ],
};

// ===================================================================== IPAS
const PROVINSI = [['Aceh', 'Banda Aceh'], ['Sumatra Utara', 'Medan'], ['Sumatra Barat', 'Padang'], ['Riau', 'Pekanbaru'], ['Jambi', 'Jambi'], ['Sumatra Selatan', 'Palembang'], ['Bengkulu', 'Bengkulu'], ['Lampung', 'Bandar Lampung'], ['Kepulauan Bangka Belitung', 'Pangkalpinang'], ['Kepulauan Riau', 'Tanjungpinang'], ['Banten', 'Serang'], ['Jawa Barat', 'Bandung'], ['Jawa Tengah', 'Semarang'], ['Daerah Istimewa Yogyakarta', 'Yogyakarta'], ['Jawa Timur', 'Surabaya'], ['Bali', 'Denpasar'], ['Nusa Tenggara Barat', 'Mataram'], ['Nusa Tenggara Timur', 'Kupang'], ['Kalimantan Barat', 'Pontianak'], ['Kalimantan Tengah', 'Palangka Raya'], ['Kalimantan Selatan', 'Banjarbaru'], ['Kalimantan Timur', 'Samarinda'], ['Kalimantan Utara', 'Tanjung Selor'], ['Sulawesi Utara', 'Manado'], ['Gorontalo', 'Gorontalo'], ['Sulawesi Tengah', 'Palu'], ['Sulawesi Barat', 'Mamuju'], ['Sulawesi Selatan', 'Makassar'], ['Sulawesi Tenggara', 'Kendari'], ['Maluku', 'Ambon'], ['Maluku Utara', 'Sofifi'], ['Papua', 'Jayapura'], ['Papua Barat', 'Manokwari']];
const ipas = {
  id: 'ipas', nama: 'IPAS', ikon: '🔬', warna: '#22c55e', ket: 'Fotosintesis, bunga, magnet, cahaya dan bunyi, kenampakan alam, provinsi, budaya, dan kebutuhan',
  bab: [
    { s: 1, id: 'tumbuhan', nama: 'Tumbuhan Sumber Kehidupan', ikon: '🌿', pelajaran: [
      { id: 'fotosintesis', judul: 'Fotosintesis', ikon: '☀️', ringkasan: 'Tumbuhan membuat makanan sendiri di daun dengan bantuan cahaya matahari.',
        bisa: ['Menjelaskan bahan dan hasil fotosintesis', 'Menjelaskan pentingnya tumbuhan bagi makhluk hidup'],
        langkah: [c('Fotosintesis', 'air + karbon dioksida → (cahaya matahari, klorofil) → gula (makanan) + oksigen'), d('Peran bagian tumbuhan', ['Akar menyerap air', 'Batang mengangkut air ke daun', 'Daun mengambil karbon dioksida lewat stomata', 'Klorofil (zat hijau daun) menangkap cahaya']), tp('Oksigen hasil fotosintesis dipakai manusia dan hewan untuk bernapas.')],
        soal: [['Gas yang dihasilkan fotosintesis adalah…', 'oksigen', 'karbon dioksida', 'nitrogen', 'uap air saja']],
        resep: [T([['air', 'bahan fotosintesis'], ['karbon dioksida', 'bahan fotosintesis'], ['gula (glukosa)', 'hasil fotosintesis'], ['oksigen', 'hasil fotosintesis'], ['cahaya matahari', 'sumber energi fotosintesis'], ['klorofil', 'zat hijau daun penangkap cahaya']], ['Dalam fotosintesis, {a} adalah…'], ['Contoh {b} adalah…']),
          T([['stomata', 'tempat keluar masuknya gas di daun'], ['klorofil', 'zat hijau daun penangkap cahaya'], ['akar', 'menyerap air dari tanah'], ['batang', 'mengangkut air ke daun'], ['daun', 'tempat utama fotosintesis']], ['Fungsi {a} adalah…'], ['Bagian yang berfungsi {b} adalah…']),
          P('fotosintesis', ['Fotosintesis terjadi terutama di daun.', 'Fotosintesis memerlukan cahaya matahari.', 'Fotosintesis menghasilkan oksigen.', 'Klorofil berwarna hijau.', 'Tumbuhan disebut produsen karena membuat makanan sendiri.'], ['Fotosintesis menghasilkan karbon dioksida.', 'Fotosintesis paling banyak terjadi di akar.', 'Fotosintesis tidak memerlukan air.', 'Hewan dapat berfotosintesis seperti tumbuhan.', 'Klorofil berwarna merah.'])] },
      { id: 'bunga-penyerbukan', judul: 'Bagian Bunga dan Penyerbukan', ikon: '🌺', ringkasan: 'Benang sari dan putik adalah alat perkembangbiakan bunga.',
        bisa: ['Menyebutkan bagian bunga dan fungsinya', 'Menjelaskan penyerbukan'],
        langkah: [d('Bagian bunga', ['Kelopak: melindungi kuncup bunga', 'Mahkota: menarik serangga dengan warnanya', 'Benang sari: alat kelamin jantan, menghasilkan serbuk sari', 'Putik: alat kelamin betina', 'Tangkai: menopang bunga']), t('Penyerbukan adalah menempelnya serbuk sari di kepala putik. Penyerbukan dapat dibantu angin, serangga, air, atau manusia.', 'Penyerbukan')],
        soal: [['Alat kelamin jantan pada bunga adalah…', 'benang sari', 'putik', 'kelopak', 'mahkota']],
        resep: [T([['kelopak bunga', 'melindungi kuncup bunga'], ['mahkota bunga', 'menarik serangga'], ['benang sari', 'menghasilkan serbuk sari (alat kelamin jantan)'], ['putik', 'alat kelamin betina'], ['tangkai bunga', 'menopang bunga']], ['Fungsi {a} adalah…'], ['Bagian bunga yang berfungsi {b} adalah…']),
          T([['jagung', 'angin'], ['rumput', 'angin'], ['bunga matahari', 'serangga'], ['mawar', 'serangga'], ['vanili', 'manusia']], ['Penyerbukan {a} biasanya dibantu oleh…'], ['Contoh tumbuhan yang penyerbukannya dibantu {b} adalah…'])] },
    ] },
    { s: 1, id: 'magnet-cahaya', nama: 'Magnet, Cahaya, dan Bunyi', ikon: '🧲', pelajaran: [
      { id: 'magnet', judul: 'Sifat Magnet', ikon: '🧲', ringkasan: 'Magnet menarik benda dari besi; kutub sejenis tolak-menolak, kutub berbeda tarik-menarik.',
        bisa: ['Menggolongkan benda magnetis dan nonmagnetis', 'Menjelaskan sifat kutub magnet'],
        langkah: [d('Sifat magnet', ['Memiliki dua kutub: utara (U) dan selatan (S)', 'Kutub sejenis tolak-menolak (U–U, S–S)', 'Kutub tidak sejenis tarik-menarik (U–S)', 'Gaya magnet paling kuat di kutubnya', 'Gaya magnet dapat menembus kertas tipis']), d('Penggolongan benda', ['Magnetis (ditarik magnet): paku besi, peniti, jarum, klip besi', 'Nonmagnetis (tidak ditarik): kayu, plastik, kertas, karet, kaca'])],
        soal: [['Dua kutub utara magnet didekatkan akan…', 'tolak-menolak', 'tarik-menarik', 'diam saja', 'meleleh']],
        resep: [T([['paku besi', 'benda magnetis'], ['peniti', 'benda magnetis'], ['jarum jahit', 'benda magnetis'], ['klip besi', 'benda magnetis'], ['mur besi', 'benda magnetis'], ['penghapus karet', 'benda nonmagnetis'], ['pensil kayu', 'benda nonmagnetis'], ['kertas', 'benda nonmagnetis'], ['gelas kaca', 'benda nonmagnetis'], ['sedotan plastik', 'benda nonmagnetis'], ['kain', 'benda nonmagnetis']], ['{a} termasuk…'], ['Contoh {b} adalah…']),
          T([['utara dan utara', 'tolak-menolak'], ['selatan dan selatan', 'tolak-menolak'], ['utara dan selatan', 'tarik-menarik'], ['selatan dan utara', 'tarik-menarik']], ['Kutub {a} jika didekatkan akan…']),
          T([['kompas', 'jarum magnet'], ['pintu kulkas', 'karet bermagnet'], ['bel listrik', 'elektromagnet'], ['pengeras suara (speaker)', 'magnet permanen'], ['derek di tempat barang bekas', 'elektromagnet']], ['Pada {a}, magnet dipakai dalam bentuk…'])] },
      { id: 'cahaya-bunyi', judul: 'Sifat Cahaya dan Bunyi', ikon: '🔦', ringkasan: 'Cahaya merambat lurus, dapat dipantulkan dan dibiaskan; bunyi merambat lewat zat.',
        bisa: ['Menyebutkan sifat cahaya beserta contohnya', 'Menjelaskan perambatan bunyi'],
        langkah: [d('Sifat cahaya', ['Merambat lurus: sinar senter lurus, terbentuk bayangan', 'Dapat dipantulkan: bercermin', 'Dapat dibiaskan: sedotan tampak patah di dalam air', 'Dapat menembus benda bening: kaca jendela', 'Dapat diuraikan: pelangi']), d('Bunyi', ['Bunyi berasal dari benda yang bergetar', 'Bunyi merambat melalui zat padat, cair, dan gas', 'Bunyi tidak dapat merambat di ruang hampa', 'Gema adalah bunyi pantul'])],
        soal: [['Sedotan tampak patah di dalam gelas berisi air karena cahaya…', 'dibiaskan', 'dipantulkan', 'merambat lurus', 'diserap habis']],
        resep: [T([['bayangan terbentuk di belakang benda', 'cahaya merambat lurus'], ['sinar senter di ruang gelap terlihat lurus', 'cahaya merambat lurus'], ['wajah terlihat di cermin', 'cahaya dapat dipantulkan'], ['spion kendaraan', 'cahaya dapat dipantulkan'], ['sedotan tampak patah di dalam air', 'cahaya dapat dibiaskan'], ['dasar kolam tampak lebih dangkal', 'cahaya dapat dibiaskan'], ['cahaya masuk lewat kaca jendela', 'cahaya dapat menembus benda bening'], ['pelangi setelah hujan', 'cahaya dapat diuraikan']], ['Peristiwa "{a}" menunjukkan…'], ['Contoh peristiwa yang menunjukkan {b} adalah…']),
          P('bunyi', ['Bunyi berasal dari benda yang bergetar.', 'Bunyi dapat merambat melalui air.', 'Bunyi dapat merambat melalui benda padat.', 'Bunyi tidak dapat merambat di ruang hampa.', 'Gema adalah bunyi pantul.', 'Telepon kaleng memanfaatkan perambatan bunyi melalui benang.'], ['Bunyi dapat merambat di ruang hampa.', 'Bunyi hanya dapat merambat melalui udara.', 'Benda diam yang tidak bergetar menghasilkan bunyi.', 'Gema adalah cahaya pantul.', 'Ikan tidak mungkin mendengar bunyi di dalam air.', 'Bunyi merambat lebih cepat daripada cahaya.'])] },
    ] },
    { s: 2, id: 'daerahku', nama: 'Cerita tentang Daerahku', ikon: '🗺️', pelajaran: [
      { id: 'kenampakan-alam', judul: 'Kenampakan Alam', ikon: '⛰️', ringkasan: 'Gunung, dataran, sungai, danau, pantai, selat, teluk, dan tanjung.',
        bisa: ['Menyebutkan kenampakan alam darat dan perairan beserta contohnya'],
        langkah: [d('Kenampakan alam daratan', ['Gunung: tanah tinggi lebih dari 600 m', 'Dataran rendah: tanah datar dekat pantai', 'Dataran tinggi: tanah datar di tempat tinggi', 'Lembah: daerah rendah di antara gunung']), d('Kenampakan alam perairan', ['Sungai: aliran air dari hulu ke hilir', 'Danau: genangan air luas dikelilingi daratan', 'Selat: laut sempit di antara dua pulau', 'Teluk: laut yang menjorok ke daratan', 'Tanjung: daratan yang menjorok ke laut'])],
        soal: [['Laut sempit yang memisahkan dua pulau disebut…', 'selat', 'teluk', 'tanjung', 'danau']],
        resep: [T([['selat', 'laut sempit di antara dua pulau'], ['teluk', 'laut yang menjorok ke daratan'], ['tanjung', 'daratan yang menjorok ke laut'], ['danau', 'genangan air luas yang dikelilingi daratan'], ['sungai', 'aliran air dari hulu ke hilir'], ['gunung', 'bagian bumi yang menjulang tinggi'], ['lembah', 'daerah rendah di antara pegunungan'], ['pulau', 'daratan yang dikelilingi air']], ['{a} adalah…'], ['Kenampakan alam berupa {b} disebut…']),
          T([['Selat Sunda', 'selat'], ['Selat Bali', 'selat'], ['Teluk Jakarta', 'teluk'], ['Teluk Bone', 'teluk'], ['Tanjung Priok', 'tanjung'], ['Danau Toba', 'danau'], ['Danau Sentani', 'danau'], ['Sungai Kapuas', 'sungai'], ['Sungai Musi', 'sungai'], ['Gunung Rinjani', 'gunung'], ['Gunung Semeru', 'gunung']], ['{a} termasuk kenampakan alam…'], ['Contoh {b} di Indonesia adalah…']),
          T([['Danau Toba', 'Sumatra Utara'], ['Sungai Kapuas', 'Kalimantan Barat'], ['Gunung Rinjani', 'Nusa Tenggara Barat'], ['Gunung Semeru', 'Jawa Timur'], ['Sungai Musi', 'Sumatra Selatan'], ['Danau Sentani', 'Papua']], ['{a} terletak di provinsi…'])] },
      { id: 'provinsi', judul: 'Provinsi dan Ibu Kotanya', ikon: '🏙️', ringkasan: 'Indonesia terdiri atas banyak provinsi; setiap provinsi memiliki ibu kota.',
        bisa: ['Menyebutkan ibu kota provinsi di Indonesia'],
        langkah: [t('Indonesia memiliki 38 provinsi. Setiap provinsi dipimpin gubernur dan memiliki ibu kota provinsi.', 'Provinsi'), d('Beberapa contoh', PROVINSI.slice(11, 17).map(([a, b]) => `${a} — ${b}`)), tp('Ibu kota Kalimantan Selatan sejak 2022 adalah Banjarbaru (sebelumnya Banjarmasin).')],
        soal: [['Ibu kota Provinsi Jawa Tengah adalah…', 'Semarang', 'Surabaya', 'Bandung', 'Yogyakarta']],
        resep: [T(PROVINSI, ['Ibu kota Provinsi {a} adalah…'], ['{b} adalah ibu kota Provinsi…'])] },
    ] },
    { s: 2, id: 'budaya-ekonomi', nama: 'Budaya dan Kebutuhan', ikon: '🏠', pelajaran: [
      { id: 'budaya-daerah', judul: 'Rumah Adat dan Tarian Daerah', ikon: '💃', ringkasan: 'Setiap daerah di Indonesia memiliki rumah adat dan tarian khas.',
        bisa: ['Menyebutkan rumah adat dan tarian dari beberapa daerah', 'Menghargai budaya daerah lain'],
        langkah: [d('Rumah adat', ['Rumah Gadang — Sumatra Barat', 'Joglo — Jawa Tengah', 'Tongkonan — Sulawesi Selatan (Toraja)', 'Honai — Papua', 'Lamin — Kalimantan Timur']), d('Tarian daerah', ['Tari Saman — Aceh', 'Tari Piring — Sumatra Barat', 'Tari Jaipong — Jawa Barat', 'Tari Kecak — Bali', 'Tari Tor-Tor — Sumatra Utara'])],
        soal: [['Tari Saman berasal dari…', 'Aceh', 'Bali', 'Jawa Barat', 'Papua']],
        resep: [T([['Rumah Gadang', 'Sumatra Barat'], ['Joglo', 'Jawa Tengah'], ['Tongkonan', 'Sulawesi Selatan'], ['Honai', 'Papua'], ['Lamin', 'Kalimantan Timur']], ['Rumah adat {a} berasal dari…'], ['Rumah adat dari {b} adalah…']),
          T([['Tari Saman', 'Aceh'], ['Tari Piring', 'Sumatra Barat'], ['Tari Jaipong', 'Jawa Barat'], ['Tari Kecak', 'Bali'], ['Tari Pendet', 'Bali'], ['Tari Tor-Tor', 'Sumatra Utara'], ['Tari Cakalele', 'Maluku'], ['Tari Gambyong', 'Jawa Tengah']], ['{a} berasal dari…'], ['Tarian dari {b} adalah…']),
          T([['angklung', 'Jawa Barat'], ['sasando', 'Nusa Tenggara Timur'], ['tifa', 'Papua'], ['sape', 'Kalimantan Timur'], ['kolintang', 'Sulawesi Utara']], ['Alat musik {a} berasal dari…'], ['Alat musik dari {b} adalah…'])] },
      { id: 'kebutuhan-keinginan', judul: 'Kebutuhan dan Keinginan', ikon: '🛍️', ringkasan: 'Kebutuhan harus dipenuhi; keinginan boleh ditunda. Kebutuhan dibagi primer, sekunder, tersier.',
        bisa: ['Membedakan kebutuhan dan keinginan', 'Menggolongkan kebutuhan primer, sekunder, tersier'],
        langkah: [d('Jenis kebutuhan', ['Primer (pokok): sandang, pangan, papan', 'Sekunder (pelengkap): sepeda, lemari, televisi', 'Tersier (kemewahan): mobil mewah, perhiasan, liburan ke luar negeri']), tp('Dahulukan kebutuhan daripada keinginan, dan biasakan menabung.')],
        soal: [['Makanan termasuk kebutuhan…', 'primer', 'sekunder', 'tersier', 'mewah']],
        resep: [T([['makanan', 'kebutuhan primer'], ['pakaian', 'kebutuhan primer'], ['rumah tempat tinggal', 'kebutuhan primer'], ['air bersih', 'kebutuhan primer'], ['lemari', 'kebutuhan sekunder'], ['sepeda', 'kebutuhan sekunder'], ['kipas angin', 'kebutuhan sekunder'], ['perhiasan emas', 'kebutuhan tersier'], ['mobil mewah', 'kebutuhan tersier'], ['liburan ke luar negeri', 'kebutuhan tersier']], ['Umumnya, {a} termasuk…'], ['Contoh {b} adalah…']),
          ...SIKAP('mengatur uang jajan', ['Menabung sebagian uang jajan.', 'Membeli barang yang benar-benar diperlukan.', 'Mencatat pengeluaran.', 'Membandingkan harga sebelum membeli.', 'Menunda membeli mainan sampai tabungan cukup.'], ['Menghabiskan uang jajan untuk barang yang tidak diperlukan.', 'Meminjam uang teman untuk membeli mainan.', 'Membeli barang hanya karena ikut-ikutan teman.', 'Tidak pernah menabung.', 'Membeli jajanan berlebihan sampai tidak bisa membeli buku.'])] },
    ] },
  ],
};

// ===================================================================== PENDIDIKAN PANCASILA
const pancasila = {
  id: 'pendidikan-pancasila', nama: 'Pendidikan Pancasila', ikon: '🦅', warna: '#dc2626', ket: 'Pengamalan Pancasila, hak dan kewajiban, keberagaman, dan gotong royong',
  bab: [
    { s: 1, id: 'pengamalan', nama: 'Pancasila dalam Kehidupanku', ikon: '⭐', pelajaran: [
      { id: 'pengamalan-sila', judul: 'Mengamalkan Sila-Sila Pancasila', ikon: '🌟', ringkasan: 'Contoh perilaku sesuai sila pertama sampai kelima.',
        bisa: ['Memberi contoh pengamalan setiap sila', 'Menghubungkan perilaku dengan silanya'],
        langkah: [d('Bunyi sila', ['1. Ketuhanan Yang Maha Esa', '2. Kemanusiaan yang adil dan beradab', '3. Persatuan Indonesia', '4. Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan', '5. Keadilan sosial bagi seluruh rakyat Indonesia']), d('Contoh pengamalan', ['Sila 1: beribadah dan menghormati agama lain', 'Sila 2: menolong korban bencana', 'Sila 3: bangga memakai produk dalam negeri', 'Sila 4: memilih ketua kelas dengan musyawarah', 'Sila 5: tidak memaksakan kehendak dan suka bekerja keras'])],
        soal: [['Memilih ketua kelas dengan musyawarah sesuai sila ke…', 'empat', 'satu', 'dua', 'lima']],
        resep: [T([['berdoa sebelum belajar', 'sila pertama'], ['menghormati teman yang beribadah', 'sila pertama'], ['menjenguk teman yang sakit', 'sila kedua'], ['menyumbang untuk korban bencana', 'sila kedua'], ['tidak membeda-bedakan teman', 'sila kedua'], ['bangga memakai batik', 'sila ketiga'], ['mengikuti upacara bendera dengan khidmat', 'sila ketiga'], ['bermusyawarah memilih ketua kelas', 'sila keempat'], ['menerima hasil musyawarah dengan lapang dada', 'sila keempat'], ['membagi makanan dengan adil', 'sila kelima'], ['menghargai hasil karya orang lain', 'sila kelima'], ['tidak boros dan suka bekerja keras', 'sila kelima']], ['"{a}" adalah pengamalan…'], ['Contoh pengamalan {b} adalah…']),
          T([['Ketuhanan Yang Maha Esa', 'sila pertama'], ['Kemanusiaan yang adil dan beradab', 'sila kedua'], ['Persatuan Indonesia', 'sila ketiga'], ['Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan', 'sila keempat'], ['Keadilan sosial bagi seluruh rakyat Indonesia', 'sila kelima']], ['"{a}" adalah bunyi…'], ['Bunyi {b} Pancasila adalah…'])] },
      { id: 'hak-kewajiban', judul: 'Hak dan Kewajiban', ikon: '⚖️', ringkasan: 'Hak adalah sesuatu yang patut kita terima; kewajiban adalah sesuatu yang harus kita lakukan.',
        bisa: ['Membedakan hak dan kewajiban', 'Melaksanakan kewajiban sebelum menuntut hak'],
        langkah: [d('Di rumah', ['Hak: mendapat kasih sayang, makanan, dan pendidikan', 'Kewajiban: membantu orang tua, menjaga kebersihan kamar']), d('Di sekolah', ['Hak: mendapat pelajaran, memakai fasilitas sekolah', 'Kewajiban: mematuhi tata tertib, mengerjakan tugas, menjaga kebersihan kelas']), tp('Laksanakan kewajiban dulu, baru menuntut hak.')],
        soal: [['Mendapat pelajaran dari guru termasuk…', 'hak siswa', 'kewajiban siswa', 'hak guru', 'kewajiban orang tua']],
        resep: [T([['mendapat kasih sayang orang tua', 'hak'], ['mendapat pendidikan', 'hak'], ['bermain dan beristirahat', 'hak'], ['memakai fasilitas sekolah', 'hak'], ['mendapat perlindungan', 'hak'], ['mematuhi tata tertib sekolah', 'kewajiban'], ['mengerjakan pekerjaan rumah (PR)', 'kewajiban'], ['menjaga kebersihan kelas', 'kewajiban'], ['membantu orang tua di rumah', 'kewajiban'], ['menjalankan piket kelas', 'kewajiban']], ['Bagi seorang anak, "{a}" termasuk…'], ['Contoh {b} seorang anak adalah…']),
          P('hak dan kewajiban', ['Kewajiban sebaiknya dilaksanakan sebelum menuntut hak.', 'Setiap anak berhak mendapat pendidikan.', 'Mematuhi tata tertib adalah kewajiban siswa.', 'Hak dan kewajiban harus seimbang.', 'Kita wajib menghormati hak orang lain.'], ['Kita boleh menuntut hak tanpa melakukan kewajiban.', 'Mendapat pendidikan adalah kewajiban guru kepada dirinya sendiri.', 'Hak orang lain boleh diabaikan.', 'Piket kelas adalah hak yang boleh tidak dilakukan.', 'Hanya orang dewasa yang memiliki hak.'])] },
    ] },
    { s: 2, id: 'bersatu', nama: 'Bersatu dalam Keberagaman', ikon: '🤝', pelajaran: [
      { id: 'bhinneka', judul: 'Bhinneka Tunggal Ika', ikon: '🤝', ringkasan: 'Berbeda-beda tetapi tetap satu jua.',
        bisa: ['Menjelaskan arti Bhinneka Tunggal Ika', 'Menunjukkan sikap menghargai perbedaan'],
        langkah: [t('Semboyan Bhinneka Tunggal Ika tertulis pada pita yang dicengkeram Garuda Pancasila. Artinya "berbeda-beda tetapi tetap satu jua". Semboyan ini diambil dari Kitab Sutasoma karya Mpu Tantular.', 'Semboyan bangsa'), d('Keberagaman Indonesia', ['Suku bangsa', 'Bahasa daerah', 'Agama', 'Adat istiadat dan budaya'])],
        soal: [['Semboyan Bhinneka Tunggal Ika berasal dari kitab…', 'Sutasoma', 'Negarakertagama', 'Arjunawiwaha', 'Pararaton']],
        resep: [T([['arti Bhinneka Tunggal Ika', 'berbeda-beda tetapi tetap satu jua'], ['kitab asal semboyan', 'Sutasoma'], ['pengarang Kitab Sutasoma', 'Mpu Tantular'], ['letak semboyan pada lambang negara', 'pita yang dicengkeram Garuda'], ['bahasa asal semboyan', 'Jawa Kuno']], ['Tentang semboyan negara: {a} adalah…']),
          ...SIKAP('menghargai perbedaan', ['Berteman dengan siapa saja tanpa memandang suku.', 'Menghormati teman yang berbeda agama.', 'Belajar lagu dan tarian dari daerah lain.', 'Tidak menertawakan logat bicara teman.', 'Bekerja sama dalam kelompok dengan teman yang berbeda.'], ['Mengejek logat bahasa daerah teman.', 'Hanya mau berteman dengan yang satu suku.', 'Menganggap budaya daerah sendiri paling hebat.', 'Menolak bekerja kelompok dengan teman berbeda agama.', 'Memberi julukan buruk karena warna kulit.'])] },
      { id: 'gotong-royong', judul: 'Gotong Royong dan Musyawarah', ikon: '🧹', ringkasan: 'Bekerja bersama dan memutuskan bersama untuk kepentingan umum.',
        bisa: ['Memberi contoh gotong royong', 'Melakukan musyawarah dengan baik'],
        langkah: [d('Contoh gotong royong', ['Kerja bakti membersihkan lingkungan', 'Membangun pos ronda bersama', 'Piket kelas']), d('Sikap saat musyawarah', ['Menyampaikan pendapat dengan sopan', 'Mendengarkan pendapat orang lain', 'Tidak memaksakan kehendak', 'Menerima hasil keputusan bersama'])],
        soal: [['Sikap yang tepat jika usul kita tidak diterima dalam musyawarah adalah…', 'menerima keputusan dengan lapang dada', 'marah dan pergi', 'tidak mau ikut kegiatan', 'mengejek pemilik usul']],
        resep: [...SIKAP('bermusyawarah', ['Menyampaikan pendapat dengan sopan.', 'Mendengarkan pendapat teman sampai selesai.', 'Menerima hasil keputusan bersama.', 'Mengutamakan kepentingan bersama.', 'Mengacungkan tangan sebelum berbicara.'], ['Memotong pembicaraan teman.', 'Memaksakan pendapat sendiri.', 'Marah ketika usulnya tidak dipilih.', 'Mengejek pendapat teman.', 'Tidak mau melaksanakan hasil musyawarah.']),
          P('gotong royong', ['Kerja bakti adalah contoh gotong royong.', 'Gotong royong meringankan pekerjaan.', 'Gotong royong mempererat persatuan.', 'Piket kelas adalah bentuk gotong royong di sekolah.'], ['Gotong royong membuat pekerjaan lebih berat.', 'Gotong royong hanya dilakukan oleh orang kaya.', 'Gotong royong berarti bekerja sendirian.', 'Kerja bakti merugikan warga.'])] },
    ] },
  ],
};

// ===================================================================== SENI RUPA
const seniRupa = {
  id: 'seni-rupa', nama: 'Seni Rupa', ikon: '🎨', warna: '#a855f7', ket: 'Unsur seni rupa, gambar bentuk, karya tiga dimensi, dan batik',
  bab: [
    { s: 1, id: 'unsur-seni', nama: 'Unsur Seni Rupa', ikon: '✏️', pelajaran: [
      { id: 'unsur-rupa', judul: 'Titik, Garis, Bidang, Warna, dan Tekstur', ikon: '✏️', ringkasan: 'Unsur-unsur yang membentuk karya seni rupa.',
        bisa: ['Menyebutkan unsur seni rupa', 'Membedakan tekstur nyata dan semu'],
        langkah: [d('Unsur seni rupa', ['Titik: unsur paling dasar', 'Garis: titik-titik yang bersambung', 'Bidang: garis yang ujungnya bertemu', 'Bentuk: bangun tiga dimensi (bervolume)', 'Warna', 'Tekstur: sifat permukaan (halus, kasar)']), d('Tekstur', ['Tekstur nyata: terasa saat diraba (kulit kayu)', 'Tekstur semu: hanya terlihat, tidak terasa (gambar kayu di kertas)'])],
        soal: [['Unsur seni rupa yang paling dasar adalah…', 'titik', 'garis', 'bidang', 'warna']],
        resep: [T([['titik', 'unsur seni rupa yang paling dasar'], ['garis', 'kumpulan titik yang bersambung'], ['bidang', 'garis yang ujung-ujungnya bertemu'], ['bentuk', 'bangun yang memiliki volume (tiga dimensi)'], ['tekstur', 'sifat permukaan benda']], ['Dalam seni rupa, {a} adalah…'], ['Unsur seni rupa yang merupakan {b} adalah…']),
          T([['kulit batang pohon', 'tekstur nyata'], ['amplas', 'tekstur nyata'], ['kain goni', 'tekstur nyata'], ['gambar kulit harimau di kertas', 'tekstur semu'], ['lukisan batu di kanvas', 'tekstur semu'], ['foto kulit jeruk', 'tekstur semu']], ['Permukaan {a} memiliki…'], ['Contoh {b} adalah…']),
          T([['garis lurus', 'kesan tegas dan kaku'], ['garis lengkung', 'kesan lembut dan luwes'], ['garis zig-zag', 'kesan bergerak atau tegang'], ['garis putus-putus', 'kesan tidak tegas']], ['{a} memberi…'], ['Garis yang memberi {b} adalah…'])] },
      { id: 'gambar-bentuk', judul: 'Menggambar Bentuk dan Gelap Terang', ikon: '🍎', ringkasan: 'Menggambar benda seperti aslinya dengan memperhatikan gelap terang.',
        bisa: ['Menggambar benda dengan gelap terang', 'Menyebutkan teknik arsir'],
        langkah: [d('Teknik arsir', ['Arsir sejajar: garis searah', 'Arsir silang: garis saling menyilang', 'Pointilis: titik-titik', 'Dussel: digosok sampai rata']), tp('Bagian yang menghadap sumber cahaya paling terang; bagian yang membelakangi cahaya paling gelap.')],
        soal: [['Teknik arsir dengan titik-titik disebut…', 'pointilis', 'dussel', 'arsir silang', 'arsir sejajar']],
        resep: [T([['arsir sejajar', 'garis-garis searah'], ['arsir silang', 'garis-garis saling menyilang'], ['pointilis', 'titik-titik'], ['dussel', 'goresan pensil yang digosok sampai rata']], ['Teknik {a} dibuat dengan…'], ['Teknik arsir dengan {b} disebut…']),
          P('gelap terang', ['Bagian benda yang terkena cahaya digambar paling terang.', 'Bayangan benda berada di sisi yang berlawanan dengan sumber cahaya.', 'Arsir yang lebih rapat membuat gambar tampak lebih gelap.', 'Gelap terang membuat gambar tampak bervolume.'], ['Bagian yang terkena cahaya digambar paling gelap.', 'Bayangan selalu berada di arah sumber cahaya.', 'Arsir yang lebih rapat membuat gambar tampak lebih terang.', 'Gelap terang membuat gambar tampak datar.'])] },
    ] },
    { s: 2, id: 'tiga-dimensi', nama: 'Karya Tiga Dimensi dan Batik', ikon: '🗿', pelajaran: [
      { id: 'patung', judul: 'Membuat Patung Sederhana', ikon: '🗿', ringkasan: 'Teknik butsir, pahat, cetak, dan konstruksi.',
        bisa: ['Menyebutkan teknik membuat patung', 'Membuat patung dari plastisin atau tanah liat'],
        langkah: [d('Teknik membuat patung', ['Butsir: membentuk bahan lunak (tanah liat, plastisin)', 'Pahat: mengurangi bahan keras (kayu, batu)', 'Cor/cetak: menuang bahan cair ke cetakan', 'Konstruksi: merangkai bagian-bagian']), tp('Karya tiga dimensi dapat dilihat dari segala arah karena memiliki panjang, lebar, dan tinggi.')],
        soal: [['Membentuk patung dari tanah liat dengan tangan disebut teknik…', 'butsir', 'pahat', 'cor', 'batik']],
        resep: [T([['butsir', 'membentuk bahan lunak seperti tanah liat'], ['pahat', 'mengurangi bahan keras seperti kayu atau batu'], ['cor (cetak)', 'menuang bahan cair ke dalam cetakan'], ['konstruksi', 'merangkai bagian-bagian menjadi satu']], ['Teknik {a} adalah…'], ['Teknik "{b}" disebut…']),
          T([['plastisin', 'butsir'], ['tanah liat', 'butsir'], ['kayu jati', 'pahat'], ['batu', 'pahat'], ['gips cair', 'cor (cetak)'], ['logam cair', 'cor (cetak)']], ['Patung dari bahan {a} biasanya dibuat dengan teknik…'], ['Contoh bahan untuk teknik {b} adalah…']),
          P('karya tiga dimensi', ['Patung adalah karya tiga dimensi.', 'Karya tiga dimensi memiliki panjang, lebar, dan tinggi.', 'Karya tiga dimensi dapat dilihat dari segala arah.', 'Vas bunga dari tanah liat termasuk karya tiga dimensi.'], ['Lukisan di kertas adalah karya tiga dimensi.', 'Karya tiga dimensi hanya memiliki panjang dan lebar.', 'Patung hanya dapat dilihat dari depan.', 'Gambar pemandangan di buku adalah karya tiga dimensi.'])] },
      { id: 'batik', judul: 'Mengenal Batik', ikon: '🧵', ringkasan: 'Batik dibuat dengan menorehkan malam (lilin) pada kain; batik diakui UNESCO pada 2009.',
        bisa: ['Menyebutkan alat dan bahan membatik', 'Menjelaskan langkah membatik sederhana'],
        langkah: [d('Alat dan bahan', ['Canting: alat untuk menorehkan malam', 'Malam: lilin batik', 'Kain mori: kain putih', 'Wajan dan kompor kecil: memanaskan malam', 'Pewarna']), d('Langkah membatik tulis', ['Membuat pola di kain', 'Menorehkan malam dengan canting', 'Mewarnai kain', 'Melorod: merebus kain untuk menghilangkan malam']), tp('Hari Batik Nasional diperingati setiap 2 Oktober.')],
        soal: [['Alat untuk menorehkan malam pada kain disebut…', 'canting', 'kuas', 'pahat', 'gunting']],
        resep: [T([['canting', 'menorehkan malam pada kain'], ['malam', 'lilin untuk menutup bagian kain'], ['kain mori', 'kain putih bahan batik'], ['wajan kecil', 'memanaskan malam']], ['Dalam membatik, {a} berguna untuk…'], ['Dalam membatik, alat atau bahan untuk {b} adalah…']),
          T([['membuat pola', 'langkah pertama'], ['menorehkan malam', 'langkah kedua'], ['mewarnai kain', 'langkah ketiga'], ['melorod (menghilangkan malam)', 'langkah keempat']], ['Pada batik tulis, {a} adalah…'], ['Pada batik tulis, {b} adalah…']),
          P('batik', ['Hari Batik Nasional diperingati setiap 2 Oktober.', 'Batik diakui UNESCO sebagai warisan budaya Indonesia pada tahun 2009.', 'Motif Mega Mendung berasal dari Cirebon.', 'Batik tulis dibuat dengan canting.', 'Melorod berarti menghilangkan malam dari kain.'], ['Hari Batik Nasional diperingati setiap 17 Agustus.', 'Batik tulis dibuat dengan mesin cetak.', 'Malam adalah pewarna kain.', 'Canting dipakai untuk menggunting kain.', 'Motif Mega Mendung berasal dari Papua.'])] },
    ] },
  ],
};

// ===================================================================== PJOK
const pjok = {
  id: 'pjok', nama: 'PJOK', ikon: '⚽', warna: '#16a34a', ket: 'Sepak bola, bola voli, kebugaran, renang, dan makanan bergizi',
  bab: [
    { s: 1, id: 'bola-besar', nama: 'Permainan Bola Besar', ikon: '⚽', pelajaran: [
      { id: 'sepak-bola', judul: 'Teknik Dasar Sepak Bola', ikon: '⚽', ringkasan: 'Menendang, menggiring, menghentikan bola, dan aturan dasar sepak bola.',
        bisa: ['Melakukan teknik dasar sepak bola', 'Menyebutkan aturan dasar sepak bola'],
        langkah: [d('Teknik dasar', ['Mengoper: menendang dengan kaki bagian dalam', 'Menggiring (dribbling): membawa bola dengan kaki', 'Menghentikan bola (stopping)', 'Menyundul (heading): memakai dahi']), d('Aturan dasar', ['Satu regu 11 pemain', 'Waktu 2 × 45 menit', 'Hanya penjaga gawang yang boleh memegang bola di daerah penalti'])],
        soal: [['Jumlah pemain satu regu sepak bola adalah…', '11', '5', '6', '9']],
        resep: [T([['sepak bola', '11 pemain'], ['futsal', '5 pemain'], ['bola voli', '6 pemain'], ['bola basket', '5 pemain'], ['kasti', '12 pemain']], ['Satu regu {a} terdiri atas…'], ['Permainan dengan satu regu {b} adalah…']),
          T([['mengoper bola jarak pendek', 'kaki bagian dalam'], ['menendang bola jarak jauh', 'punggung kaki'], ['menyundul bola', 'dahi'], ['menghentikan bola melambung', 'dada atau paha']], ['Dalam sepak bola, {a} biasanya memakai…']),
          P('aturan sepak bola', ['Satu regu sepak bola terdiri atas 11 pemain.', 'Waktu normal sepak bola adalah 2 × 45 menit.', 'Penjaga gawang boleh memegang bola di daerah penaltinya.', 'Wasit memimpin pertandingan.', 'Gol terjadi jika bola melewati garis gawang sepenuhnya.'], ['Semua pemain sepak bola boleh memegang bola.', 'Satu regu sepak bola terdiri atas 6 pemain.', 'Waktu normal sepak bola adalah 2 × 10 menit.', 'Gol terjadi jika bola mengenai tiang saja.', 'Pertandingan sepak bola tidak memakai wasit.'])] },
      { id: 'bola-voli', judul: 'Teknik Dasar Bola Voli', ikon: '🏐', ringkasan: 'Passing bawah, passing atas, servis, dan smes.',
        bisa: ['Menyebutkan teknik dasar bola voli', 'Melakukan passing bawah dan atas'],
        langkah: [d('Teknik dasar', ['Servis: pukulan pertama untuk memulai permainan', 'Passing bawah: menerima bola rendah dengan lengan bawah', 'Passing atas: memantulkan bola dengan jari-jari tangan di atas dahi', 'Smes: pukulan keras menukik ke daerah lawan', 'Blok (bendungan): menghalangi smes lawan di depan net'])],
        soal: [['Pukulan pertama untuk memulai permainan bola voli disebut…', 'servis', 'smes', 'blok', 'passing']],
        resep: [T([['servis', 'pukulan pertama untuk memulai permainan'], ['passing bawah', 'menerima bola rendah dengan lengan bawah'], ['passing atas', 'memantulkan bola dengan jari-jari di atas dahi'], ['smes', 'pukulan keras menukik ke daerah lawan'], ['blok', 'menghalangi smes lawan di dekat net']], ['Dalam bola voli, {a} adalah…'], ['Dalam bola voli, {b} disebut…']),
          P('bola voli', ['Satu regu bola voli terdiri atas 6 pemain.', 'Bola voli dimainkan melewati net.', 'Passing bawah memakai lengan bawah.', 'Servis adalah pukulan pembuka.', 'Smes adalah pukulan menyerang.'], ['Bola voli dimainkan dengan menendang bola.', 'Satu regu bola voli terdiri atas 11 pemain.', 'Passing atas memakai kaki.', 'Smes adalah pukulan pertama untuk memulai permainan.', 'Bola voli tidak memakai net.'])] },
    ] },
    { s: 2, id: 'bugar-sehat', nama: 'Kebugaran dan Hidup Sehat', ikon: '💪', pelajaran: [
      { id: 'kebugaran', judul: 'Latihan Kebugaran Jasmani', ikon: '💪', ringkasan: 'Kekuatan, kelenturan, kecepatan, daya tahan, dan kelincahan.',
        bisa: ['Menyebutkan komponen kebugaran dan bentuk latihannya'],
        langkah: [d('Komponen dan contoh latihan', ['Kekuatan otot lengan: push-up', 'Kekuatan otot perut: sit-up', 'Kelenturan: sikap kayang, membungkuk menyentuh ujung kaki', 'Kecepatan: lari cepat 40 meter', 'Daya tahan: lari jarak jauh', 'Kelincahan: lari bolak-balik (shuttle run)']), tp('Lakukan pemanasan sebelum dan pendinginan sesudah latihan.')],
        soal: [['Push-up melatih kekuatan otot…', 'lengan', 'perut', 'leher', 'telapak kaki']],
        resep: [T([['push-up', 'kekuatan otot lengan dan dada'], ['sit-up', 'kekuatan otot perut'], ['back-up', 'kekuatan otot punggung'], ['squat jump', 'kekuatan otot kaki'], ['lari bolak-balik', 'kelincahan'], ['lari jarak jauh', 'daya tahan jantung dan paru-paru'], ['lari cepat 40 meter', 'kecepatan'], ['membungkuk menyentuh ujung kaki', 'kelenturan']], ['Latihan {a} terutama melatih…'], ['Latihan untuk {b} adalah…']),
          T([['pemanasan', 'sebelum latihan inti'], ['latihan inti', 'setelah pemanasan'], ['pendinginan', 'setelah latihan inti']], ['{a} dilakukan…'])] },
      { id: 'gizi-seimbang', judul: 'Makanan Bergizi Seimbang', ikon: '🥗', ringkasan: 'Isi Piringku: makanan pokok, lauk pauk, sayur, dan buah.',
        bisa: ['Menyebutkan zat gizi dan sumbernya', 'Menyusun menu Isi Piringku'],
        langkah: [d('Zat gizi dan sumbernya', ['Karbohidrat (sumber tenaga): nasi, jagung, ubi, roti', 'Protein (pertumbuhan): telur, ikan, tempe, tahu, daging', 'Lemak (cadangan tenaga): minyak, mentega, alpukat', 'Vitamin dan mineral (menjaga kesehatan): sayur dan buah']), d('Isi Piringku', ['Makanan pokok', 'Lauk pauk', 'Sayur-sayuran (porsi terbanyak bersama makanan pokok)', 'Buah-buahan', 'Minum air putih yang cukup'])],
        soal: [['Tempe merupakan sumber…', 'protein', 'karbohidrat', 'vitamin C', 'lemak saja']],
        resep: [T([['nasi', 'karbohidrat'], ['jagung', 'karbohidrat'], ['ubi', 'karbohidrat'], ['roti', 'karbohidrat'], ['telur', 'protein'], ['ikan', 'protein'], ['tempe', 'protein'], ['tahu', 'protein'], ['minyak goreng', 'lemak'], ['mentega', 'lemak'], ['jeruk', 'vitamin C'], ['wortel', 'vitamin A']], ['{a} merupakan sumber utama…'], ['Makanan sumber {b} adalah…']),
          T([['karbohidrat', 'sumber tenaga'], ['protein', 'pertumbuhan dan mengganti sel yang rusak'], ['vitamin A', 'menjaga kesehatan mata'], ['kalsium', 'menguatkan tulang dan gigi'], ['zat besi', 'mencegah kurang darah (anemia)']], ['Zat gizi {a} berguna untuk…'], ['Zat gizi yang berguna untuk {b} adalah…'])] },
    ] },
  ],
};

// ===================================================================== BAHASA INGGRIS
const HARI_EN = [['Monday', 'Senin'], ['Tuesday', 'Selasa'], ['Wednesday', 'Rabu'], ['Thursday', 'Kamis'], ['Friday', 'Jumat'], ['Saturday', 'Sabtu'], ['Sunday', 'Minggu']];
const BULAN_EN = [['January', 'Januari'], ['February', 'Februari'], ['March', 'Maret'], ['April', 'April'], ['May', 'Mei'], ['June', 'Juni'], ['July', 'Juli'], ['August', 'Agustus'], ['September', 'September'], ['October', 'Oktober'], ['November', 'November'], ['December', 'Desember']];
const TUBUH_EN = [['head', 'kepala'], ['hair', 'rambut'], ['eye', 'mata'], ['ear', 'telinga'], ['nose', 'hidung'], ['mouth', 'mulut'], ['teeth', 'gigi'], ['hand', 'tangan'], ['finger', 'jari'], ['leg', 'kaki (tungkai)'], ['foot', 'telapak kaki'], ['shoulder', 'bahu'], ['knee', 'lutut']];
const BUAH_EN = [['apple', 'apel'], ['banana', 'pisang'], ['mango', 'mangga'], ['grape', 'anggur'], ['watermelon', 'semangka'], ['pineapple', 'nanas'], ['papaya', 'pepaya'], ['strawberry', 'stroberi'], ['coconut', 'kelapa'], ['lemon', 'lemon']];
const PROFESI_EN = [['doctor', 'dokter'], ['nurse', 'perawat'], ['farmer', 'petani'], ['pilot', 'pilot'], ['driver', 'sopir'], ['chef', 'koki'], ['police officer', 'polisi'], ['fisherman', 'nelayan'], ['singer', 'penyanyi'], ['firefighter', 'pemadam kebakaran']];
const kosakata = (daftar) => [TA(daftar, ['Arti kata "{a}" adalah…', '"{a}" dalam bahasa Indonesia adalah…'], ['Bahasa Inggris dari "{b}" adalah…'])];
const bahasaInggris = {
  id: 'bahasa-inggris', nama: 'Bahasa Inggris', ikon: '🇬🇧', warna: '#0ea5e9', ket: 'Hari, bulan, anggota tubuh, buah, dan pekerjaan',
  bab: [
    { s: 1, id: 'days-months', nama: 'Days and Months', ikon: '📅', pelajaran: [
      { id: 'hari-inggris', judul: 'Days of the Week', ikon: '📅', ringkasan: 'Nama-nama hari dalam bahasa Inggris.',
        bisa: ['Menyebutkan nama hari dalam bahasa Inggris'],
        langkah: [...HARI_EN.map(([a, b]) => en(a, b)), en('Today is Monday.', 'Hari ini hari Senin.'), tp('Nama hari dalam bahasa Inggris selalu diawali huruf kapital.')],
        soal: [['"Wednesday" artinya…', 'Rabu', 'Selasa', 'Kamis', 'Senin']],
        resep: [...kosakata(HARI_EN), TA([['Monday', 'Tuesday'], ['Tuesday', 'Wednesday'], ['Wednesday', 'Thursday'], ['Thursday', 'Friday'], ['Friday', 'Saturday'], ['Saturday', 'Sunday'], ['Sunday', 'Monday']], ['The day after {a} is…'], ['The day before {b} is…'])] },
      { id: 'bulan-inggris', judul: 'Months of the Year', ikon: '🗓️', ringkasan: 'Nama-nama bulan dalam bahasa Inggris.',
        bisa: ['Menyebutkan nama bulan dalam bahasa Inggris'],
        langkah: BULAN_EN.map(([a, b]) => en(a, b)),
        soal: [['"August" artinya…', 'Agustus', 'April', 'Oktober', 'Juni']],
        resep: [...kosakata(BULAN_EN), TA(BULAN_EN.map(([a], i) => [a, ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'][i]]), ['{a} is the … month of the year.'], ['The {b} month of the year is…'])] },
    ] },
    { s: 1, id: 'body', nama: 'My Body', ikon: '🧍', pelajaran: [
      { id: 'tubuh-inggris', judul: 'Parts of the Body', ikon: '👀', ringkasan: 'Anggota tubuh dalam bahasa Inggris.',
        bisa: ['Menyebutkan anggota tubuh dalam bahasa Inggris'],
        langkah: [...TUBUH_EN.map(([a, b]) => en(a, b)), en('I have two eyes.', 'Saya punya dua mata.')],
        soal: [['"Nose" artinya…', 'hidung', 'mulut', 'telinga', 'mata']],
        resep: [...kosakata(TUBUH_EN), TA([['see', 'eyes'], ['hear', 'ears'], ['smell', 'nose'], ['eat', 'mouth'], ['walk', 'legs'], ['write', 'hands']], ['I {a} with my…'], ['We use our {b} to…'])] },
    ] },
    { s: 2, id: 'fruits-jobs', nama: 'Fruits and Jobs', ikon: '🍎', pelajaran: [
      { id: 'buah-inggris', judul: 'Fruits', ikon: '🍎', ringkasan: 'Nama-nama buah dalam bahasa Inggris.',
        bisa: ['Menyebutkan nama buah dalam bahasa Inggris'],
        langkah: [...BUAH_EN.map(([a, b]) => en(a, b)), en('I like bananas.', 'Saya suka pisang.')],
        soal: [['"Watermelon" artinya…', 'semangka', 'melon', 'nanas', 'pepaya']],
        resep: kosakata(BUAH_EN) },
      { id: 'profesi-inggris', judul: 'Jobs', ikon: '👩‍⚕️', ringkasan: 'Nama-nama pekerjaan dalam bahasa Inggris.',
        bisa: ['Menyebutkan nama pekerjaan dalam bahasa Inggris'],
        langkah: [...PROFESI_EN.map(([a, b]) => en(a, b)), en('My father is a farmer.', 'Ayah saya seorang petani.')],
        soal: [['"Nurse" artinya…', 'perawat', 'dokter', 'koki', 'sopir']],
        resep: [...kosakata(PROFESI_EN), TA([['doctor', 'in a hospital'], ['teacher', 'at school'], ['farmer', 'in the rice field'], ['pilot', 'on an airplane'], ['chef', 'in the kitchen'], ['fisherman', 'at sea']], ['Where does a {a} usually work?'], ['Who usually works {b}?'])] },
    ] },
  ],
};


// ===================================================================== BAHAN TAMBAHAN (≥ 200 variasi per pelajaran)
const TAMBAH = {
  'utama-penjelas': [T([['Lingkungan sekolah kami asri. Banyak pohon rindang di halaman. Udaranya sejuk.', 'Lingkungan sekolah kami asri.'], ['Kucingku sangat manja. Ia suka tidur di pangkuanku. Ia selalu minta dielus.', 'Kucingku sangat manja.'], ['Pasar itu selalu ramai. Pedagang berjualan sejak subuh. Pembeli datang silih berganti.', 'Pasar itu selalu ramai.'], ['Andi bangun pagi. Ia membersihkan kamar. Ia membantu ibu menyapu. Andi memang anak yang rajin.', 'Andi memang anak yang rajin.'], ['Bayam mengandung zat besi. Wortel kaya vitamin A. Tomat kaya vitamin C. Jadi, sayuran sangat bermanfaat bagi tubuh.', 'Jadi, sayuran sangat bermanfaat bagi tubuh.'], ['Desa Sukamaju sangat subur. Sawahnya hijau membentang. Hasil panennya selalu melimpah.', 'Desa Sukamaju sangat subur.']], ['Kalimat utama paragraf "{a}" adalah…'])],
  'adiksimba': [P('teks berita', ['Berita berisi peristiwa yang benar-benar terjadi.', 'Berita menjawab pertanyaan apa, siapa, kapan, di mana, mengapa, dan bagaimana.', 'Unsur "kapan" menunjukkan waktu kejadian.', 'Unsur "di mana" menunjukkan tempat kejadian.', 'Berita disampaikan secara jelas dan tidak memihak.'], ['Berita berisi cerita khayalan.', 'Unsur "siapa" menunjukkan tempat kejadian.', 'Unsur "mengapa" menunjukkan waktu kejadian.', 'Berita harus berbentuk puisi.', 'Berita tidak perlu menyebutkan waktu kejadian.'])],
  'pantun': [T([['Pergi ke pasar membeli tomat', 'sampiran'], ['Tomat dibawa dalam keranjang', 'sampiran'], ['Mari belajar dengan semangat', 'isi'], ['Agar menjadi anak cemerlang', 'isi'], ['Burung camar terbang tinggi', 'sampiran'], ['Hinggap sebentar di atas dahan', 'sampiran'], ['Rajin belajar setiap hari', 'isi'], ['Supaya pintar di masa depan', 'isi']], ['Dalam pantun, baris "{a}" termasuk…']),
    T([['pantun nasihat', 'berisi pesan atau petuah'], ['pantun jenaka', 'berisi hal lucu untuk menghibur'], ['pantun teka-teki', 'berisi tebakan'], ['pantun anak', 'berisi perasaan anak-anak, misalnya gembira atau sedih']], ['{a} adalah pantun yang…'], ['Pantun yang {b} disebut…'])],
  'fotosintesis': [T([['produsen', 'makhluk hidup yang membuat makanannya sendiri'], ['konsumen', 'makhluk hidup yang memakan makhluk hidup lain'], ['pengurai', 'makhluk hidup yang menguraikan sisa makhluk hidup']], ['Dalam rantai makanan, {a} adalah…'], ['Makhluk hidup {b} disebut…']), T([['padi', 'produsen'], ['rumput', 'produsen'], ['pohon mangga', 'produsen'], ['kambing', 'konsumen'], ['ulat', 'konsumen'], ['elang', 'konsumen'], ['jamur', 'pengurai'], ['bakteri pembusuk', 'pengurai']], ['Dalam rantai makanan, {a} berperan sebagai…'], ['Contoh {b} adalah…'])],
  'bunga-penyerbukan': [P('bunga dan penyerbukan', ['Benang sari menghasilkan serbuk sari.', 'Putik adalah alat kelamin betina pada bunga.', 'Penyerbukan adalah menempelnya serbuk sari di kepala putik.', 'Mahkota bunga yang berwarna cerah menarik serangga.', 'Kelopak bunga melindungi bunga saat masih kuncup.', 'Setelah penyerbukan dan pembuahan, bakal buah dapat menjadi buah.', 'Lebah membantu penyerbukan saat mengisap nektar.'], ['Putik menghasilkan serbuk sari.', 'Benang sari adalah alat kelamin betina.', 'Mahkota bunga berfungsi menyerap air dari tanah.', 'Penyerbukan adalah jatuhnya daun ke tanah.', 'Kelopak bunga menghasilkan biji.', 'Lebah merusak semua bunga yang dihinggapinya.', 'Penyerbukan hanya bisa dibantu oleh manusia.'])],
  'bhinneka': [T([['Garuda Pancasila', 'lambang negara'], ['Bhinneka Tunggal Ika', 'semboyan negara'], ['Bahasa Indonesia', 'bahasa negara'], ['Indonesia Raya', 'lagu kebangsaan'], ['Sang Saka Merah Putih', 'bendera negara']], ['{a} adalah…'], ['{b} Indonesia adalah…'])],
  'gotong-royong': [T([['kerja bakti membersihkan selokan', 'gotong royong'], ['piket kelas bersama', 'gotong royong'], ['membangun pos ronda bersama warga', 'gotong royong'], ['memilih ketua kelas bersama', 'musyawarah'], ['menentukan tempat karya wisata bersama', 'musyawarah'], ['rapat warga menentukan jadwal ronda', 'musyawarah']], ['"{a}" adalah contoh…'], ['Contoh {b} adalah…'])],
  'unsur-rupa': [P('unsur seni rupa', ['Titik adalah unsur seni rupa yang paling dasar.', 'Garis terbentuk dari titik-titik yang bersambung.', 'Bidang terbentuk dari garis yang ujungnya bertemu.', 'Tekstur nyata dapat dirasakan dengan cara diraba.', 'Tekstur semu hanya terlihat dan tidak terasa saat diraba.', 'Garis lengkung memberi kesan lembut.', 'Patung memiliki bentuk tiga dimensi.'], ['Garis adalah unsur seni rupa yang paling dasar.', 'Tekstur semu dapat dirasakan saat diraba.', 'Gambar kayu di kertas memiliki tekstur nyata.', 'Garis lurus memberi kesan lembut dan luwes.', 'Bidang terbentuk dari warna yang dicampur.', 'Lukisan di kertas memiliki volume nyata.', 'Amplas memiliki tekstur semu.'])],
  'gambar-bentuk': [T([['bagian yang menghadap sumber cahaya', 'paling terang'], ['bagian yang membelakangi sumber cahaya', 'paling gelap'], ['bayangan benda', 'berada di sisi yang berlawanan dengan sumber cahaya']], ['Saat menggambar bentuk, {a}…']), P('menggambar bentuk', ['Menggambar bentuk berarti menggambar benda seperti aslinya.', 'Arsir silang dibuat dengan garis yang saling menyilang.', 'Pointilis dibuat dengan titik-titik.', 'Dussel dibuat dengan menggosok goresan pensil.', 'Pensil 2B lebih lunak dan lebih hitam daripada pensil HB.', 'Objek gambar bentuk dapat berupa buah, botol, atau gelas.'], ['Pointilis dibuat dengan garis menyilang.', 'Dussel dibuat dengan titik-titik kecil.', 'Menggambar bentuk berarti menggambar khayalan bebas tanpa melihat benda.', 'Pensil HB lebih hitam daripada pensil 6B.', 'Arsir sejajar dibuat dengan garis berlawanan arah tak beraturan.', 'Menggambar bentuk tidak memerlukan gelap terang.'])],
  'patung': [T([['Patung Garuda Wisnu Kencana', 'Bali'], ['Monumen Nasional (Monas)', 'Jakarta'], ['Patung Sura dan Baya', 'Surabaya'], ['Candi Borobudur', 'Magelang, Jawa Tengah'], ['Candi Prambanan', 'perbatasan Yogyakarta dan Jawa Tengah']], ['{a} terdapat di…'], ['Karya yang terdapat di {b} adalah…']),
    P('membuat patung', ['Tanah liat termasuk bahan lunak.', 'Kayu dan batu termasuk bahan keras.', 'Plastisin dapat dibentuk berulang kali.', 'Patung dari tanah liat dapat dibakar agar keras.', 'Alat butsir dipakai untuk membentuk tanah liat.'], ['Batu termasuk bahan lunak untuk butsir.', 'Plastisin harus dipahat dengan palu.', 'Teknik cor tidak memerlukan cetakan.', 'Alat butsir dipakai untuk menuang logam cair.', 'Tanah liat termasuk bahan keras seperti batu.'])],
  'batik': [T([['batik tulis', 'dibuat dengan canting'], ['batik cap', 'dibuat dengan cap (stempel) tembaga'], ['batik printing', 'dibuat dengan mesin cetak']], ['{a}…'], ['Batik yang {b} disebut…'])],
  'sepak-bola': [T([['menggiring bola', 'dribbling'], ['mengoper bola', 'passing'], ['menghentikan bola', 'stopping'], ['menyundul bola', 'heading'], ['menendang ke gawang', 'shooting']], ['Istilah untuk {a} adalah…'], ['Dalam sepak bola, {b} artinya…'])],
  'bola-voli': [T([['servis', 'serve'], ['passing bawah', 'forearm pass'], ['smes', 'spike'], ['blok', 'block']], ['Istilah bahasa Inggris untuk {a} dalam bola voli adalah…'], ['Dalam bola voli, "{b}" disebut juga…']), T([['bola voli', 'net'], ['sepak bola', 'gawang'], ['bola basket', 'ring (keranjang)'], ['bulu tangkis', 'net dan raket']], ['Perlengkapan khas lapangan atau permainan {a} adalah…'])],
};
const tambahP = (id, ...resep) => TAMBAH[id].push(...resep);
tambahP('utama-penjelas', P('paragraf', ['Paragraf terdiri atas kalimat utama dan kalimat penjelas.', 'Baris pertama paragraf biasanya ditulis menjorok ke dalam.', 'Semua kalimat dalam satu paragraf membahas hal yang sama.', 'Kalimat utama bersifat umum.', 'Kalimat penjelas bersifat lebih khusus atau rinci.'], ['Satu paragraf boleh membahas banyak hal yang tidak berhubungan.', 'Kalimat utama bersifat paling rinci.', 'Paragraf tidak memerlukan kalimat utama.', 'Kalimat penjelas selalu berupa pertanyaan.', 'Paragraf hanya boleh terdiri atas satu kata.']));
tambahP('pantun', P('pantun nasihat', ['Pantun adalah puisi lama Melayu.', 'Sampiran pantun biasanya menggambarkan alam atau kegiatan sehari-hari.', 'Pesan pantun ada pada bagian isi.', 'Akhir baris pertama berima dengan akhir baris ketiga.', 'Akhir baris kedua berima dengan akhir baris keempat.'], ['Pesan pantun ada pada bagian sampiran.', 'Akhir baris pertama berima dengan akhir baris kedua.', 'Pantun adalah puisi modern tanpa aturan.', 'Pantun selalu terdiri atas enam baris.', 'Isi pantun berada di baris pertama.']));
tambahP('bhinneka', P('keberagaman Indonesia', ['Indonesia memiliki ratusan suku bangsa.', 'Indonesia memiliki ratusan bahasa daerah.', 'Bahasa Indonesia mempersatukan berbagai suku bangsa.', 'Keberagaman adalah kekayaan bangsa.', 'Perbedaan suku tidak boleh menjadi alasan bermusuhan.'], ['Indonesia hanya memiliki satu suku bangsa.', 'Keberagaman membuat kita harus saling bermusuhan.', 'Bahasa daerah dilarang dipakai di rumah.', 'Semua orang Indonesia harus berasal dari daerah yang sama.', 'Perbedaan agama adalah alasan untuk saling mengejek.']));
tambahP('gotong-royong', P('musyawarah', ['Musyawarah dilakukan untuk mencapai mufakat.', 'Mufakat berarti kesepakatan bersama.', 'Dalam musyawarah, setiap orang boleh menyampaikan pendapat.', 'Jika mufakat tidak tercapai, keputusan dapat diambil dengan pemungutan suara.', 'Hasil musyawarah harus dilaksanakan bersama.'], ['Dalam musyawarah, hanya ketua yang boleh berpendapat.', 'Hasil musyawarah boleh diabaikan jika kita tidak setuju.', 'Mufakat berarti keputusan satu orang saja.', 'Musyawarah dilakukan dengan cara bertengkar.', 'Pendapat teman yang berbeda harus ditertawakan.']));
tambahP('patung', T([['karya dua dimensi', 'memiliki panjang dan lebar saja'], ['karya tiga dimensi', 'memiliki panjang, lebar, dan tinggi (volume)']], ['{a}…'], ['Karya yang {b} disebut…']), T([['lukisan', 'karya dua dimensi'], ['poster', 'karya dua dimensi'], ['gambar ilustrasi', 'karya dua dimensi'], ['patung', 'karya tiga dimensi'], ['vas bunga dari tanah liat', 'karya tiga dimensi'], ['topeng kayu', 'karya tiga dimensi']], ['{a} termasuk…'], ['Contoh {b} adalah…']));
tambahP('batik', P('alat dan cara membatik', ['Malam harus dipanaskan sebelum dipakai dengan canting.', 'Bagian kain yang tertutup malam tidak terkena warna.', 'Batik cap dibuat lebih cepat daripada batik tulis.', 'Kain mori adalah bahan kain untuk membatik.', 'Batik dapat dipakai sebagai pakaian resmi.'], ['Malam dipakai dalam keadaan beku dan keras.', 'Bagian kain yang tertutup malam akan paling banyak menyerap warna.', 'Batik tulis dibuat lebih cepat daripada batik printing.', 'Canting dipakai untuk merebus kain.', 'Batik hanya boleh dipakai oleh orang tua.']), T([['Mega Mendung', 'Cirebon'], ['Tumpal', 'pinggiran kain berbentuk deretan segitiga'], ['Kawung', 'bentuk bulatan seperti buah aren yang tersusun']], ['Motif batik {a} dikenal berasal dari atau berbentuk…']));
tambahP('sepak-bola', P('teknik sepak bola', ['Mengoper jarak pendek paling tepat memakai kaki bagian dalam.', 'Menyundul bola memakai dahi.', 'Menggiring bola dilakukan dengan sentuhan kaki yang terkendali.', 'Pandangan diarahkan ke bola dan sekitar saat menggiring.', 'Penjaga gawang menjaga gawang dari serangan lawan.'], ['Menyundul bola memakai ubun-ubun belakang kepala.', 'Mengoper bola dilakukan dengan tangan oleh semua pemain.', 'Menggiring bola dilakukan dengan menendangnya sejauh mungkin.', 'Penjaga gawang tidak boleh menyentuh bola sama sekali.', 'Saat menggiring, mata harus terpejam.']));
tambahP('bola-voli', P('teknik bola voli', ['Saat passing bawah, kedua lengan dirapatkan dan diluruskan.', 'Passing atas memakai jari-jari kedua tangan.', 'Servis dilakukan dari belakang garis lapangan.', 'Smes dilakukan sambil melompat di dekat net.', 'Blok dilakukan di depan net.'], ['Saat passing bawah, bola ditendang dengan kaki.', 'Passing atas memakai siku.', 'Servis dilakukan dari bawah net.', 'Blok dilakukan di garis belakang lapangan.', 'Smes dilakukan sambil duduk.']));
for (const m of [bahasaIndonesia, matematika, ipas, pancasila, seniRupa, pjok, bahasaInggris])
  for (const b of m.bab) for (const pl of b.pelajaran) if (TAMBAH[pl.id]) pl.resep = [...(pl.resep ?? []), ...TAMBAH[pl.id]];

export default {
  dir: '03-sd/04-kelas-4',
  info: { nama: 'Kelas 4', ikon: '4️⃣', keterangan: 'Fase B · KPK & FPB, pecahan, keliling & luas, IPAS, Bahasa Inggris' },
  bank: bankDasar,
  permainan: permainanSD,
  mapel: [bahasaIndonesia, matematika, ipas, pancasila, seniRupa, pjok, bahasaInggris],
};
