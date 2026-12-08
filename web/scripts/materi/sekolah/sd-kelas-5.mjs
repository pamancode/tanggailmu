// SD KELAS 5 (Fase C Kurikulum Merdeka, awal) — Semester 1 & 2.
// Mapel: Bahasa Indonesia, Matematika, IPAS, Pendidikan Pancasila, Seni Rupa, PJOK, Bahasa Inggris.
import { bankDasar, permainanSD, t, c, d, tp, en, P, T, TA, SIKAP } from './_alat.mjs';

// ===================================================================== BAHASA INDONESIA
const bahasaIndonesia = {
  id: 'bahasa-indonesia', nama: 'Bahasa Indonesia', ikon: '📖', warna: '#ef4444', ket: 'Unsur cerita, fakta dan opini, wawancara, iklan, dan majas',
  bab: [
    { s: 1, id: 'unsur-cerita', nama: 'Unsur Intrinsik Cerita', ikon: '📚', pelajaran: [
      { id: 'unsur-intrinsik', judul: 'Tema, Tokoh, Latar, Alur, dan Amanat', ikon: '📚', ringkasan: 'Unsur intrinsik adalah unsur pembangun cerita dari dalam.',
        bisa: ['Menyebutkan unsur intrinsik cerita', 'Menentukan unsur intrinsik dari sebuah cerita'],
        langkah: [d('Unsur intrinsik', ['Tema: gagasan pokok cerita', 'Tokoh: pelaku dalam cerita', 'Penokohan: watak atau sifat tokoh', 'Latar: tempat, waktu, dan suasana', 'Alur: rangkaian peristiwa', 'Sudut pandang: posisi pengarang dalam bercerita', 'Amanat: pesan yang ingin disampaikan']),
          c('Cerita "Kancil dan Siput"', 'Kancil yang sombong menantang Siput lomba lari di tepi sungai pada pagi hari. Siput yang cerdik meminta teman-temannya berjajar di sepanjang sungai. Setiap kali Kancil memanggil, ada siput yang menjawab di depannya. Kancil kelelahan dan mengaku kalah.\n\nTokoh: Kancil (sombong), Siput (cerdik)\nLatar: tepi sungai, pagi hari\nAmanat: jangan sombong dan meremehkan orang lain.')],
        soal: [['Pesan yang ingin disampaikan pengarang disebut…', 'amanat', 'tema', 'latar', 'alur']],
        resep: [T([['tema', 'gagasan pokok yang mendasari cerita'], ['tokoh', 'pelaku dalam cerita'], ['penokohan', 'watak atau sifat tokoh'], ['latar', 'tempat, waktu, dan suasana cerita'], ['alur', 'rangkaian peristiwa dalam cerita'], ['sudut pandang', 'posisi pengarang dalam bercerita'], ['amanat', 'pesan yang ingin disampaikan pengarang']], ['Dalam cerita, {a} adalah…'], ['Unsur cerita yang berupa {b} disebut…']),
          T([['Siapa tokoh yang sombong?', 'Kancil'], ['Siapa tokoh yang cerdik?', 'Siput'], ['Di mana latar tempatnya?', 'tepi sungai'], ['Kapan latar waktunya?', 'pagi hari'], ['Siapa yang kalah?', 'Kancil'], ['Apa amanatnya?', 'jangan sombong dan meremehkan orang lain']], ['Cerita "Kancil dan Siput": {a}']),
          T([['alur maju', 'peristiwa diceritakan urut dari awal sampai akhir'], ['alur mundur', 'cerita dimulai dari akhir lalu kembali ke masa lalu'], ['alur campuran', 'gabungan alur maju dan alur mundur']], ['{a} adalah…'], ['Alur yang {b} disebut…']),
          T([['sudut pandang orang pertama', 'memakai kata "aku" atau "saya"'], ['sudut pandang orang ketiga', 'memakai kata "dia" atau nama tokoh']], ['{a}…'])] },
      { id: 'fakta-opini', judul: 'Kalimat Fakta dan Opini', ikon: '🧐', ringkasan: 'Fakta adalah kenyataan yang dapat dibuktikan; opini adalah pendapat seseorang.',
        bisa: ['Membedakan kalimat fakta dan opini'],
        langkah: [d('Ciri fakta', ['Dapat dibuktikan kebenarannya', 'Sering memuat angka, tanggal, atau data', 'Benar untuk semua orang']), d('Ciri opini', ['Berupa pendapat atau perasaan', 'Sering memakai kata: menurut saya, sebaiknya, mungkin, paling, sepertinya', 'Bisa berbeda antara satu orang dan orang lain'])],
        soal: [['"Menurut saya, nasi goreng adalah makanan paling enak." Kalimat ini termasuk…', 'opini', 'fakta', 'pantun', 'berita']],
        resep: [T([['Indonesia merdeka pada 17 Agustus 1945.', 'fakta'], ['Air mendidih pada suhu 100 °C di permukaan laut.', 'fakta'], ['Bendera Indonesia berwarna merah dan putih.', 'fakta'], ['Satu minggu terdiri atas tujuh hari.', 'fakta'], ['Kelas kami terdiri atas 28 siswa.', 'fakta'], ['Matahari terbit di sebelah timur.', 'fakta'], ['Menurut saya, film itu sangat membosankan.', 'opini'], ['Sepertinya besok akan menjadi hari yang menyenangkan.', 'opini'], ['Rendang adalah makanan paling enak di dunia.', 'opini'], ['Sebaiknya kita berlibur ke pantai saja.', 'opini'], ['Lagu itu terdengar paling merdu di telingaku.', 'opini'], ['Mungkin Rina lebih cocok menjadi ketua kelas.', 'opini']], ['Kalimat "{a}" termasuk…'], ['Contoh kalimat {b} adalah…'])] },
    ] },
    { s: 1, id: 'wawancara', nama: 'Wawancara', ikon: '🎤', pelajaran: [
      { id: 'wawancara', judul: 'Melakukan Wawancara', ikon: '🎤', ringkasan: 'Wawancara adalah tanya jawab dengan narasumber untuk mendapatkan informasi.',
        bisa: ['Menyusun pertanyaan wawancara 5W + 1H', 'Melakukan wawancara dengan sopan'],
        langkah: [d('Tahap wawancara', ['Persiapan: menentukan narasumber, tujuan, dan daftar pertanyaan', 'Pelaksanaan: memberi salam, memperkenalkan diri, bertanya dengan sopan, mencatat jawaban', 'Penutup: mengucapkan terima kasih, lalu menulis laporan']), tp('Orang yang diwawancarai disebut narasumber. Orang yang bertanya disebut pewawancara.')],
        soal: [['Orang yang memberi informasi dalam wawancara disebut…', 'narasumber', 'pewawancara', 'penonton', 'moderator']],
        resep: [T([['menentukan narasumber', 'tahap persiapan'], ['menyusun daftar pertanyaan', 'tahap persiapan'], ['membuat janji dengan narasumber', 'tahap persiapan'], ['memberi salam dan memperkenalkan diri', 'tahap pelaksanaan'], ['mencatat jawaban narasumber', 'tahap pelaksanaan'], ['mengucapkan terima kasih', 'tahap penutup'], ['menulis laporan hasil wawancara', 'tahap penutup']], ['"{a}" termasuk…'], ['Kegiatan pada {b} wawancara adalah…']),
          ...SIKAP('sikap pewawancara', ['Memberi salam sebelum bertanya.', 'Memakai bahasa yang sopan.', 'Mendengarkan jawaban narasumber sampai selesai.', 'Mencatat jawaban dengan teliti.', 'Mengucapkan terima kasih di akhir wawancara.'], ['Memotong jawaban narasumber.', 'Bertanya hal pribadi yang membuat narasumber tidak nyaman.', 'Datang terlambat tanpa kabar.', 'Bermain HP saat narasumber berbicara.', 'Memaksa narasumber menjawab.'])] },
    ] },
    { s: 2, id: 'iklan', nama: 'Iklan dan Poster', ikon: '📢', pelajaran: [
      { id: 'iklan', judul: 'Iklan Niaga dan Iklan Layanan Masyarakat', ikon: '📢', ringkasan: 'Iklan niaga menawarkan barang/jasa; iklan layanan masyarakat mengajak berbuat baik.',
        bisa: ['Membedakan jenis iklan', 'Menyebutkan ciri bahasa iklan'],
        langkah: [d('Jenis iklan', ['Iklan niaga: menawarkan barang atau jasa agar dibeli', 'Iklan layanan masyarakat: mengajak masyarakat berbuat baik, tidak untuk mencari untung']), d('Ciri bahasa iklan', ['Singkat, padat, dan jelas', 'Menarik perhatian', 'Memakai kalimat ajakan atau persuasif', 'Jujur dan tidak menipu'])],
        soal: [['"Ayo buang sampah pada tempatnya!" termasuk iklan…', 'layanan masyarakat', 'niaga', 'lowongan kerja', 'jual beli']],
        resep: [T([['Ayo buang sampah pada tempatnya!', 'iklan layanan masyarakat'], ['Hemat air, hemat kehidupan.', 'iklan layanan masyarakat'], ['Cuci tangan pakai sabun, cegah penyakit.', 'iklan layanan masyarakat'], ['Pakai helm, selamat sampai tujuan.', 'iklan layanan masyarakat'], ['Ayo ke posyandu setiap bulan!', 'iklan layanan masyarakat'], ['Sepatu Lincah, diskon 30% minggu ini!', 'iklan niaga'], ['Les Bahasa Inggris Cerdas, daftar sekarang gratis tas!', 'iklan niaga'], ['Roti Lembut, enak dan bergizi, hanya Rp5.000.', 'iklan niaga'], ['Servis sepeda cepat dan murah di Bengkel Maju.', 'iklan niaga'], ['Dijual rumah strategis dekat sekolah.', 'iklan niaga']], ['"{a}" termasuk…'], ['Contoh {b} adalah…']),
          P('iklan', ['Iklan niaga bertujuan menawarkan barang atau jasa.', 'Iklan layanan masyarakat tidak bertujuan mencari keuntungan.', 'Bahasa iklan singkat dan menarik.', 'Iklan sebaiknya jujur tentang barang yang ditawarkan.', 'Iklan dapat dimuat di koran, radio, televisi, dan internet.'], ['Iklan layanan masyarakat bertujuan menjual barang.', 'Bahasa iklan harus panjang dan bertele-tele.', 'Iklan boleh berbohong agar barang laku.', 'Iklan niaga selalu gratis dan tidak menjual apa pun.', 'Iklan hanya bisa dimuat di buku pelajaran.'])] },
    ] },
    { s: 2, id: 'majas', nama: 'Majas (Gaya Bahasa)', ikon: '🎨', pelajaran: [
      { id: 'majas', judul: 'Personifikasi, Hiperbola, dan Perumpamaan', ikon: '✨', ringkasan: 'Majas membuat tulisan lebih indah dan hidup.',
        bisa: ['Mengenali majas personifikasi, hiperbola, dan perumpamaan'],
        langkah: [d('Tiga majas', ['Personifikasi: benda mati digambarkan seperti manusia → "Daun nyiur melambai-lambai."', 'Hiperbola: melebih-lebihkan → "Tangisnya membanjiri seluruh rumah."', 'Perumpamaan (simile): membandingkan dengan kata seperti, bagai, bak, laksana → "Wajahnya bagai bulan purnama."'])],
        soal: [['"Angin berbisik di telingaku." Kalimat ini memakai majas…', 'personifikasi', 'hiperbola', 'perumpamaan', 'pantun']],
        resep: [T([['Daun nyiur melambai-lambai.', 'personifikasi'], ['Angin berbisik di telingaku.', 'personifikasi'], ['Mentari tersenyum di pagi hari.', 'personifikasi'], ['Ombak berkejaran di tepi pantai.', 'personifikasi'], ['Tangisnya membanjiri seluruh rumah.', 'hiperbola'], ['Aku sudah menunggumu seribu tahun.', 'hiperbola'], ['Suaranya membelah bumi.', 'hiperbola'], ['Tumpukan tugasnya setinggi gunung.', 'hiperbola'], ['Wajahnya bagai bulan purnama.', 'perumpamaan'], ['Larinya cepat seperti kilat.', 'perumpamaan'], ['Hatinya lembut bak sutra.', 'perumpamaan'], ['Kedua anak itu seperti pinang dibelah dua.', 'perumpamaan']], ['Kalimat "{a}" memakai majas…'], ['Contoh majas {b} adalah…']),
          T([['personifikasi', 'benda mati digambarkan seperti manusia'], ['hiperbola', 'melebih-lebihkan sesuatu'], ['perumpamaan', 'membandingkan dengan kata seperti, bagai, atau bak']], ['Majas {a} adalah majas yang…'], ['Majas yang {b} disebut…'])] },
    ] },
  ],
};

// ===================================================================== MATEMATIKA
const BANGUN_RUANG = [['kubus', '6 sisi, 12 rusuk, 8 titik sudut'], ['balok', '6 sisi, 12 rusuk, 8 titik sudut'], ['prisma segitiga', '5 sisi, 9 rusuk, 6 titik sudut'], ['limas segiempat', '5 sisi, 8 rusuk, 5 titik sudut'], ['limas segitiga', '4 sisi, 6 rusuk, 4 titik sudut'], ['tabung', '3 sisi, 2 rusuk, tanpa titik sudut'], ['kerucut', '2 sisi, 1 rusuk, 1 titik puncak'], ['bola', '1 sisi lengkung, tanpa rusuk']];
const matematika = {
  id: 'matematika', nama: 'Matematika', ikon: '🔢', warna: '#3b82f6', ket: 'Operasi pecahan, persen, kecepatan, debit, skala, volume, bangun ruang, dan data',
  bab: [
    { s: 1, id: 'pecahan', nama: 'Operasi Pecahan', ikon: '🍕', pelajaran: [
      { id: 'tambah-kurang-pecahan', judul: 'Menjumlah dan Mengurang Pecahan Beda Penyebut', ikon: '➕', ringkasan: 'Samakan penyebut dengan KPK, lalu jumlahkan atau kurangkan pembilangnya.',
        bisa: ['Menjumlahkan dan mengurangkan pecahan berbeda penyebut', 'Mengubah pecahan biasa menjadi pecahan campuran'],
        langkah: [c('Contoh', '1/2 + 1/3\nKPK 2 dan 3 = 6\n= 3/6 + 2/6 = 5/6'), c('Pecahan campuran', '7/3 = 2 1/3 (7 : 3 = 2 sisa 1)\n2 1/3 = (2 × 3 + 1)/3 = 7/3'), tp('Jangan menjumlahkan penyebut! 1/2 + 1/3 BUKAN 2/5.')],
        soal: [['1/2 + 1/4 = …', '3/4', '2/6', '2/4', '1/6']],
        resep: [{ jenis: 'pecahan', mode: ['tambah-beda', 'kurang-beda', 'campuran'] }] },
      { id: 'kali-persen', judul: 'Perkalian Pecahan dan Persen', ikon: '💯', ringkasan: 'Kalikan pembilang dengan pembilang, penyebut dengan penyebut. Persen berarti per seratus.',
        bisa: ['Mengalikan pecahan', 'Mengubah pecahan menjadi persen dan sebaliknya', 'Menghitung persen dari suatu bilangan'],
        langkah: [c('Perkalian pecahan', '2/3 × 3/4 = 6/12 = 1/2'), c('Persen', '25% = 25/100 = 1/4\n3/5 = 60/100 = 60%\n10% dari Rp50.000 = Rp5.000')],
        soal: [['50% sama dengan…', '1/2', '1/5', '2/5', '1/50']],
        resep: [{ jenis: 'pecahan', mode: ['kali', 'persen'] }, { jenis: 'persen' }] },
    ] },
    { s: 1, id: 'kecepatan-debit', nama: 'Kecepatan, Debit, dan Skala', ikon: '🚗', pelajaran: [
      { id: 'kecepatan', judul: 'Kecepatan, Jarak, dan Waktu', ikon: '🚗', ringkasan: 'Jarak = kecepatan × waktu.',
        bisa: ['Menghitung jarak, waktu, atau kecepatan'],
        langkah: [d('Rumus', ['Jarak = kecepatan × waktu', 'Kecepatan = jarak : waktu', 'Waktu = jarak : kecepatan']), c('Contoh', 'Motor melaju 40 km/jam selama 3 jam → jarak = 40 × 3 = 120 km')],
        soal: [['Jarak 150 km ditempuh dalam 3 jam. Kecepatannya…', '50 km/jam', '450 km/jam', '153 km/jam', '30 km/jam']],
        resep: [{ jenis: 'terapan', mode: ['kecepatan'] }, { jenis: 'konversi', satuan: [['jam', 'menit', 60], ['km', 'm', 1000]], maks: 10 }] },
      { id: 'debit', judul: 'Debit Air', ikon: '🚰', ringkasan: 'Debit = volume : waktu, misalnya liter per menit.',
        bisa: ['Menghitung debit, volume, dan waktu aliran'],
        langkah: [d('Rumus', ['Debit = volume : waktu', 'Volume = debit × waktu', 'Waktu = volume : debit']), d('Satuan volume', ['1 liter = 1 dm³', '1 liter = 1.000 ml', '1 m³ = 1.000 liter'])],
        soal: [['Kran mengalirkan 5 liter per menit. Dalam 4 menit air yang keluar…', '20 liter', '9 liter', '1 liter', '54 liter']],
        resep: [{ jenis: 'terapan', mode: ['debit'] }, { jenis: 'konversi', satuan: [['liter', 'ml', 1000], ['m³', 'liter', 1000], ['m³', 'dm³', 1000]], maks: 10 }] },
      { id: 'skala', judul: 'Skala Peta', ikon: '🗺️', ringkasan: 'Skala adalah perbandingan jarak pada peta dengan jarak sebenarnya.',
        bisa: ['Menghitung jarak sebenarnya dari skala'],
        langkah: [c('Contoh', 'Skala 1 : 100.000 artinya 1 cm di peta = 100.000 cm = 1 km sebenarnya.\nJarak di peta 5 cm → jarak sebenarnya 5 km.'), tp('Ingat: 1 km = 100.000 cm.')],
        soal: [['Skala 1 : 100.000, jarak di peta 3 cm. Jarak sebenarnya…', '3 km', '30 km', '300 km', '0,3 km']],
        resep: [{ jenis: 'terapan', mode: ['skala'] }] },
    ] },
    { s: 2, id: 'bangun-ruang', nama: 'Bangun Ruang dan Volume', ikon: '🧊', pelajaran: [
      { id: 'sifat-bangun-ruang', judul: 'Sifat Bangun Ruang', ikon: '🎲', ringkasan: 'Sisi, rusuk, dan titik sudut kubus, balok, prisma, limas, tabung, kerucut, dan bola.',
        bisa: ['Menyebutkan sifat bangun ruang', 'Mengenali benda berbentuk bangun ruang'],
        langkah: [d('Sifat bangun ruang', BANGUN_RUANG.map(([a, b]) => `${a}: ${b}`)), tp('Jaring-jaring kubus terdiri atas 6 persegi yang sama besar.')],
        soal: [['Banyak rusuk kubus adalah…', '12', '6', '8', '4']],
        resep: [T(BANGUN_RUANG, ['Bangun {a} memiliki…'], ['Bangun ruang yang memiliki {b} adalah…']),
          T([['dadu', 'kubus'], ['kardus mi', 'balok'], ['batu bata', 'balok'], ['kaleng susu', 'tabung'], ['pipa air', 'tabung'], ['topi ulang tahun', 'kerucut'], ['bola sepak', 'bola'], ['tenda pramuka', 'prisma segitiga'], ['piramida di Mesir', 'limas segiempat']], ['Benda {a} berbentuk…'], ['Contoh benda berbentuk {b} adalah…'])] },
      { id: 'volume', judul: 'Volume Kubus dan Balok', ikon: '📦', ringkasan: 'Volume kubus = s × s × s; volume balok = p × l × t.',
        bisa: ['Menghitung volume kubus dan balok'],
        langkah: [d('Rumus volume', ['Kubus: V = s × s × s', 'Balok: V = p × l × t']), c('Contoh', 'Balok 5 cm × 4 cm × 3 cm → V = 60 cm³\nKubus rusuk 4 cm → V = 64 cm³')],
        soal: [['Volume kubus dengan rusuk 3 cm adalah…', '27 cm³', '9 cm³', '18 cm³', '12 cm³']],
        resep: [{ jenis: 'terapan', mode: ['volume'] }, T([['volume kubus', 's × s × s'], ['volume balok', 'p × l × t'], ['luas persegi', 's × s'], ['keliling persegi', '4 × s']], ['Rumus {a} adalah…'], ['Rumus {b} dipakai untuk menghitung…'])] },
    ] },
    { s: 2, id: 'data', nama: 'Pengolahan Data', ikon: '📊', pelajaran: [
      { id: 'rata-rata', judul: 'Rata-Rata, Modus, dan Diagram', ikon: '📊', ringkasan: 'Rata-rata = jumlah data : banyak data; modus = data yang paling sering muncul.',
        bisa: ['Menghitung rata-rata', 'Menentukan modus', 'Membaca diagram'],
        langkah: [c('Contoh', 'Nilai: 7, 8, 8, 9, 8\nJumlah = 40, banyak data = 5\nRata-rata = 40 : 5 = 8\nModus = 8 (muncul 3 kali)')],
        soal: [['Rata-rata dari 6, 7, 8 adalah…', '7', '21', '8', '6']],
        resep: [{ jenis: 'data', maks: 15 },
          T([['4, 6, 8', '6'], ['5, 7, 9', '7'], ['2, 4, 6, 8', '5'], ['10, 20, 30', '20'], ['7, 7, 8, 10', '8'], ['3, 5, 7, 9, 11', '7'], ['6, 6, 6, 6', '6'], ['9, 8, 10, 9', '9'], ['12, 15, 18', '15'], ['1, 2, 3, 4, 5, 6, 7', '4']], ['Rata-rata dari data {a} adalah…']),
          T([['5, 6, 6, 7, 8', '6'], ['3, 3, 3, 4, 5', '3'], ['9, 8, 9, 7, 9', '9'], ['2, 4, 4, 5, 2, 4', '4'], ['10, 7, 7, 8', '7'], ['1, 5, 5, 5, 2', '5']], ['Modus dari data {a} adalah…'])] },
    ] },
  ],
};

// ===================================================================== IPAS
const KERAJAAN = [['Kutai', 'Kalimantan Timur'], ['Tarumanegara', 'Jawa Barat'], ['Sriwijaya', 'Sumatra Selatan'], ['Majapahit', 'Jawa Timur'], ['Samudra Pasai', 'Aceh'], ['Demak', 'Jawa Tengah'], ['Gowa-Tallo', 'Sulawesi Selatan'], ['Ternate', 'Maluku Utara']];
const ipas = {
  id: 'ipas', nama: 'IPAS', ikon: '🔬', warna: '#22c55e', ket: 'Organ tubuh, ekosistem, siklus air, kerajaan Nusantara, kemerdekaan, dan ekonomi',
  bab: [
    { s: 1, id: 'organ-tubuh', nama: 'Organ Tubuh Manusia', ikon: '🫁', pelajaran: [
      { id: 'pernapasan-pencernaan', judul: 'Pernapasan dan Pencernaan', ikon: '🫁', ringkasan: 'Alat pernapasan menukar oksigen dan karbon dioksida; alat pencernaan mengolah makanan.',
        bisa: ['Mengurutkan alat pernapasan dan pencernaan', 'Menjelaskan fungsi setiap organ'],
        langkah: [c('Jalan udara', 'hidung → tenggorokan → bronkus → bronkiolus → alveolus (di paru-paru)'), c('Jalan makanan', 'mulut → kerongkongan → lambung → usus halus → usus besar → anus'), d('Fungsi organ', ['Alveolus: tempat pertukaran oksigen dan karbon dioksida', 'Lambung: mencerna makanan dengan asam lambung', 'Usus halus: menyerap sari-sari makanan', 'Usus besar: menyerap air dari sisa makanan'])],
        soal: [['Sari-sari makanan diserap di…', 'usus halus', 'lambung', 'kerongkongan', 'usus besar']],
        resep: [T([['hidung', 'tenggorokan'], ['tenggorokan', 'bronkus'], ['bronkus', 'bronkiolus'], ['bronkiolus', 'alveolus']], ['Dalam jalan pernapasan, setelah {a} udara masuk ke…'], ['Sebelum masuk ke {b}, udara melewati…']),
          T([['mulut', 'kerongkongan'], ['kerongkongan', 'lambung'], ['lambung', 'usus halus'], ['usus halus', 'usus besar'], ['usus besar', 'anus']], ['Dalam pencernaan, setelah dari {a} makanan menuju…'], ['Sebelum sampai di {b}, makanan melewati…']),
          T([['alveolus', 'tempat pertukaran oksigen dan karbon dioksida'], ['lambung', 'mencerna makanan dengan bantuan asam lambung'], ['usus halus', 'menyerap sari-sari makanan'], ['usus besar', 'menyerap air dari sisa makanan'], ['kerongkongan', 'menyalurkan makanan dari mulut ke lambung'], ['gigi', 'mengunyah dan menghaluskan makanan']], ['Fungsi {a} adalah…'], ['Organ yang berfungsi {b} adalah…'])] },
      { id: 'peredaran-darah', judul: 'Jantung dan Peredaran Darah', ikon: '❤️', ringkasan: 'Jantung memompa darah ke seluruh tubuh melalui pembuluh darah.',
        bisa: ['Menyebutkan bagian sistem peredaran darah', 'Menjaga kesehatan jantung'],
        langkah: [d('Bagian peredaran darah', ['Jantung: memompa darah', 'Pembuluh nadi (arteri): membawa darah keluar dari jantung', 'Pembuluh balik (vena): membawa darah kembali ke jantung', 'Sel darah merah: mengangkut oksigen', 'Sel darah putih: melawan kuman', 'Keping darah: membantu pembekuan darah saat luka'])],
        soal: [['Sel darah yang melawan kuman penyakit adalah…', 'sel darah putih', 'sel darah merah', 'keping darah', 'plasma']],
        resep: [T([['jantung', 'memompa darah ke seluruh tubuh'], ['pembuluh nadi (arteri)', 'membawa darah keluar dari jantung'], ['pembuluh balik (vena)', 'membawa darah kembali ke jantung'], ['sel darah merah', 'mengangkut oksigen'], ['sel darah putih', 'melawan kuman penyakit'], ['keping darah', 'membantu pembekuan darah saat luka']], ['Fungsi {a} adalah…'], ['Bagian yang berfungsi {b} adalah…']),
          ...SIKAP('menjaga kesehatan jantung', ['Berolahraga secara teratur.', 'Makan sayur dan buah.', 'Tidur cukup.', 'Tidak merokok.', 'Mengurangi makanan berlemak dan terlalu asin.'], ['Merokok.', 'Malas bergerak seharian.', 'Sering makan gorengan berlebihan.', 'Begadang setiap malam.', 'Minum minuman manis berlebihan setiap hari.'])] },
    ] },
    { s: 1, id: 'ekosistem', nama: 'Ekosistem', ikon: '🌳', pelajaran: [
      { id: 'rantai-makanan', judul: 'Rantai Makanan dan Simbiosis', ikon: '🐍', ringkasan: 'Peristiwa makan dan dimakan membentuk rantai makanan; simbiosis adalah hubungan erat dua makhluk hidup.',
        bisa: ['Menyusun rantai makanan', 'Membedakan jenis simbiosis'],
        langkah: [c('Contoh rantai makanan', 'padi → tikus → ular → elang'), d('Jenis simbiosis', ['Mutualisme: saling menguntungkan (lebah dan bunga)', 'Komensalisme: satu untung, yang lain tidak dirugikan (anggrek dan pohon)', 'Parasitisme: satu untung, yang lain dirugikan (benalu dan pohon mangga)'])],
        soal: [['Hubungan lebah dan bunga termasuk simbiosis…', 'mutualisme', 'parasitisme', 'komensalisme', 'kompetisi']],
        resep: [T([['lebah dan bunga', 'simbiosis mutualisme'], ['kupu-kupu dan bunga', 'simbiosis mutualisme'], ['burung jalak dan kerbau', 'simbiosis mutualisme'], ['anggrek dan pohon tempatnya menempel', 'simbiosis komensalisme'], ['ikan remora dan ikan hiu', 'simbiosis komensalisme'], ['benalu dan pohon mangga', 'simbiosis parasitisme'], ['kutu dan kucing', 'simbiosis parasitisme'], ['nyamuk dan manusia', 'simbiosis parasitisme'], ['tali putri dan tanaman inangnya', 'simbiosis parasitisme']], ['Hubungan {a} termasuk…'], ['Contoh {b} adalah…']),
          T([['padi → tikus → ular → …', 'elang'], ['daun → ulat → burung → …', 'elang'], ['fitoplankton → zooplankton → ikan kecil → …', 'ikan besar'], ['rumput → kambing → …', 'harimau']], ['Lanjutan rantai makanan "{a}" yang tepat adalah…']),
          T([['produsen', 'membuat makanan sendiri'], ['konsumen tingkat I', 'pemakan produsen (herbivora)'], ['konsumen tingkat II', 'pemakan konsumen tingkat I'], ['pengurai', 'menguraikan sisa makhluk hidup yang mati']], ['Dalam ekosistem, {a} adalah…'], ['Dalam ekosistem, makhluk hidup yang {b} disebut…'])] },
    ] },
    { s: 2, id: 'bumi', nama: 'Bumi dan Siklus Air', ikon: '🌧️', pelajaran: [
      { id: 'siklus-air', judul: 'Siklus Air', ikon: '🌧️', ringkasan: 'Air terus berputar: menguap, mengembun menjadi awan, turun sebagai hujan, dan meresap.',
        bisa: ['Mengurutkan tahap siklus air', 'Menjelaskan cara menghemat air'],
        langkah: [d('Tahap siklus air', ['Evaporasi: air laut dan sungai menguap karena panas matahari', 'Transpirasi: penguapan air dari tumbuhan', 'Kondensasi: uap air mengembun menjadi awan', 'Presipitasi: air turun sebagai hujan', 'Infiltrasi: air hujan meresap ke dalam tanah'])],
        soal: [['Uap air berubah menjadi awan disebut…', 'kondensasi', 'evaporasi', 'presipitasi', 'infiltrasi']],
        resep: [T([['evaporasi', 'penguapan air laut, sungai, dan danau'], ['transpirasi', 'penguapan air dari tumbuhan'], ['kondensasi', 'pengembunan uap air menjadi awan'], ['presipitasi', 'turunnya hujan'], ['infiltrasi', 'meresapnya air ke dalam tanah']], ['Dalam siklus air, {a} adalah…'], ['Dalam siklus air, {b} disebut…']),
          ...SIKAP('menghemat dan menjaga air', ['Menutup kran setelah dipakai.', 'Menyiram tanaman dengan air bekas mencuci sayur.', 'Membuat lubang biopori.', 'Menanam pohon di sekitar rumah.', 'Tidak membuang sampah ke sungai.'], ['Membiarkan kran menetes terus.', 'Mandi berjam-jam sambil bermain air.', 'Membuang sampah ke sungai.', 'Menebang pohon sembarangan.', 'Menutup semua tanah halaman dengan semen.'])] },
    ] },
    { s: 2, id: 'sejarah', nama: 'Sejarah Indonesia', ikon: '🏯', pelajaran: [
      { id: 'kerajaan', judul: 'Kerajaan Hindu-Buddha dan Islam', ikon: '🏯', ringkasan: 'Kerajaan-kerajaan Nusantara dan peninggalannya.',
        bisa: ['Menyebutkan kerajaan Hindu-Buddha dan Islam beserta letaknya', 'Menyebutkan peninggalannya'],
        langkah: [d('Kerajaan Hindu-Buddha', ['Kutai (Kalimantan Timur): kerajaan Hindu tertua, peninggalan prasasti Yupa', 'Tarumanegara (Jawa Barat): prasasti Ciaruteun', 'Sriwijaya (Sumatra Selatan): kerajaan Buddha, kerajaan maritim besar', 'Majapahit (Jawa Timur): Mahapatih Gajah Mada dan Sumpah Palapa']), d('Kerajaan Islam', ['Samudra Pasai (Aceh)', 'Demak (Jawa Tengah): Masjid Agung Demak', 'Gowa-Tallo (Sulawesi Selatan): Sultan Hasanuddin', 'Ternate (Maluku Utara)'])],
        soal: [['Kerajaan Hindu tertua di Indonesia adalah…', 'Kutai', 'Majapahit', 'Demak', 'Sriwijaya']],
        resep: [T(KERAJAAN, ['Kerajaan {a} terletak di wilayah…'], ['Kerajaan yang terletak di wilayah {b} adalah…']),
          T([['Kutai', 'kerajaan Hindu'], ['Tarumanegara', 'kerajaan Hindu'], ['Majapahit', 'kerajaan Hindu'], ['Sriwijaya', 'kerajaan Buddha'], ['Samudra Pasai', 'kerajaan Islam'], ['Demak', 'kerajaan Islam'], ['Gowa-Tallo', 'kerajaan Islam'], ['Ternate', 'kerajaan Islam']], ['Kerajaan {a} adalah…'], ['Contoh {b} adalah…']),
          T([['prasasti Yupa', 'Kutai'], ['prasasti Ciaruteun', 'Tarumanegara'], ['Sumpah Palapa', 'Majapahit'], ['Masjid Agung Demak', 'Demak'], ['prasasti Kedukan Bukit', 'Sriwijaya']], ['{a} adalah peninggalan Kerajaan…'], ['Peninggalan Kerajaan {b} adalah…'])] },
      { id: 'kemerdekaan', judul: 'Menuju Kemerdekaan', ikon: '🇮🇩', ringkasan: 'Kebangkitan nasional, Sumpah Pemuda, dan Proklamasi Kemerdekaan.',
        bisa: ['Menyebutkan peristiwa penting menuju kemerdekaan', 'Menghargai jasa para pahlawan'],
        langkah: [d('Peristiwa penting', ['20 Mei 1908: berdirinya Budi Utomo (Hari Kebangkitan Nasional)', '28 Oktober 1928: Sumpah Pemuda', '16 Agustus 1945: Peristiwa Rengasdengklok', '17 Agustus 1945: Proklamasi Kemerdekaan di Jalan Pegangsaan Timur 56, Jakarta']), d('Tokoh proklamasi', ['Soekarno dan Mohammad Hatta: proklamator', 'Sayuti Melik: mengetik naskah proklamasi', 'Fatmawati: menjahit bendera pusaka'])],
        soal: [['Naskah proklamasi diketik oleh…', 'Sayuti Melik', 'Soekarno', 'Fatmawati', 'Ahmad Soebardjo']],
        resep: [T([['Berdirinya Budi Utomo', '20 Mei 1908'], ['Sumpah Pemuda', '28 Oktober 1928'], ['Peristiwa Rengasdengklok', '16 Agustus 1945'], ['Proklamasi Kemerdekaan', '17 Agustus 1945'], ['Pengesahan Pancasila dan UUD 1945 oleh PPKI', '18 Agustus 1945']], ['{a} terjadi pada…'], ['Peristiwa pada {b} adalah…']),
          T([['mengetik naskah proklamasi', 'Sayuti Melik'], ['menjahit bendera pusaka', 'Fatmawati'], ['membacakan teks proklamasi', 'Soekarno'], ['mendampingi Soekarno sebagai proklamator', 'Mohammad Hatta']], ['Tokoh yang {a} adalah…'], ['Peran {b} dalam proklamasi adalah…']),
          P('proklamasi', ['Proklamasi dibacakan di Jalan Pegangsaan Timur 56, Jakarta.', 'Proklamasi dibacakan pada hari Jumat, 17 Agustus 1945.', 'Bendera pusaka dijahit oleh Fatmawati.', 'Soekarno dan Hatta disebut proklamator.', 'Hari Kebangkitan Nasional diperingati setiap 20 Mei.'], ['Proklamasi dibacakan di Rengasdengklok.', 'Proklamasi dibacakan pada 28 Oktober 1928.', 'Naskah proklamasi diketik oleh Fatmawati.', 'Sumpah Pemuda terjadi pada tahun 1945.', 'Budi Utomo berdiri pada 17 Agustus 1945.'])] },
    ] },
    { s: 2, id: 'ekonomi', nama: 'Kegiatan Ekonomi', ikon: '🏪', pelajaran: [
      { id: 'kegiatan-ekonomi', judul: 'Produksi, Distribusi, Konsumsi, dan Koperasi', ikon: '🏪', ringkasan: 'Tiga kegiatan ekonomi utama dan koperasi sebagai usaha bersama.',
        bisa: ['Membedakan produksi, distribusi, dan konsumsi', 'Menjelaskan koperasi'],
        langkah: [d('Kegiatan ekonomi', ['Produksi: membuat atau menambah nilai barang/jasa (petani menanam padi)', 'Distribusi: menyalurkan barang dari produsen ke konsumen (sopir truk mengantar beras)', 'Konsumsi: memakai barang/jasa (keluarga makan nasi)']), t('Koperasi adalah badan usaha bersama berasaskan kekeluargaan. Bapak Koperasi Indonesia adalah Mohammad Hatta. Hari Koperasi diperingati setiap 12 Juli.', 'Koperasi')],
        soal: [['Pedagang mengantar sayur ke pasar termasuk kegiatan…', 'distribusi', 'produksi', 'konsumsi', 'koperasi']],
        resep: [T([['petani menanam padi', 'produksi'], ['penjahit membuat baju', 'produksi'], ['pabrik membuat sepatu', 'produksi'], ['ibu membuat kue untuk dijual', 'produksi'], ['sopir truk mengantar beras ke toko', 'distribusi'], ['pedagang menjual sayur di pasar', 'distribusi'], ['kurir mengantar paket', 'distribusi'], ['keluarga makan nasi', 'konsumsi'], ['siswa memakai seragam baru', 'konsumsi'], ['ayah membeli bensin untuk motornya', 'konsumsi']], ['Kegiatan "{a}" termasuk…'], ['Contoh kegiatan {b} adalah…']),
          P('koperasi', ['Koperasi berasaskan kekeluargaan.', 'Bapak Koperasi Indonesia adalah Mohammad Hatta.', 'Hari Koperasi diperingati setiap 12 Juli.', 'Anggota koperasi membayar simpanan pokok saat mendaftar.', 'Keuntungan koperasi disebut sisa hasil usaha (SHU).'], ['Koperasi dimiliki oleh satu orang saja.', 'Bapak Koperasi Indonesia adalah Soekarno.', 'Hari Koperasi diperingati setiap 17 Agustus.', 'Koperasi bertujuan menguntungkan satu orang.', 'Anggota koperasi tidak boleh ikut rapat anggota.'])] },
    ] },
  ],
};

// ===================================================================== PENDIDIKAN PANCASILA
const pancasila = {
  id: 'pendidikan-pancasila', nama: 'Pendidikan Pancasila', ikon: '🦅', warna: '#dc2626', ket: 'Sejarah perumusan Pancasila, wilayah NKRI, dan hak-kewajiban warga',
  bab: [
    { s: 1, id: 'perumusan', nama: 'Sejarah Perumusan Pancasila', ikon: '📜', pelajaran: [
      { id: 'bpupki', judul: 'BPUPKI, Panitia Sembilan, dan PPKI', ikon: '📜', ringkasan: 'Pancasila dirumuskan oleh para pendiri bangsa pada tahun 1945.',
        bisa: ['Menyebutkan tokoh yang mengusulkan dasar negara', 'Mengurutkan peristiwa perumusan Pancasila'],
        langkah: [d('Sidang BPUPKI pertama (29 Mei – 1 Juni 1945)', ['29 Mei 1945: Mohammad Yamin', '31 Mei 1945: Soepomo', '1 Juni 1945: Soekarno (diperingati sebagai Hari Lahir Pancasila)']), d('Peristiwa berikutnya', ['22 Juni 1945: Panitia Sembilan menghasilkan Piagam Jakarta', '18 Agustus 1945: PPKI mengesahkan Pancasila dan UUD 1945']), tp('Sila pertama dalam Piagam Jakarta diubah menjadi "Ketuhanan Yang Maha Esa" demi persatuan bangsa.')],
        soal: [['Hari Lahir Pancasila diperingati setiap tanggal…', '1 Juni', '17 Agustus', '18 Agustus', '22 Juni']],
        resep: [T([['Mohammad Yamin menyampaikan usulan dasar negara', '29 Mei 1945'], ['Soepomo menyampaikan usulan dasar negara', '31 Mei 1945'], ['Soekarno menyampaikan usulan dasar negara', '1 Juni 1945'], ['Panitia Sembilan menghasilkan Piagam Jakarta', '22 Juni 1945'], ['PPKI mengesahkan Pancasila sebagai dasar negara', '18 Agustus 1945']], ['Peristiwa "{a}" terjadi pada…'], ['Peristiwa pada {b} adalah…']),
          T([['BPUPKI', 'Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia'], ['PPKI', 'Panitia Persiapan Kemerdekaan Indonesia'], ['Panitia Sembilan', 'panitia kecil yang merumuskan Piagam Jakarta']], ['{a} adalah…'], ['{b} disebut…']),
          P('perumusan Pancasila', ['Ketua BPUPKI adalah dr. Radjiman Wedyodiningrat.', 'Ketua PPKI adalah Soekarno.', 'Istilah "Pancasila" diusulkan oleh Soekarno.', 'Pancasila disahkan sehari setelah proklamasi.', 'Piagam Jakarta dihasilkan oleh Panitia Sembilan.'], ['Pancasila disahkan pada 1 Juni 1945.', 'Piagam Jakarta dihasilkan oleh PPKI pada 18 Agustus 1945.', 'BPUPKI dibentuk setelah Indonesia merdeka.', 'Istilah "Pancasila" diusulkan oleh Soepomo.', 'Panitia Sembilan beranggotakan lima orang.'])] },
    ] },
    { s: 1, id: 'nkri', nama: 'Wilayah NKRI', ikon: '🗺️', pelajaran: [
      { id: 'wilayah-nkri', judul: 'Indonesia Negara Kepulauan', ikon: '🏝️', ringkasan: 'Indonesia adalah negara kepulauan terbesar dengan batas darat dan laut dengan negara tetangga.',
        bisa: ['Menyebutkan negara yang berbatasan darat dengan Indonesia', 'Menjelaskan sikap menjaga keutuhan NKRI'],
        langkah: [d('Batas darat Indonesia', ['Malaysia: di Pulau Kalimantan', 'Papua Nugini: di Pulau Papua', 'Timor Leste: di Pulau Timor']), d('Fakta wilayah', ['Indonesia terletak di antara dua benua: Asia dan Australia', 'Di antara dua samudra: Hindia dan Pasifik', 'Dilalui garis khatulistiwa sehingga beriklim tropis'])],
        soal: [['Indonesia berbatasan darat dengan Papua Nugini di Pulau…', 'Papua', 'Kalimantan', 'Timor', 'Sumatra']],
        resep: [T([['Malaysia', 'Pulau Kalimantan'], ['Papua Nugini', 'Pulau Papua'], ['Timor Leste', 'Pulau Timor']], ['Indonesia berbatasan darat dengan {a} di…'], ['Di {b}, Indonesia berbatasan darat dengan…']),
          P('wilayah Indonesia', ['Indonesia terletak di antara Benua Asia dan Benua Australia.', 'Indonesia terletak di antara Samudra Hindia dan Samudra Pasifik.', 'Indonesia dilalui garis khatulistiwa.', 'Indonesia beriklim tropis.', 'Indonesia adalah negara kepulauan.', 'Indonesia memiliki dua musim: kemarau dan hujan.'], ['Indonesia terletak di antara Benua Eropa dan Benua Afrika.', 'Indonesia memiliki empat musim.', 'Indonesia tidak dilalui garis khatulistiwa.', 'Indonesia hanya terdiri atas satu pulau.', 'Indonesia terletak di antara Samudra Atlantik dan Samudra Arktik.', 'Indonesia tidak berbatasan darat dengan negara mana pun.'])] },
    ] },
    { s: 2, id: 'warga', nama: 'Hak dan Kewajiban Warga Negara', ikon: '⚖️', pelajaran: [
      { id: 'hak-warga', judul: 'Hak dan Kewajiban sebagai Warga Negara', ikon: '⚖️', ringkasan: 'Setiap warga negara memiliki hak dan kewajiban yang diatur dalam UUD 1945.',
        bisa: ['Membedakan hak dan kewajiban warga negara', 'Menjalankan kewajiban sebagai pelajar'],
        langkah: [d('Hak warga negara', ['Mendapat pendidikan', 'Memeluk agama sesuai keyakinan', 'Mendapat perlindungan hukum', 'Mendapat pekerjaan yang layak']), d('Kewajiban warga negara', ['Menaati hukum', 'Membela negara', 'Membayar pajak', 'Menghormati hak orang lain'])],
        soal: [['Membayar pajak termasuk… warga negara', 'kewajiban', 'hak', 'larangan', 'hadiah']],
        resep: [T([['mendapat pendidikan', 'hak warga negara'], ['memeluk agama sesuai keyakinan', 'hak warga negara'], ['mendapat perlindungan hukum', 'hak warga negara'], ['mendapat pekerjaan yang layak', 'hak warga negara'], ['menyampaikan pendapat', 'hak warga negara'], ['menaati hukum', 'kewajiban warga negara'], ['membayar pajak', 'kewajiban warga negara'], ['ikut serta membela negara', 'kewajiban warga negara'], ['menghormati hak orang lain', 'kewajiban warga negara']], ['"{a}" adalah…'], ['Contoh {b} adalah…']),
          ...SIKAP('warga negara yang baik', ['Menaati rambu lalu lintas.', 'Menjaga fasilitas umum.', 'Menghormati perbedaan pendapat.', 'Ikut kerja bakti di lingkungan.', 'Memakai produk dalam negeri.'], ['Mencoret-coret fasilitas umum.', 'Menerobos lampu merah.', 'Memaksakan pendapat dengan kekerasan.', 'Membuang sampah sembarangan.', 'Menyebarkan berita bohong (hoaks).'])] },
    ] },
  ],
};

// ===================================================================== SENI RUPA
const seniRupa = {
  id: 'seni-rupa', nama: 'Seni Rupa', ikon: '🎨', warna: '#a855f7', ket: 'Gambar perspektif, poster, dan anyaman',
  bab: [
    { s: 1, id: 'gambar', nama: 'Perspektif dan Poster', ikon: '🖼️', pelajaran: [
      { id: 'perspektif', judul: 'Gambar Perspektif', ikon: '🛤️', ringkasan: 'Perspektif membuat gambar tampak jauh dan dekat seperti aslinya.',
        bisa: ['Menjelaskan titik hilang dan garis cakrawala', 'Menggambar perspektif satu titik hilang'],
        langkah: [d('Istilah perspektif', ['Garis cakrawala (horizon): garis batas pandangan mata, sejajar tinggi mata', 'Titik hilang: titik pertemuan garis-garis yang menjauh', 'Benda yang dekat digambar lebih besar, benda yang jauh lebih kecil']), tp('Contoh: rel kereta tampak bertemu di satu titik di kejauhan.')],
        soal: [['Titik pertemuan garis-garis yang menjauh dalam gambar perspektif disebut…', 'titik hilang', 'titik awal', 'garis tepi', 'bidang gambar']],
        resep: [T([['garis cakrawala', 'garis batas pandangan mata yang sejajar tinggi mata'], ['titik hilang', 'titik pertemuan garis-garis yang menjauh'], ['perspektif satu titik hilang', 'semua garis menjauh bertemu di satu titik'], ['perspektif dua titik hilang', 'garis menjauh bertemu di dua titik di kiri dan kanan']], ['Dalam gambar perspektif, {a} adalah…'], ['Dalam gambar perspektif, {b} disebut…']),
          P('gambar perspektif', ['Benda yang dekat digambar lebih besar.', 'Benda yang jauh digambar lebih kecil.', 'Rel kereta tampak bertemu di kejauhan.', 'Titik hilang terletak pada garis cakrawala.', 'Gambar perspektif membuat kesan ruang dan jarak.'], ['Benda yang jauh digambar lebih besar.', 'Benda yang dekat digambar paling kecil.', 'Titik hilang selalu terletak di bawah kertas.', 'Gambar perspektif membuat gambar tampak datar.', 'Rel kereta tampak makin lebar di kejauhan.'])] },
      { id: 'poster', judul: 'Membuat Poster', ikon: '📋', ringkasan: 'Poster adalah gambar dan tulisan singkat berisi ajakan atau informasi.',
        bisa: ['Menyebutkan ciri poster yang baik', 'Membuat poster ajakan'],
        langkah: [d('Ciri poster', ['Tulisan singkat dan mudah dibaca dari jauh', 'Gambar menarik dan sesuai pesan', 'Warna mencolok', 'Pesan jelas dan mudah dipahami']), d('Langkah membuat poster', ['Menentukan tema dan pesan', 'Membuat sketsa tata letak', 'Menulis slogan', 'Menggambar dan mewarnai'])],
        soal: [['Tulisan pada poster sebaiknya…', 'singkat dan mudah dibaca', 'panjang dan kecil', 'tanpa makna', 'ditulis sangat tipis']],
        resep: [P('poster', ['Poster memuat gambar dan tulisan singkat.', 'Tulisan poster harus mudah dibaca dari jauh.', 'Poster memakai warna yang menarik perhatian.', 'Slogan poster singkat dan jelas.', 'Poster dapat berisi ajakan menjaga lingkungan.', 'Tata letak poster dirancang dengan sketsa lebih dulu.'], ['Poster harus berisi tulisan sepanjang satu halaman.', 'Huruf poster harus sangat kecil.', 'Poster tidak boleh memakai gambar.', 'Pesan poster dibuat membingungkan.', 'Warna poster harus pudar agar tidak terlihat.', 'Poster tidak memerlukan tema.']),
          T([['menentukan tema dan pesan', 'langkah pertama'], ['membuat sketsa tata letak', 'langkah kedua'], ['menulis slogan', 'langkah ketiga'], ['menggambar dan mewarnai', 'langkah keempat']], ['Dalam membuat poster, {a} adalah…'], ['Dalam membuat poster, {b} adalah…'])] },
    ] },
    { s: 2, id: 'kriya', nama: 'Kerajinan Anyaman', ikon: '🧺', pelajaran: [
      { id: 'anyaman', judul: 'Menganyam', ikon: '🧺', ringkasan: 'Menganyam adalah menyilangkan bahan lungsin dan pakan secara bergantian.',
        bisa: ['Menyebutkan bahan dan pola anyaman', 'Membuat anyaman kertas'],
        langkah: [d('Bahan anyaman', ['Bahan alam: bambu, rotan, pandan, daun kelapa (janur), mendong', 'Bahan buatan: kertas, plastik, pita']), d('Istilah', ['Lungsin: bahan anyaman yang dipasang tegak (diam)', 'Pakan: bahan yang disisipkan menyilang', 'Pola anyaman: tunggal, ganda, dan kepang']), tp('Contoh hasil anyaman: tikar, bakul, topi, ketupat.')],
        soal: [['Bahan anyaman yang disisipkan secara menyilang disebut…', 'pakan', 'lungsin', 'pola', 'bingkai']],
        resep: [T([['bambu', 'bahan alam'], ['rotan', 'bahan alam'], ['daun pandan', 'bahan alam'], ['janur (daun kelapa muda)', 'bahan alam'], ['mendong', 'bahan alam'], ['kertas warna', 'bahan buatan'], ['tali plastik', 'bahan buatan'], ['pita', 'bahan buatan']], ['Bahan anyaman {a} termasuk…'], ['Contoh {b} untuk anyaman adalah…']),
          T([['lungsin', 'bahan anyaman yang dipasang tegak'], ['pakan', 'bahan anyaman yang disisipkan menyilang'], ['anyaman tunggal', 'menyilang satu-satu secara bergantian'], ['anyaman ganda', 'menyilang dua-dua secara bergantian']], ['Dalam menganyam, {a} adalah…'], ['Dalam menganyam, {b} disebut…']),
          T([['tikar', 'pandan atau mendong'], ['ketupat', 'janur'], ['bakul nasi', 'bambu'], ['kursi anyam', 'rotan']], ['{a} biasanya dianyam dari…'], ['Benda yang biasa dianyam dari {b} adalah…'])] },
    ] },
  ],
};

// ===================================================================== PJOK
const pjok = {
  id: 'pjok', nama: 'PJOK', ikon: '⚽', warna: '#16a34a', ket: 'Bola basket, bulu tangkis, renang, dan bahaya rokok',
  bab: [
    { s: 1, id: 'permainan', nama: 'Permainan Bola', ikon: '🏀', pelajaran: [
      { id: 'basket', judul: 'Teknik Dasar Bola Basket', ikon: '🏀', ringkasan: 'Menggiring (dribble), mengoper (passing), dan menembak (shooting).',
        bisa: ['Menyebutkan teknik dasar bola basket', 'Melakukan operan dada dan operan pantul'],
        langkah: [d('Teknik dasar', ['Dribble: memantul-mantulkan bola sambil bergerak', 'Chest pass: operan setinggi dada', 'Bounce pass: operan dengan memantulkan bola ke lantai', 'Overhead pass: operan dari atas kepala', 'Lay-up: menembak sambil melangkah dua langkah lalu melompat']), d('Aturan dasar', ['Satu regu 5 pemain di lapangan', 'Bola dimainkan dengan tangan', 'Membawa bola lebih dari dua langkah tanpa dribble disebut traveling (pelanggaran)'])],
        soal: [['Operan bola basket setinggi dada disebut…', 'chest pass', 'bounce pass', 'overhead pass', 'lay-up']],
        resep: [T([['chest pass', 'operan setinggi dada'], ['bounce pass', 'operan dengan memantulkan bola ke lantai'], ['overhead pass', 'operan dari atas kepala'], ['dribble', 'memantul-mantulkan bola sambil bergerak'], ['lay-up', 'menembak sambil melangkah lalu melompat'], ['traveling', 'pelanggaran membawa bola lebih dari dua langkah tanpa dribble']], ['Dalam bola basket, {a} adalah…'], ['Dalam bola basket, {b} disebut…']),
          P('bola basket', ['Bola basket dimainkan dengan tangan.', 'Satu regu basket di lapangan terdiri atas 5 pemain.', 'Tujuan permainan basket adalah memasukkan bola ke ring lawan.', 'Saat dribble, pandangan sebaiknya tidak terus ke bola.', 'Traveling adalah pelanggaran.'], ['Bola basket dimainkan dengan kaki.', 'Satu regu basket di lapangan terdiri atas 11 pemain.', 'Membawa bola sambil berlari tanpa dribble diperbolehkan.', 'Bola basket dimasukkan ke gawang.', 'Chest pass dilakukan dari bawah lutut.'])] },
      { id: 'bulu-tangkis', judul: 'Bulu Tangkis', ikon: '🏸', ringkasan: 'Pegangan raket, servis, lob, dan smes.',
        bisa: ['Menyebutkan teknik dasar bulu tangkis'],
        langkah: [d('Teknik dasar', ['Pegangan raket: pegangan kampak (forehand) dan backhand', 'Servis pendek dan servis panjang', 'Lob: pukulan tinggi ke belakang lapangan lawan', 'Dropshot: pukulan pelan agar kok jatuh dekat net', 'Smes: pukulan keras menukik']), tp('Bola bulu tangkis disebut kok (shuttlecock).')],
        soal: [['Pukulan keras menukik dalam bulu tangkis disebut…', 'smes', 'lob', 'dropshot', 'servis']],
        resep: [T([['lob', 'pukulan tinggi ke belakang lapangan lawan'], ['dropshot', 'pukulan pelan agar kok jatuh dekat net'], ['smes', 'pukulan keras menukik'], ['servis', 'pukulan pertama untuk memulai permainan'], ['netting', 'pukulan halus di dekat net']], ['Dalam bulu tangkis, {a} adalah…'], ['Dalam bulu tangkis, {b} disebut…']),
          P('bulu tangkis', ['Bola bulu tangkis disebut kok.', 'Bulu tangkis dimainkan dengan raket.', 'Bulu tangkis dapat dimainkan tunggal atau ganda.', 'Kok harus melewati net.', 'Lob diarahkan ke belakang lapangan lawan.'], ['Bulu tangkis dimainkan dengan bet tenis meja.', 'Kok boleh ditangkap dengan tangan.', 'Bulu tangkis hanya bisa dimainkan berenam.', 'Smes adalah pukulan pelan di dekat net.', 'Bola bulu tangkis disebut bola pingpong.'])] },
    ] },
    { s: 2, id: 'air-sehat', nama: 'Renang dan Hidup Sehat', ikon: '🏊', pelajaran: [
      { id: 'renang', judul: 'Renang Gaya Bebas dan Gaya Dada', ikon: '🏊', ringkasan: 'Gerakan kaki, lengan, dan pengambilan napas dalam renang.',
        bisa: ['Menyebutkan gaya renang', 'Menjaga keselamatan saat berenang'],
        langkah: [d('Gaya renang', ['Gaya bebas (crawl): posisi telungkup, kaki naik turun bergantian', 'Gaya dada: gerakan kaki seperti katak', 'Gaya punggung: posisi telentang', 'Gaya kupu-kupu: kedua lengan diayun bersamaan']), d('Keselamatan', ['Lakukan pemanasan', 'Berenang di tempat yang diawasi', 'Jangan berenang setelah makan kenyang', 'Jangan berlari di tepi kolam'])],
        soal: [['Gaya renang dengan gerakan kaki seperti katak adalah…', 'gaya dada', 'gaya bebas', 'gaya punggung', 'gaya kupu-kupu']],
        resep: [T([['gaya bebas', 'telungkup dengan kaki naik turun bergantian'], ['gaya dada', 'gerakan kaki seperti katak'], ['gaya punggung', 'posisi tubuh telentang'], ['gaya kupu-kupu', 'kedua lengan diayun bersamaan dan kaki seperti lumba-lumba']], ['Ciri renang {a} adalah…'], ['Gaya renang dengan ciri "{b}" disebut…']),
          ...SIKAP('keselamatan berenang', ['Melakukan pemanasan sebelum berenang.', 'Berenang di tempat yang diawasi petugas.', 'Berjalan pelan di tepi kolam.', 'Berenang di kolam sesuai kedalaman kemampuan.', 'Keluar dari air jika kaki kram.'], ['Berlari di tepi kolam.', 'Mendorong teman ke kolam.', 'Berenang di sungai deras sendirian.', 'Langsung berenang setelah makan sangat kenyang.', 'Melompat ke kolam dangkal dengan kepala lebih dulu.'])] },
      { id: 'bahaya-rokok', judul: 'Bahaya Rokok dan Minuman Keras', ikon: '🚭', ringkasan: 'Rokok mengandung zat berbahaya seperti nikotin, tar, dan karbon monoksida.',
        bisa: ['Menyebutkan zat berbahaya dalam rokok', 'Menolak ajakan merokok'],
        langkah: [d('Zat berbahaya dalam rokok', ['Nikotin: membuat kecanduan', 'Tar: menempel di paru-paru dan dapat memicu kanker', 'Karbon monoksida: mengurangi kemampuan darah mengangkut oksigen']), d('Cara menolak', ['Katakan "tidak" dengan tegas', 'Jauhi teman yang mengajak', 'Ceritakan kepada orang tua atau guru']), tp('Perokok pasif (orang yang menghirup asap rokok orang lain) juga terkena bahayanya.')],
        soal: [['Zat dalam rokok yang membuat kecanduan adalah…', 'nikotin', 'tar', 'oksigen', 'vitamin']],
        resep: [T([['nikotin', 'membuat kecanduan'], ['tar', 'menempel di paru-paru dan dapat memicu kanker'], ['karbon monoksida', 'mengurangi kemampuan darah mengangkut oksigen']], ['Zat {a} dalam rokok…'], ['Zat dalam rokok yang {b} adalah…']),
          ...SIKAP('menolak rokok', ['Menolak dengan tegas saat ditawari rokok.', 'Menjauhi asap rokok.', 'Bercerita kepada orang tua jika dipaksa merokok.', 'Memilih kegiatan positif seperti olahraga.', 'Mengingatkan dengan sopan agar tidak merokok di dekat anak-anak.'], ['Mencoba rokok karena penasaran.', 'Merokok agar dianggap keren.', 'Menyimpan rokok milik teman.', 'Membeli rokok dengan uang jajan.', 'Mengikuti ajakan teman merokok diam-diam.'])] },
    ] },
  ],
};

// ===================================================================== BAHASA INGGRIS
const TEMPAT_EN = [['hospital', 'rumah sakit'], ['school', 'sekolah'], ['market', 'pasar'], ['library', 'perpustakaan'], ['mosque', 'masjid'], ['church', 'gereja'], ['bank', 'bank'], ['post office', 'kantor pos'], ['police station', 'kantor polisi'], ['park', 'taman'], ['restaurant', 'restoran'], ['zoo', 'kebun binatang']];
const KEGIATAN_EN = [['wake up', 'bangun tidur'], ['take a bath', 'mandi'], ['brush my teeth', 'menggosok gigi'], ['have breakfast', 'sarapan'], ['go to school', 'pergi ke sekolah'], ['study', 'belajar'], ['play', 'bermain'], ['have dinner', 'makan malam'], ['go to bed', 'pergi tidur']];
const DEPAN_EN = [['in', 'di dalam'], ['on', 'di atas (menempel)'], ['under', 'di bawah'], ['next to', 'di samping'], ['behind', 'di belakang'], ['in front of', 'di depan']];
const kosakata = (daftar) => [TA(daftar, ['Arti "{a}" adalah…', '"{a}" dalam bahasa Indonesia adalah…'], ['Bahasa Inggris dari "{b}" adalah…'])];
const bahasaInggris = {
  id: 'bahasa-inggris', nama: 'Bahasa Inggris', ikon: '🇬🇧', warna: '#0ea5e9', ket: 'Jam, kegiatan sehari-hari, tempat di kota, dan kata depan',
  bab: [
    { s: 1, id: 'time', nama: 'What Time Is It?', ikon: '⏰', pelajaran: [
      { id: 'jam-inggris', judul: 'Telling the Time', ikon: '⏰', ringkasan: 'Menyebutkan jam dalam bahasa Inggris.',
        bisa: ['Menanyakan dan menyebutkan jam dalam bahasa Inggris'],
        langkah: [en('What time is it?', 'Jam berapa sekarang?'), en("It is seven o'clock.", 'Pukul 07.00.'), en('It is half past seven.', 'Pukul 07.30.'), en('It is quarter past seven.', 'Pukul 07.15.'), en('It is quarter to eight.', 'Pukul 07.45.'), tp('"Past" = lewat, "to" = kurang. "Quarter" = seperempat jam (15 menit). "Half" = setengah jam (30 menit).')],
        soal: [['"Half past seven" adalah pukul…', '07.30', '06.30', '07.15', '08.30']],
        resep: [TA([["one o'clock", '01.00'], ["two o'clock", '02.00'], ["six o'clock", '06.00'], ["ten o'clock", '10.00'], ['half past seven', '07.30'], ['half past nine', '09.30'], ['half past three', '03.30'], ['quarter past seven', '07.15'], ['quarter past eleven', '11.15'], ['quarter to eight', '07.45'], ['quarter to five', '04.45'], ['quarter to twelve', '11.45']], ['"{a}" artinya pukul…'], ['Pukul {b} dalam bahasa Inggris adalah…'])] },
      { id: 'kegiatan-inggris', judul: 'My Daily Activities', ikon: '🪥', ringkasan: 'Kegiatan sehari-hari dalam bahasa Inggris.',
        bisa: ['Menceritakan kegiatan sehari-hari dalam bahasa Inggris'],
        langkah: [...KEGIATAN_EN.map(([a, b]) => en(`I ${a}.`, `Saya ${b}.`)), en("I wake up at five o'clock.", 'Saya bangun pukul lima.')],
        soal: [['"I have breakfast" artinya…', 'Saya sarapan', 'Saya mandi', 'Saya belajar', 'Saya tidur']],
        resep: kosakata(KEGIATAN_EN) },
    ] },
    { s: 2, id: 'town', nama: 'Places and Positions', ikon: '🏙️', pelajaran: [
      { id: 'tempat-inggris', judul: 'Places in Town', ikon: '🏙️', ringkasan: 'Nama-nama tempat umum dalam bahasa Inggris.',
        bisa: ['Menyebutkan tempat umum dalam bahasa Inggris'],
        langkah: [...TEMPAT_EN.map(([a, b]) => en(a, b)), en('Where is the library?', 'Di mana perpustakaannya?')],
        soal: [['"Library" artinya…', 'perpustakaan', 'pasar', 'rumah sakit', 'taman']],
        resep: [...kosakata(TEMPAT_EN), TA([['borrow books', 'library'], ['buy vegetables', 'market'], ['see a doctor', 'hospital'], ['see animals', 'zoo'], ['send a letter', 'post office'], ['save money', 'bank']], ['We go to the … to {a}.'], ['We go to the {b} to…'])] },
      { id: 'kata-depan-inggris', judul: 'Where Is It? (Prepositions)', ikon: '📦', ringkasan: 'Kata depan tempat: in, on, under, next to, behind, in front of.',
        bisa: ['Menyebutkan letak benda dengan kata depan bahasa Inggris'],
        langkah: [...DEPAN_EN.map(([a, b]) => en(a, b)), en('The cat is under the table.', 'Kucing itu di bawah meja.'), en('The book is on the desk.', 'Buku itu di atas meja.')],
        soal: [['"The cat is under the table." Kucing berada…', 'di bawah meja', 'di atas meja', 'di samping meja', 'di dalam meja']],
        resep: [...kosakata(DEPAN_EN), TA([['The cat is under the table.', 'Kucing itu di bawah meja.'], ['The book is on the desk.', 'Buku itu di atas meja.'], ['The ball is in the box.', 'Bola itu di dalam kotak.'], ['The bag is behind the door.', 'Tas itu di belakang pintu.'], ['The bike is next to the tree.', 'Sepeda itu di samping pohon.'], ['The car is in front of the house.', 'Mobil itu di depan rumah.']], ['Arti "{a}" adalah…'], ['Bahasa Inggris dari "{b}" adalah…'])] },
    ] },
  ],
};


// ===================================================================== BAHAN TAMBAHAN (≥ 200 variasi per pelajaran)
const TAMBAH = {
  'wawancara': [P('wawancara', ['Wawancara adalah kegiatan tanya jawab untuk mendapatkan informasi.', 'Narasumber adalah orang yang memberi informasi.', 'Daftar pertanyaan disiapkan sebelum wawancara.', 'Hasil wawancara dapat ditulis menjadi laporan.', 'Pertanyaan wawancara dapat memakai kata tanya apa, siapa, kapan, di mana, mengapa, dan bagaimana.'], ['Narasumber adalah orang yang bertanya.', 'Wawancara dilakukan tanpa pertanyaan.', 'Pewawancara boleh mengubah jawaban narasumber sesuka hati.', 'Daftar pertanyaan dibuat setelah wawancara selesai.', 'Wawancara tidak memerlukan salam pembuka.'])],
  'kecepatan': [P('kecepatan', ['Satuan kecepatan dapat ditulis km/jam.', 'Jarak sama dengan kecepatan dikali waktu.', 'Kecepatan sama dengan jarak dibagi waktu.', 'Waktu sama dengan jarak dibagi kecepatan.', 'Makin besar kecepatan, makin singkat waktu untuk jarak yang sama.'], ['Jarak sama dengan kecepatan ditambah waktu.', 'Kecepatan sama dengan jarak dikali waktu.', 'Satuan kecepatan adalah kilogram.', 'Makin besar kecepatan, makin lama waktu untuk jarak yang sama.', 'Waktu sama dengan kecepatan dikali jarak.'])],
  'skala': [P('skala', ['Skala 1 : 100.000 berarti 1 cm di peta mewakili 1 km sebenarnya.', '1 km sama dengan 100.000 cm.', 'Peta dibuat dengan skala agar ukurannya mengecil.', 'Jarak sebenarnya = jarak pada peta × penyebut skala.', 'Skala 1 : 500.000 berarti 1 cm di peta mewakili 5 km.'], ['1 km sama dengan 1.000 cm.', 'Skala 1 : 100.000 berarti 1 cm di peta mewakili 100 km.', 'Jarak sebenarnya = jarak pada peta : penyebut skala.', 'Peta selalu digambar sama besar dengan aslinya.', 'Skala 1 : 500.000 berarti 1 cm di peta mewakili 50 km.'])],
  'pernapasan-pencernaan': [P('pernapasan dan pencernaan', ['Pertukaran oksigen dan karbon dioksida terjadi di alveolus.', 'Saat bernapas, kita menghirup oksigen.', 'Saat bernapas, kita mengeluarkan karbon dioksida.', 'Lambung mengandung asam lambung.', 'Makanan dikunyah oleh gigi di dalam mulut.', 'Rambut hidung menyaring kotoran dari udara.'], ['Pertukaran gas terjadi di lambung.', 'Saat bernapas, kita mengeluarkan oksigen dan menghirup karbon dioksida.', 'Usus halus menghasilkan asam lambung.', 'Makanan langsung masuk dari mulut ke usus besar.', 'Paru-paru adalah alat pencernaan.', 'Kerongkongan berfungsi menyerap sari makanan.'])],
  'siklus-air': [P('siklus air', ['Panas matahari menyebabkan air menguap.', 'Awan terbentuk dari uap air yang mengembun.', 'Hujan adalah bagian dari siklus air.', 'Air hujan sebagian meresap ke dalam tanah.', 'Tumbuhan juga menguapkan air melalui daunnya.', 'Siklus air terjadi terus-menerus.'], ['Awan terbentuk dari asap kendaraan saja.', 'Air hujan tidak pernah meresap ke tanah.', 'Siklus air hanya terjadi sekali setahun.', 'Penguapan terjadi karena air membeku.', 'Tumbuhan tidak berhubungan dengan siklus air.', 'Kondensasi adalah turunnya hujan ke tanah.'])],
  'kemerdekaan': [T([['Budi Utomo', 'Hari Kebangkitan Nasional (20 Mei)'], ['Sumpah Pemuda', 'Hari Sumpah Pemuda (28 Oktober)'], ['Proklamasi Kemerdekaan', 'Hari Kemerdekaan (17 Agustus)'], ['Pertempuran 10 November 1945 di Surabaya', 'Hari Pahlawan (10 November)']], ['Peristiwa {a} diperingati sebagai…'], ['{b} memperingati peristiwa…'])],
  'bpupki': [P('dasar negara', ['Pancasila adalah dasar negara Indonesia.', 'Pancasila tercantum dalam Pembukaan UUD 1945 alinea keempat.', 'Soekarno menyampaikan pidato dasar negara pada 1 Juni 1945.', 'PPKI dibentuk setelah BPUPKI menyelesaikan tugasnya.', 'Pancasila terdiri atas lima sila.'], ['Pancasila terdiri atas tujuh sila.', 'Pancasila tercantum dalam Pembukaan UUD 1945 alinea pertama.', 'Pancasila disahkan oleh BPUPKI pada 1 Juni 1945.', 'Hari Lahir Pancasila diperingati setiap 17 Agustus.', 'Soepomo menyampaikan usulan pada 1 Juni 1945.'])],
  'perspektif': [T([['rel kereta api yang lurus', 'tampak menyempit dan bertemu di kejauhan'], ['tiang listrik berderet', 'tampak makin pendek di kejauhan'], ['pohon yang dekat', 'digambar lebih besar'], ['gunung yang jauh', 'digambar lebih kecil dan samar']], ['Dalam gambar perspektif, {a}…'])],
  'anyaman': [P('anyaman', ['Menganyam adalah menyilangkan bahan secara bergantian.', 'Tikar dapat dibuat dari daun pandan.', 'Ketupat dianyam dari janur.', 'Rotan adalah bahan anyaman dari alam.', 'Kertas warna dapat dipakai untuk latihan menganyam.', 'Lungsin dipasang tegak, pakan disisipkan menyilang.'], ['Menganyam adalah melelehkan bahan dengan api.', 'Ketupat dianyam dari kawat besi.', 'Pakan dipasang tegak dan tidak bergerak.', 'Anyaman hanya bisa dibuat dari logam.', 'Rotan adalah bahan buatan pabrik plastik.', 'Lungsin disisipkan menyilang di antara pakan.'])],
  'bulu-tangkis': [T([['pegangan forehand', 'seperti berjabat tangan dengan gagang raket'], ['servis pendek', 'kok jatuh dekat garis servis depan lawan'], ['servis panjang', 'kok melambung jauh ke belakang lapangan lawan']], ['Dalam bulu tangkis, {a}…'])],
  'renang': [P('renang', ['Gaya bebas dilakukan dengan posisi telungkup.', 'Gaya punggung dilakukan dengan posisi telentang.', 'Pemanasan dilakukan sebelum berenang.', 'Mengambil napas dilakukan saat wajah di atas air.', 'Berenang melatih hampir semua otot tubuh.'], ['Gaya punggung dilakukan dengan posisi telungkup.', 'Mengambil napas dilakukan saat wajah di dalam air.', 'Pemanasan tidak perlu sebelum berenang.', 'Berlari di tepi kolam itu aman.', 'Gaya dada memakai gerakan kaki seperti lumba-lumba.'])],
  'bahaya-rokok': [P('bahaya rokok', ['Rokok mengandung nikotin yang membuat kecanduan.', 'Asap rokok membahayakan orang di sekitarnya.', 'Perokok pasif ikut terkena bahaya asap rokok.', 'Merokok dapat merusak paru-paru.', 'Tar dalam rokok dapat memicu kanker.'], ['Rokok menyehatkan paru-paru.', 'Asap rokok tidak berbahaya bagi orang di sekitar.', 'Nikotin adalah vitamin untuk tubuh.', 'Merokok membuat jantung lebih kuat.', 'Anak-anak boleh merokok asal sedikit.'])],
};
TAMBAH['kemerdekaan'].push(P('Sumpah Pemuda', ['Sumpah Pemuda diikrarkan pada 28 Oktober 1928.', 'Sumpah Pemuda berisi ikrar satu tanah air, satu bangsa, dan menjunjung bahasa persatuan.', 'Lagu Indonesia Raya pertama kali diperdengarkan pada Kongres Pemuda II.', 'Budi Utomo didirikan oleh para pelajar STOVIA.', 'Hari Pahlawan diperingati setiap 10 November.'], ['Sumpah Pemuda diikrarkan pada 17 Agustus 1945.', 'Sumpah Pemuda berisi ikrar lima bahasa persatuan.', 'Budi Utomo didirikan pada tahun 1945.', 'Hari Pahlawan diperingati setiap 20 Mei.', 'Lagu Indonesia Raya diciptakan oleh Ismail Marzuki.']));
TAMBAH['perspektif'].push(P('arah pandang', ['Gambar perspektif meniru cara mata melihat benda.', 'Garis cakrawala sejajar dengan tinggi mata pengamat.', 'Garis-garis yang sejajar pada benda tampak menyatu di titik hilang.', 'Perspektif sering dipakai untuk menggambar jalan dan bangunan.', 'Benda di kejauhan tampak lebih samar.'], ['Garis cakrawala selalu berada di atas kertas paling atas.', 'Garis sejajar pada benda harus digambar makin melebar ke kejauhan.', 'Gambar perspektif tidak dapat dipakai untuk menggambar bangunan.', 'Benda di kejauhan tampak lebih jelas dan besar.', 'Titik hilang selalu berada di luar garis cakrawala.']));
TAMBAH['bulu-tangkis'].push(P('aturan bulu tangkis', ['Servis dilakukan secara diagonal ke petak servis lawan.', 'Satu pertandingan bulu tangkis memakai sistem poin 21.', 'Permainan ganda dimainkan dua lawan dua.', 'Kok yang jatuh di dalam garis lapangan lawan menghasilkan poin.', 'Pukulan lob dipakai untuk mendorong lawan ke belakang.'], ['Servis dilakukan lurus ke depan sambil melompat.', 'Satu pertandingan bulu tangkis memakai sistem poin 100.', 'Permainan ganda dimainkan lima lawan lima.', 'Kok boleh dipukul dua kali berturut-turut oleh pemain yang sama.', 'Kok boleh dilempar dengan tangan ke lapangan lawan.']));
for (const m of [bahasaIndonesia, matematika, ipas, pancasila, seniRupa, pjok, bahasaInggris])
  for (const b of m.bab) for (const pl of b.pelajaran) if (TAMBAH[pl.id]) pl.resep = [...(pl.resep ?? []), ...TAMBAH[pl.id]];

export default {
  dir: '03-sd/05-kelas-5',
  info: { nama: 'Kelas 5', ikon: '5️⃣', keterangan: 'Fase C · Pecahan, kecepatan, volume, organ tubuh, sejarah Indonesia' },
  bank: bankDasar,
  permainan: permainanSD,
  mapel: [bahasaIndonesia, matematika, ipas, pancasila, seniRupa, pjok, bahasaInggris],
};
