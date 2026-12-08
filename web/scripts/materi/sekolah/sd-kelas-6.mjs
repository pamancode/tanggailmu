// SD KELAS 6 (Fase C Kurikulum Merdeka, akhir) — Semester 1 & 2.
// Mapel: Bahasa Indonesia, Matematika, IPAS, Pendidikan Pancasila, Seni Rupa, PJOK, Bahasa Inggris.
import { bankDasar, permainanSD, t, c, d, tp, en, P, T, TA, SIKAP } from './_alat.mjs';

// ===================================================================== BAHASA INDONESIA
const bahasaIndonesia = {
  id: 'bahasa-indonesia', nama: 'Bahasa Indonesia', ikon: '📖', warna: '#ef4444', ket: 'Teks laporan, pidato, kalimat langsung, biografi, dan surat resmi',
  bab: [
    { s: 1, id: 'laporan', nama: 'Teks Laporan Hasil Pengamatan', ikon: '🔍', pelajaran: [
      { id: 'teks-laporan', judul: 'Struktur Teks Laporan', ikon: '🔍', ringkasan: 'Teks laporan menyajikan hasil pengamatan secara objektif.',
        bisa: ['Menyebutkan struktur teks laporan', 'Menulis laporan pengamatan sederhana'],
        langkah: [d('Struktur teks laporan', ['Pernyataan umum (definisi): penjelasan umum tentang objek', 'Deskripsi bagian: rincian ciri, bagian, atau manfaat', 'Penutup (simpulan): ringkasan atau kesimpulan']), c('Contoh', 'Kelapa adalah tumbuhan palem yang banyak tumbuh di daerah pantai tropis. (pernyataan umum)\nAkarnya serabut, batangnya tinggi tidak bercabang, dan daunnya menyirip. Hampir semua bagiannya bermanfaat: buahnya untuk santan, daunnya untuk ketupat, batangnya untuk kayu bangunan. (deskripsi bagian)\nKarena itu, kelapa disebut pohon kehidupan. (penutup)'), tp('Teks laporan bersifat objektif: berdasarkan fakta, bukan pendapat pribadi.')],
        soal: [['Bagian teks laporan yang berisi penjelasan umum objek disebut…', 'pernyataan umum', 'deskripsi bagian', 'penutup', 'amanat']],
        resep: [T([['Kelapa adalah tumbuhan palem yang banyak tumbuh di daerah pantai tropis.', 'pernyataan umum'], ['Akarnya serabut, batangnya tinggi tidak bercabang, dan daunnya menyirip.', 'deskripsi bagian'], ['Buahnya untuk santan, daunnya untuk ketupat, batangnya untuk kayu bangunan.', 'deskripsi bagian'], ['Karena itu, kelapa disebut pohon kehidupan.', 'penutup']], ['Dalam teks laporan tentang kelapa, kalimat "{a}" termasuk bagian…']),
          P('teks laporan', ['Teks laporan disusun berdasarkan fakta.', 'Teks laporan bersifat objektif.', 'Teks laporan diawali pernyataan umum.', 'Deskripsi bagian berisi rincian objek yang diamati.', 'Teks laporan dapat berisi hasil pengamatan hewan atau tumbuhan.'], ['Teks laporan berisi khayalan penulis.', 'Teks laporan harus memuat pendapat pribadi penulis.', 'Teks laporan selalu diawali salam penutup.', 'Teks laporan tidak boleh memuat fakta.', 'Deskripsi bagian berisi pantun.']),
          T([['pernyataan umum', 'penjelasan umum tentang objek yang diamati'], ['deskripsi bagian', 'rincian ciri, bagian, atau manfaat objek'], ['penutup', 'kesimpulan dari isi laporan']], ['Dalam teks laporan, {a} berisi…'], ['Bagian teks laporan yang berisi {b} disebut…'])] },
    ] },
    { s: 1, id: 'pidato', nama: 'Pidato', ikon: '🎙️', pelajaran: [
      { id: 'pidato', judul: 'Menyusun dan Menyampaikan Pidato', ikon: '🎙️', ringkasan: 'Pidato adalah penyampaian gagasan di depan orang banyak.',
        bisa: ['Menyebutkan struktur pidato', 'Menyampaikan pidato dengan lafal dan intonasi yang tepat'],
        langkah: [d('Struktur pidato', ['Salam pembuka', 'Pendahuluan: ucapan syukur dan penghormatan kepada hadirin', 'Isi: pokok gagasan yang ingin disampaikan', 'Penutup: simpulan, ajakan, permohonan maaf, dan salam penutup']), d('Saat berpidato', ['Lafal jelas', 'Intonasi sesuai', 'Pandangan ke hadirin', 'Sikap tenang dan percaya diri'])],
        soal: [['Ucapan terima kasih kepada hadirin terdapat pada bagian…', 'pendahuluan', 'isi', 'judul', 'lampiran']],
        resep: [T([['Assalamualaikum, selamat pagi, dan salam sejahtera bagi kita semua.', 'salam pembuka'], ['Puji syukur kita panjatkan kepada Tuhan Yang Maha Esa.', 'pendahuluan'], ['Yang saya hormati Bapak Kepala Sekolah dan Bapak/Ibu Guru.', 'pendahuluan'], ['Sampah plastik sulit terurai dan dapat mencemari sungai.', 'isi'], ['Oleh karena itu, mari kita kurangi pemakaian kantong plastik.', 'penutup'], ['Mohon maaf apabila ada kata-kata yang kurang berkenan.', 'penutup']], ['Dalam pidato, kalimat "{a}" termasuk bagian…']),
          ...SIKAP('berpidato', ['Berbicara dengan lafal yang jelas.', 'Memandang ke arah hadirin.', 'Berdiri tegak dan tenang.', 'Memakai bahasa yang sopan.', 'Berlatih sebelum tampil.'], ['Berbicara terlalu pelan sampai tidak terdengar.', 'Terus menunduk membaca teks tanpa melihat hadirin.', 'Bercanda yang menyinggung hadirin.', 'Berbicara sambil mengunyah permen.', 'Tampil tanpa persiapan sama sekali.'])] },
    ] },
    { s: 1, id: 'kalimat-langsung', nama: 'Kalimat Langsung dan Tidak Langsung', ikon: '💬', pelajaran: [
      { id: 'langsung-tidak', judul: 'Kalimat Langsung dan Tidak Langsung', ikon: '💬', ringkasan: 'Kalimat langsung menirukan ucapan apa adanya dengan tanda petik.',
        bisa: ['Membedakan kalimat langsung dan tidak langsung', 'Mengubah kalimat langsung menjadi tidak langsung'],
        langkah: [c('Kalimat langsung', 'Ibu berkata, "Aku akan pergi ke pasar."'), c('Kalimat tidak langsung', 'Ibu berkata bahwa ia akan pergi ke pasar.'), d('Perbedaan', ['Langsung: memakai tanda petik, kata ganti orang pertama (aku/saya)', 'Tidak langsung: tanpa tanda petik, memakai kata penghubung bahwa/agar/supaya, kata ganti berubah (ia/dia)'])],
        soal: [['Kalimat yang memakai tanda petik untuk menirukan ucapan disebut kalimat…', 'langsung', 'tidak langsung', 'tanya', 'majemuk']],
        resep: [T([['Ibu berkata, "Aku akan pergi ke pasar."', 'kalimat langsung'], ['Guru berpesan, "Kerjakan tugas di rumah."', 'kalimat langsung'], ['"Ayo kita bermain bola," ajak Doni.', 'kalimat langsung'], ['Ayah bertanya, "Siapa yang memakai sepedaku?"', 'kalimat langsung'], ['Ibu berkata bahwa ia akan pergi ke pasar.', 'kalimat tidak langsung'], ['Guru berpesan agar kami mengerjakan tugas di rumah.', 'kalimat tidak langsung'], ['Doni mengajak kami bermain bola.', 'kalimat tidak langsung'], ['Ayah bertanya siapa yang memakai sepedanya.', 'kalimat tidak langsung']], ['"{a}" adalah…'], ['Contoh {b} adalah…']),
          T([['Ibu berkata, "Aku akan pergi ke pasar."', 'Ibu berkata bahwa ia akan pergi ke pasar.'], ['Guru berpesan, "Kerjakan tugas di rumah."', 'Guru berpesan agar kami mengerjakan tugas di rumah.'], ['Rina berkata, "Saya sudah makan."', 'Rina berkata bahwa ia sudah makan.'], ['Kakak berkata, "Aku lulus ujian."', 'Kakak berkata bahwa ia lulus ujian.'], ['Pak RT berkata, "Besok ada kerja bakti."', 'Pak RT berkata bahwa besok ada kerja bakti.']], ['Kalimat tidak langsung dari \'{a}\' adalah…'])] },
    ] },
    { s: 2, id: 'biografi', nama: 'Teks Biografi', ikon: '👤', pelajaran: [
      { id: 'biografi-tokoh', judul: 'Biografi Tokoh Pahlawan', ikon: '🦸', ringkasan: 'Biografi adalah riwayat hidup seseorang yang ditulis orang lain.',
        bisa: ['Menyebutkan struktur biografi', 'Menemukan informasi penting dari biografi tokoh'],
        langkah: [d('Struktur biografi', ['Orientasi: pengenalan tokoh (nama, kelahiran)', 'Peristiwa penting: perjalanan hidup dan karya', 'Reorientasi: penutup atau penilaian penulis']), c('Contoh singkat', 'Raden Ajeng Kartini lahir di Jepara pada 21 April 1879. Ia memperjuangkan pendidikan bagi perempuan. Surat-suratnya dibukukan dengan judul "Habis Gelap Terbitlah Terang". Hari lahirnya diperingati sebagai Hari Kartini.'), tp('Biografi ditulis orang lain; autobiografi ditulis oleh tokoh itu sendiri.')],
        soal: [['Riwayat hidup yang ditulis oleh tokoh itu sendiri disebut…', 'autobiografi', 'biografi', 'dongeng', 'iklan']],
        resep: [T([['R.A. Kartini', 'memperjuangkan pendidikan bagi perempuan'], ['Ki Hajar Dewantara', 'mendirikan Taman Siswa dan disebut Bapak Pendidikan Nasional'], ['Cut Nyak Dhien', 'memimpin perlawanan rakyat Aceh melawan Belanda'], ['Pangeran Diponegoro', 'memimpin Perang Jawa (1825–1830)'], ['Bung Tomo', 'membakar semangat arek-arek Surabaya pada pertempuran 10 November 1945'], ['Dewi Sartika', 'mendirikan sekolah perempuan di Bandung']], ['Tokoh {a} dikenal karena…'], ['Tokoh yang dikenal karena {b} adalah…']),
          T([['Hari Kartini', '21 April'], ['Hari Pendidikan Nasional', '2 Mei'], ['Hari Pahlawan', '10 November'], ['Hari Sumpah Pemuda', '28 Oktober'], ['Hari Kebangkitan Nasional', '20 Mei'], ['Hari Ibu', '22 Desember']], ['{a} diperingati setiap tanggal…'], ['Hari besar yang diperingati setiap tanggal {b} adalah…']),
          T([['orientasi', 'pengenalan tokoh'], ['peristiwa penting', 'perjalanan hidup dan karya tokoh'], ['reorientasi', 'penutup atau penilaian penulis tentang tokoh']], ['Dalam biografi, {a} berisi…'], ['Bagian biografi yang berisi {b} disebut…'])] },
    ] },
    { s: 2, id: 'surat-resmi', nama: 'Surat Resmi', ikon: '📨', pelajaran: [
      { id: 'surat-resmi', judul: 'Bagian-Bagian Surat Resmi', ikon: '📨', ringkasan: 'Surat resmi dipakai untuk keperluan lembaga atau organisasi dengan bahasa baku.',
        bisa: ['Menyebutkan bagian surat resmi', 'Membedakan surat resmi dan surat pribadi'],
        langkah: [d('Bagian surat resmi', ['Kop surat: nama dan alamat lembaga', 'Tempat dan tanggal surat', 'Nomor, lampiran, dan perihal (hal)', 'Alamat tujuan', 'Salam pembuka: "Dengan hormat,"', 'Isi surat', 'Salam penutup: "Hormat kami,"', 'Tanda tangan dan nama terang']), tp('Surat resmi memakai bahasa baku; surat pribadi boleh memakai bahasa akrab.')],
        soal: [['Bagian surat resmi yang memuat nama dan alamat lembaga disebut…', 'kop surat', 'perihal', 'lampiran', 'isi surat']],
        resep: [T([['kop surat', 'nama dan alamat lembaga pengirim'], ['perihal', 'pokok atau maksud surat'], ['lampiran', 'keterangan berkas yang disertakan'], ['nomor surat', 'kode urutan surat yang dikeluarkan lembaga'], ['salam pembuka', 'kata pembuka seperti "Dengan hormat,"'], ['nama terang', 'nama lengkap penanda tangan surat']], ['Dalam surat resmi, {a} berisi…'], ['Bagian surat resmi yang berisi {b} disebut…']),
          T([['Dengan hormat,', 'surat resmi'], ['Hormat kami,', 'surat resmi'], ['Perihal: Undangan Rapat Orang Tua', 'surat resmi'], ['Nomor: 012/SD-M/IX/2026', 'surat resmi'], ['Halo, Sahabatku Rina!', 'surat pribadi'], ['Salam rindu dari Bandung,', 'surat pribadi'], ['Kangen banget sama kamu!', 'surat pribadi']], ['Ungkapan "{a}" biasanya dipakai dalam…'], ['Contoh ungkapan dalam {b} adalah…']),
          P('surat resmi', ['Surat resmi memakai bahasa baku.', 'Surat resmi biasanya memiliki kop surat.', 'Perihal menunjukkan maksud surat.', 'Surat resmi ditandatangani oleh pihak yang berwenang.', 'Surat undangan rapat dari sekolah termasuk surat resmi.'], ['Surat resmi boleh memakai bahasa gaul.', 'Surat resmi tidak memerlukan tanggal.', 'Perihal berisi nama penerima surat.', 'Surat untuk sahabat termasuk surat resmi.', 'Kop surat ditulis paling bawah setelah tanda tangan.'])] },
    ] },
  ],
};

// ===================================================================== MATEMATIKA
const matematika = {
  id: 'matematika', nama: 'Matematika', ikon: '🔢', warna: '#3b82f6', ket: 'Bilangan bulat, pangkat dan akar, lingkaran, bangun ruang, dan statistika',
  bab: [
    { s: 1, id: 'bilangan-bulat', nama: 'Bilangan Bulat', ikon: '➖', pelajaran: [
      { id: 'bulat-negatif', judul: 'Bilangan Bulat Positif dan Negatif', ikon: '🌡️', ringkasan: 'Bilangan bulat terdiri atas bilangan negatif, nol, dan bilangan positif.',
        bisa: ['Membandingkan bilangan bulat', 'Menghitung penjumlahan, pengurangan, dan perkalian bilangan bulat'],
        langkah: [c('Garis bilangan', '… −3  −2  −1  0  1  2  3 …\nMakin ke kanan makin besar: −1 > −5'), d('Aturan tanda', ['a − (−b) = a + b', 'positif × negatif = negatif', 'negatif × negatif = positif']), c('Contoh suhu', 'Suhu −3 °C naik 5 °C menjadi 2 °C.')],
        soal: [['(−4) + 7 = …', '3', '−3', '11', '−11']],
        resep: [{ jenis: 'bilangan-bulat', maks: 15 },
          T([['−3 atau −8', '−3'], ['−1 atau −10', '−1'], ['0 atau −2', '0'], ['−5 atau 2', '2'], ['−12 atau −7', '−7'], ['4 atau −20', '4']], ['Bilangan yang lebih besar: {a}?']),
          T([['Suhu −3 °C naik 5 °C.', '2 °C'], ['Suhu 4 °C turun 6 °C.', '−2 °C'], ['Suhu −2 °C turun 3 °C.', '−5 °C'], ['Suhu −10 °C naik 10 °C.', '0 °C'], ['Suhu 1 °C turun 8 °C.', '−7 °C'], ['Suhu −6 °C naik 9 °C.', '3 °C']], ['{a} Suhu sekarang…'])] },
      { id: 'pangkat-akar', judul: 'Pangkat dan Akar', ikon: '√', ringkasan: 'Pangkat dua, pangkat tiga, akar kuadrat, dan akar pangkat tiga.',
        bisa: ['Menghitung pangkat dua dan tiga', 'Menghitung akar kuadrat dan akar pangkat tiga'],
        langkah: [c('Pangkat', '5² = 5 × 5 = 25\n3³ = 3 × 3 × 3 = 27'), c('Akar', '√49 = 7 karena 7² = 49\n∛64 = 4 karena 4³ = 64')],
        soal: [['∛27 = …', '3', '9', '6', '27']],
        resep: [{ jenis: 'akar-kuadrat', maks: 20 },
          T([['1³', '1'], ['2³', '8'], ['3³', '27'], ['4³', '64'], ['5³', '125'], ['6³', '216'], ['7³', '343'], ['8³', '512'], ['9³', '729'], ['10³', '1.000']], ['{a} = …']),
          T([['∛8', '2'], ['∛27', '3'], ['∛64', '4'], ['∛125', '5'], ['∛216', '6'], ['∛343', '7'], ['∛512', '8'], ['∛729', '9'], ['∛1.000', '10']], ['{a} = …']),
          { jenis: 'faktor-kelipatan', maks: 60, mode: ['kpk', 'fpb', 'prima'] }] },
    ] },
    { s: 1, id: 'lingkaran', nama: 'Lingkaran', ikon: '⭕', pelajaran: [
      { id: 'lingkaran', judul: 'Keliling dan Luas Lingkaran', ikon: '⭕', ringkasan: 'Keliling = 2πr; luas = πr², dengan π = 22/7 atau 3,14.',
        bisa: ['Menyebutkan unsur lingkaran', 'Menghitung keliling dan luas lingkaran'],
        langkah: [d('Unsur lingkaran', ['Titik pusat: titik tengah lingkaran', 'Jari-jari (r): jarak titik pusat ke tepi', 'Diameter (d): garis tengah, d = 2r', 'Busur: garis lengkung bagian keliling', 'Tali busur: garis lurus penghubung dua titik pada lingkaran', 'Juring: daerah antara dua jari-jari dan busur', 'Tembereng: daerah antara tali busur dan busur']), d('Rumus', ['Keliling = 2 × π × r = π × d', 'Luas = π × r × r']), tp('Pakai π = 22/7 jika jari-jari kelipatan 7; pakai 3,14 jika tidak.')],
        soal: [['Diameter lingkaran yang jari-jarinya 14 cm adalah…', '28 cm', '7 cm', '14 cm', '44 cm']],
        resep: [{ jenis: 'terapan', mode: ['lingkaran'] },
          T([['titik pusat', 'titik tengah lingkaran'], ['jari-jari', 'jarak titik pusat ke tepi lingkaran'], ['diameter', 'garis tengah yang melalui titik pusat'], ['busur', 'garis lengkung bagian dari keliling lingkaran'], ['tali busur', 'garis lurus penghubung dua titik pada lingkaran'], ['juring', 'daerah yang dibatasi dua jari-jari dan busur'], ['tembereng', 'daerah yang dibatasi tali busur dan busur']], ['Dalam lingkaran, {a} adalah…'], ['Unsur lingkaran berupa {b} disebut…'])] },
    ] },
    { s: 2, id: 'bangun-ruang', nama: 'Volume dan Luas Permukaan', ikon: '🥫', pelajaran: [
      { id: 'volume-lanjut', judul: 'Volume Prisma dan Tabung', ikon: '🥫', ringkasan: 'Volume prisma dan tabung = luas alas × tinggi.',
        bisa: ['Menghitung volume prisma segitiga dan tabung'],
        langkah: [d('Rumus volume', ['Prisma: luas alas × tinggi prisma', 'Prisma segitiga: (½ × alas × tinggi segitiga) × tinggi prisma', 'Tabung: π × r × r × t']), c('Contoh', 'Tabung r = 7 cm, t = 10 cm\nV = 22/7 × 7 × 7 × 10 = 1.540 cm³')],
        soal: [['Volume prisma = luas alas × …', 'tinggi prisma', 'keliling alas', 'jari-jari', 'diameter']],
        resep: [{ jenis: 'terapan', mode: ['tabung', 'prisma', 'volume'] },
          T([['volume kubus', 's × s × s'], ['volume balok', 'p × l × t'], ['volume prisma', 'luas alas × tinggi'], ['volume tabung', 'π × r × r × t'], ['luas lingkaran', 'π × r × r'], ['keliling lingkaran', '2 × π × r']], ['Rumus {a} adalah…'], ['Rumus {b} dipakai untuk menghitung…'])] },
      { id: 'luas-permukaan', judul: 'Luas Permukaan Kubus dan Balok', ikon: '🎁', ringkasan: 'Luas permukaan adalah jumlah luas semua sisi bangun ruang.',
        bisa: ['Menghitung luas permukaan kubus dan balok'],
        langkah: [d('Rumus', ['Kubus: 6 × s × s', 'Balok: 2 × (p×l + p×t + l×t)']), c('Contoh', 'Kubus rusuk 5 cm → 6 × 25 = 150 cm²'), tp('Luas permukaan dipakai misalnya untuk menghitung kertas kado yang dibutuhkan.')],
        soal: [['Luas permukaan kubus dengan rusuk 2 cm adalah…', '24 cm²', '8 cm²', '16 cm²', '12 cm²']],
        resep: [{ jenis: 'terapan', mode: ['luas-permukaan'] }] },
    ] },
    { s: 2, id: 'statistika', nama: 'Statistika', ikon: '📊', pelajaran: [
      { id: 'mean-median-modus', judul: 'Rata-Rata, Median, Modus, dan Jangkauan', ikon: '📊', ringkasan: 'Ukuran pemusatan data dan jangkauan.',
        bisa: ['Menghitung rata-rata, median, modus, dan jangkauan'],
        langkah: [d('Pengertian', ['Rata-rata (mean): jumlah data : banyak data', 'Median: nilai tengah setelah data diurutkan', 'Modus: data yang paling sering muncul', 'Jangkauan: data terbesar − data terkecil']), c('Contoh', 'Data: 4, 7, 5, 7, 2\nUrut: 2, 4, 5, 7, 7\nRata-rata = 25 : 5 = 5\nMedian = 5, modus = 7, jangkauan = 7 − 2 = 5')],
        soal: [['Median dari 3, 9, 5 adalah…', '5', '9', '3', '17']],
        resep: [{ jenis: 'statistik' },
          T([['rata-rata (mean)', 'jumlah semua data dibagi banyak data'], ['median', 'nilai tengah setelah data diurutkan'], ['modus', 'data yang paling sering muncul'], ['jangkauan', 'data terbesar dikurangi data terkecil']], ['Dalam statistika, {a} adalah…'], ['Dalam statistika, {b} disebut…'])] },
    ] },
  ],
};

// ===================================================================== IPAS
const PLANET = ['Merkurius', 'Venus', 'Bumi', 'Mars', 'Jupiter', 'Saturnus', 'Uranus', 'Neptunus'];
const ASEAN = [['Indonesia', 'Jakarta'], ['Malaysia', 'Kuala Lumpur'], ['Thailand', 'Bangkok'], ['Filipina', 'Manila'], ['Brunei Darussalam', 'Bandar Seri Begawan'], ['Vietnam', 'Hanoi'], ['Laos', 'Vientiane'], ['Kamboja', 'Phnom Penh'], ['Myanmar', 'Naypyidaw'], ['Timor Leste', 'Dili']];
const ipas = {
  id: 'ipas', nama: 'IPAS', ikon: '🔬', warna: '#22c55e', ket: 'Listrik, tata surya, pubertas, benua, ASEAN, dan globalisasi',
  bab: [
    { s: 1, id: 'listrik', nama: 'Energi Listrik', ikon: '💡', pelajaran: [
      { id: 'rangkaian-listrik', judul: 'Konduktor, Isolator, dan Rangkaian Listrik', ikon: '🔌', ringkasan: 'Listrik mengalir pada rangkaian tertutup; ada rangkaian seri dan paralel.',
        bisa: ['Membedakan konduktor dan isolator', 'Membedakan rangkaian seri dan paralel', 'Memakai listrik dengan aman dan hemat'],
        langkah: [d('Bahan', ['Konduktor (menghantarkan listrik): tembaga, besi, aluminium, air', 'Isolator (tidak menghantarkan listrik): plastik, karet, kayu kering, kaca']), d('Rangkaian', ['Rangkaian seri: lampu disusun berderet dalam satu jalur; jika satu lampu putus, semua padam', 'Rangkaian paralel: lampu disusun bercabang; jika satu lampu putus, lampu lain tetap menyala']), tp('Jangan menyentuh sakelar atau colokan dengan tangan basah.')],
        soal: [['Lampu di rumah biasanya dirangkai secara paralel agar…', 'jika satu padam, yang lain tetap menyala', 'semua lampu padam bersamaan', 'listrik tidak mengalir', 'lampu lebih redup']],
        resep: [T([['tembaga', 'konduktor'], ['besi', 'konduktor'], ['aluminium', 'konduktor'], ['air', 'konduktor'], ['plastik', 'isolator'], ['karet', 'isolator'], ['kayu kering', 'isolator'], ['kaca', 'isolator']], ['{a} termasuk…'], ['Contoh bahan {b} adalah…']),
          T([['rangkaian seri', 'jika satu lampu putus, semua lampu padam'], ['rangkaian paralel', 'jika satu lampu putus, lampu lain tetap menyala']], ['Pada {a},…'], ['Rangkaian yang {b} disebut…']),
          T([['baterai', 'energi kimia'], ['aki', 'energi kimia'], ['panel surya', 'energi cahaya matahari'], ['PLTA', 'energi air'], ['PLTB (kincir angin)', 'energi angin'], ['dinamo sepeda', 'energi gerak']], ['Sumber listrik {a} mengubah… menjadi listrik'], ['Sumber listrik dari {b} adalah…']),
          ...SIKAP('memakai listrik', ['Mematikan lampu saat tidak dipakai.', 'Mencabut colokan dengan memegang kepala stekernya.', 'Tidak menyentuh sakelar dengan tangan basah.', 'Tidak menumpuk banyak colokan di satu stopkontak.', 'Melapor kepada orang dewasa jika ada kabel terkelupas.'], ['Mencabut colokan dengan menarik kabelnya.', 'Bermain layang-layang di dekat kabel listrik.', 'Menyentuh stopkontak dengan tangan basah.', 'Memasukkan benda logam ke lubang stopkontak.', 'Membiarkan AC dan lampu menyala saat pergi.'])] },
    ] },
    { s: 1, id: 'tata-surya', nama: 'Tata Surya', ikon: '🪐', pelajaran: [
      { id: 'planet', judul: 'Matahari, Planet, dan Gerak Bumi', ikon: '🪐', ringkasan: 'Delapan planet mengelilingi Matahari; rotasi Bumi menyebabkan siang dan malam.',
        bisa: ['Mengurutkan planet dari Matahari', 'Menjelaskan akibat rotasi dan revolusi Bumi'],
        langkah: [c('Urutan planet dari Matahari', PLANET.map((p, i) => `${i + 1}. ${p}`).join('\n')), d('Fakta planet', ['Planet terbesar: Jupiter', 'Planet terdekat dengan Matahari: Merkurius', 'Planet terpanas: Venus', 'Planet dengan cincin paling terkenal: Saturnus', 'Mars dijuluki planet merah']), d('Gerak Bumi', ['Rotasi: Bumi berputar pada porosnya ±24 jam → siang dan malam', 'Revolusi: Bumi mengelilingi Matahari ±365¼ hari → pergantian tahun dan musim', 'Bulan adalah satelit alami Bumi'])],
        soal: [['Planet terbesar dalam tata surya adalah…', 'Jupiter', 'Saturnus', 'Bumi', 'Neptunus']],
        resep: [T(PLANET.map((p, i) => [p, `urutan ke-${i + 1} dari Matahari`]), ['Planet {a} berada pada…'], ['Planet pada {b} adalah…']),
          T([['planet terbesar', 'Jupiter'], ['planet terdekat dengan Matahari', 'Merkurius'], ['planet terpanas', 'Venus'], ['planet yang dijuluki planet merah', 'Mars'], ['planet dengan cincin paling terkenal', 'Saturnus'], ['planet terjauh dari Matahari', 'Neptunus'], ['satu-satunya planet yang diketahui dihuni makhluk hidup', 'Bumi']], ['{a} adalah…']),
          T([['rotasi Bumi', 'terjadinya siang dan malam'], ['revolusi Bumi', 'pergantian tahun dan musim'], ['gerhana matahari', 'Bulan berada di antara Matahari dan Bumi'], ['gerhana bulan', 'Bumi berada di antara Matahari dan Bulan']], ['{a} menyebabkan atau terjadi karena…'], ['Peristiwa yang berkaitan dengan "{b}" adalah…'])] },
    ] },
    { s: 1, id: 'tumbuh', nama: 'Tumbuh dan Berkembang', ikon: '🧒', pelajaran: [
      { id: 'pubertas', judul: 'Masa Pubertas', ikon: '🧒', ringkasan: 'Pubertas adalah masa peralihan dari anak-anak menuju dewasa.',
        bisa: ['Menyebutkan ciri umum masa pubertas', 'Menjaga kebersihan diri saat pubertas'],
        langkah: [t('Pubertas biasanya terjadi pada usia sekitar 10–15 tahun. Tubuh mulai berubah karena pengaruh hormon. Waktu mulainya bisa berbeda-beda pada setiap anak, dan itu normal.', 'Pubertas'), d('Ciri umum', ['Tubuh bertambah tinggi dengan cepat', 'Kulit lebih berminyak dan mungkin berjerawat', 'Keringat bertambah', 'Suara anak laki-laki menjadi lebih berat', 'Perasaan lebih mudah berubah']), d('Menjaga diri', ['Mandi teratur dua kali sehari', 'Mengganti pakaian dalam setiap hari', 'Makan bergizi dan tidur cukup', 'Bercerita kepada orang tua atau guru jika bingung'])],
        soal: [['Masa peralihan dari anak-anak menuju dewasa disebut…', 'pubertas', 'balita', 'lansia', 'metamorfosis']],
        resep: [P('masa pubertas', ['Pubertas adalah masa peralihan dari anak-anak menuju dewasa.', 'Waktu pubertas setiap anak bisa berbeda.', 'Saat pubertas, tubuh bertambah tinggi dengan cepat.', 'Kulit dapat lebih berminyak saat pubertas.', 'Menjaga kebersihan diri penting saat pubertas.', 'Perubahan saat pubertas dipengaruhi hormon.'], ['Pubertas hanya dialami orang lanjut usia.', 'Semua anak pasti mulai pubertas pada hari yang sama.', 'Saat pubertas, tubuh berhenti tumbuh.', 'Saat pubertas, tidak perlu mandi.', 'Pubertas adalah penyakit menular.', 'Merasa bingung saat pubertas tidak boleh diceritakan kepada siapa pun.']),
          ...SIKAP('menjaga diri saat pubertas', ['Mandi teratur dua kali sehari.', 'Mengganti pakaian dalam setiap hari.', 'Makan makanan bergizi.', 'Tidur cukup.', 'Bercerita kepada orang tua jika ada yang membingungkan.'], ['Jarang mandi.', 'Memakai pakaian dalam yang sama berhari-hari.', 'Mengejek perubahan tubuh teman.', 'Begadang setiap malam.', 'Mencari jawaban dari sumber yang tidak jelas tanpa bertanya orang tua.'])] },
    ] },
    { s: 2, id: 'dunia', nama: 'Indonesia dan Dunia', ikon: '🌏', pelajaran: [
      { id: 'benua-samudra', judul: 'Benua dan Samudra', ikon: '🌏', ringkasan: 'Permukaan Bumi terdiri atas benua (daratan luas) dan samudra (lautan luas).',
        bisa: ['Menyebutkan benua dan samudra di dunia', 'Menentukan letak Indonesia'],
        langkah: [d('Benua', ['Asia (terluas)', 'Afrika', 'Amerika Utara', 'Amerika Selatan', 'Antartika', 'Eropa', 'Australia']), d('Samudra', ['Samudra Pasifik (terluas)', 'Samudra Atlantik', 'Samudra Hindia', 'Samudra Arktik', 'Samudra Selatan']), tp('Indonesia terletak di antara Benua Asia dan Australia, serta di antara Samudra Hindia dan Samudra Pasifik.')],
        soal: [['Benua terluas di dunia adalah…', 'Asia', 'Afrika', 'Eropa', 'Australia']],
        resep: [T([['Jepang', 'Asia'], ['India', 'Asia'], ['Mesir', 'Afrika'], ['Nigeria', 'Afrika'], ['Brasil', 'Amerika Selatan'], ['Argentina', 'Amerika Selatan'], ['Kanada', 'Amerika Utara'], ['Meksiko', 'Amerika Utara'], ['Prancis', 'Eropa'], ['Jerman', 'Eropa'], ['Selandia Baru', 'Australia dan Oseania']], ['Negara {a} terletak di benua…'], ['Contoh negara di benua {b} adalah…']),
          P('benua dan samudra', ['Asia adalah benua terluas.', 'Samudra Pasifik adalah samudra terluas.', 'Antartika adalah benua yang tertutup es.', 'Indonesia terletak di Benua Asia bagian tenggara.', 'Samudra Hindia berbatasan dengan bagian selatan dan barat Indonesia.'], ['Eropa adalah benua terluas.', 'Samudra Atlantik berbatasan langsung dengan Pulau Jawa.', 'Antartika adalah benua terpanas.', 'Indonesia terletak di Benua Afrika.', 'Samudra Hindia adalah samudra terluas.'])] },
      { id: 'asean', judul: 'ASEAN', ikon: '🤝', ringkasan: 'ASEAN adalah perhimpunan bangsa-bangsa Asia Tenggara yang berdiri pada 8 Agustus 1967.',
        bisa: ['Menyebutkan negara ASEAN dan ibu kotanya', 'Menjelaskan sejarah berdirinya ASEAN'],
        langkah: [d('Sejarah ASEAN', ['Berdiri 8 Agustus 1967 di Bangkok melalui Deklarasi Bangkok', 'Lima negara pendiri: Indonesia, Malaysia, Singapura, Thailand, Filipina', 'Wakil Indonesia: Adam Malik', 'Sekretariat ASEAN berada di Jakarta', 'Timor Leste menjadi anggota ke-11 pada Oktober 2025']), d('Negara dan ibu kota', ASEAN.slice(0, 5).map(([a, b]) => `${a} — ${b}`))],
        soal: [['ASEAN didirikan pada tanggal…', '8 Agustus 1967', '17 Agustus 1945', '1 Juni 1945', '28 Oktober 1928']],
        resep: [T(ASEAN, ['Ibu kota negara {a} adalah…'], ['{b} adalah ibu kota negara…']),
          T([['Indonesia', 'Adam Malik'], ['Malaysia', 'Tun Abdul Razak'], ['Singapura', 'S. Rajaratnam'], ['Thailand', 'Thanat Khoman'], ['Filipina', 'Narciso Ramos']], ['Tokoh pendiri ASEAN dari {a} adalah…'], ['{b} adalah tokoh pendiri ASEAN dari…']),
          P('ASEAN', ['ASEAN berdiri pada 8 Agustus 1967.', 'ASEAN didirikan di Bangkok.', 'Sekretariat ASEAN berada di Jakarta.', 'Indonesia termasuk negara pendiri ASEAN.', 'ASEAN bekerja sama di bidang ekonomi, sosial, dan budaya.'], ['ASEAN berdiri pada 17 Agustus 1945.', 'Sekretariat ASEAN berada di Tokyo.', 'Indonesia bukan anggota ASEAN.', 'ASEAN didirikan oleh negara-negara Eropa.', 'Jepang adalah negara pendiri ASEAN.'])] },
      { id: 'globalisasi', judul: 'Globalisasi, Ekspor, dan Impor', ikon: '🚢', ringkasan: 'Globalisasi membuat hubungan antarnegara makin mudah; perdagangan antarnegara meliputi ekspor dan impor.',
        bisa: ['Membedakan ekspor dan impor', 'Menyebutkan dampak positif dan negatif globalisasi'],
        langkah: [d('Perdagangan internasional', ['Ekspor: menjual barang ke luar negeri', 'Impor: membeli barang dari luar negeri', 'Contoh ekspor Indonesia: kelapa sawit, batu bara, karet, kopi', 'Contoh impor Indonesia: gandum, kedelai, mesin']), d('Dampak globalisasi', ['Positif: komunikasi mudah, ilmu pengetahuan cepat menyebar', 'Negatif: budaya asing yang tidak sesuai dapat masuk, gaya hidup konsumtif'])],
        soal: [['Menjual barang ke luar negeri disebut…', 'ekspor', 'impor', 'produksi', 'distribusi']],
        resep: [T([['ekspor', 'menjual barang ke luar negeri'], ['impor', 'membeli barang dari luar negeri'], ['eksportir', 'orang atau perusahaan yang melakukan ekspor'], ['importir', 'orang atau perusahaan yang melakukan impor']], ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
          ...SIKAP('menghadapi globalisasi', ['Memakai internet untuk belajar.', 'Tetap bangga memakai produk dalam negeri.', 'Menyaring budaya asing yang tidak sesuai.', 'Mempelajari bahasa asing tanpa melupakan bahasa Indonesia.', 'Melestarikan kesenian daerah.'], ['Meniru semua budaya asing tanpa memilah.', 'Malu memakai bahasa daerah.', 'Membeli barang impor hanya untuk gengsi.', 'Bermain gim daring sampai lupa belajar.', 'Menganggap budaya sendiri kuno dan memalukan.'])] },
    ] },
  ],
};

// ===================================================================== PENDIDIKAN PANCASILA
const LEMBAGA = [['MPR', 'mengubah dan menetapkan UUD'], ['DPR', 'membentuk undang-undang bersama presiden'], ['DPD', 'mewakili kepentingan daerah'], ['Presiden', 'menjalankan pemerintahan sebagai kepala negara dan kepala pemerintahan'], ['Mahkamah Agung (MA)', 'mengadili pada tingkat kasasi'], ['Mahkamah Konstitusi (MK)', 'menguji undang-undang terhadap UUD'], ['Badan Pemeriksa Keuangan (BPK)', 'memeriksa pengelolaan keuangan negara'], ['Komisi Yudisial (KY)', 'mengusulkan pengangkatan hakim agung']];
const pancasila = {
  id: 'pendidikan-pancasila', nama: 'Pendidikan Pancasila', ikon: '🦅', warna: '#dc2626', ket: 'Pancasila sebagai pandangan hidup, UUD 1945, lembaga negara, dan persatuan',
  bab: [
    { s: 1, id: 'pandangan-hidup', nama: 'Pancasila Pandangan Hidup Bangsa', ikon: '⭐', pelajaran: [
      { id: 'fungsi-pancasila', judul: 'Fungsi dan Kedudukan Pancasila', ikon: '⭐', ringkasan: 'Pancasila adalah dasar negara, pandangan hidup, dan ideologi bangsa Indonesia.',
        bisa: ['Menjelaskan fungsi Pancasila', 'Menerapkan nilai Pancasila dalam kehidupan'],
        langkah: [d('Fungsi Pancasila', ['Dasar negara: landasan penyelenggaraan negara', 'Pandangan hidup bangsa: pedoman bersikap dan bertingkah laku', 'Ideologi negara: cita-cita bangsa', 'Sumber dari segala sumber hukum', 'Pemersatu bangsa'])],
        soal: [['Pancasila sebagai pedoman bersikap sehari-hari disebut fungsi Pancasila sebagai…', 'pandangan hidup bangsa', 'lagu kebangsaan', 'semboyan negara', 'bendera negara']],
        resep: [T([['dasar negara', 'landasan penyelenggaraan negara'], ['pandangan hidup bangsa', 'pedoman bersikap dan bertingkah laku sehari-hari'], ['sumber dari segala sumber hukum', 'semua peraturan tidak boleh bertentangan dengan Pancasila'], ['pemersatu bangsa', 'mempersatukan masyarakat yang beragam']], ['Pancasila sebagai {a} berarti…'], ['Fungsi Pancasila yang berarti "{b}" adalah Pancasila sebagai…']),
          T([['sila pertama', 'Ketuhanan Yang Maha Esa'], ['sila kedua', 'Kemanusiaan yang adil dan beradab'], ['sila ketiga', 'Persatuan Indonesia'], ['sila keempat', 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan'], ['sila kelima', 'Keadilan sosial bagi seluruh rakyat Indonesia']], ['Bunyi {a} Pancasila adalah…'], ['"{b}" adalah bunyi…']),
          P('kedudukan Pancasila', ['Pancasila adalah dasar negara Indonesia.', 'Pancasila adalah pandangan hidup bangsa Indonesia.', 'Peraturan perundang-undangan tidak boleh bertentangan dengan Pancasila.', 'Rumusan Pancasila terdapat pada Pembukaan UUD 1945.', 'Pancasila mempersatukan bangsa yang beragam.'], ['Pancasila hanya berlaku untuk pejabat negara.', 'Pancasila boleh diganti setiap tahun.', 'Peraturan boleh bertentangan dengan Pancasila.', 'Rumusan Pancasila terdapat pada lagu Indonesia Raya.', 'Pancasila hanya berlaku di Pulau Jawa.'])] },
    ] },
    { s: 1, id: 'uud', nama: 'UUD 1945 dan Lembaga Negara', ikon: '🏛️', pelajaran: [
      { id: 'uud-lembaga', judul: 'UUD 1945 dan Lembaga Negara', ikon: '🏛️', ringkasan: 'UUD 1945 adalah konstitusi Indonesia yang mengatur lembaga-lembaga negara.',
        bisa: ['Menjelaskan isi pokok UUD 1945', 'Menyebutkan tugas lembaga negara'],
        langkah: [d('UUD 1945', ['Disahkan PPKI pada 18 Agustus 1945', 'Pembukaan terdiri atas 4 alinea', 'Rumusan Pancasila ada di alinea keempat', 'Telah diamandemen (diubah) 4 kali pada 1999–2002']), d('Lembaga negara', LEMBAGA.map(([a, b]) => `${a}: ${b}`))],
        soal: [['Lembaga yang menguji undang-undang terhadap UUD adalah…', 'Mahkamah Konstitusi', 'Mahkamah Agung', 'BPK', 'DPD']],
        resep: [T(LEMBAGA, ['Tugas {a} adalah…'], ['Lembaga negara yang bertugas {b} adalah…']),
          P('UUD 1945', ['UUD 1945 disahkan pada 18 Agustus 1945.', 'Pembukaan UUD 1945 terdiri atas empat alinea.', 'Rumusan Pancasila terdapat pada alinea keempat Pembukaan UUD 1945.', 'UUD 1945 telah diamandemen sebanyak empat kali.', 'UUD 1945 adalah hukum dasar tertulis negara Indonesia.'], ['UUD 1945 disahkan pada 1 Juni 1945.', 'Pembukaan UUD 1945 terdiri atas sepuluh alinea.', 'Rumusan Pancasila terdapat pada alinea pertama.', 'UUD 1945 belum pernah diubah sama sekali.', 'UUD 1945 disahkan oleh BPUPKI.'])] },
    ] },
    { s: 2, id: 'persatuan', nama: 'Persatuan dan Kerja Sama', ikon: '🤝', pelajaran: [
      { id: 'persatuan', judul: 'Menjaga Persatuan dalam Keberagaman', ikon: '🤝', ringkasan: 'Persatuan dijaga dengan toleransi, kerja sama, dan menolak perpecahan.',
        bisa: ['Menjelaskan pentingnya persatuan', 'Menunjukkan sikap toleransi dan kerja sama'],
        langkah: [d('Cara menjaga persatuan', ['Menghormati perbedaan suku, agama, ras, dan budaya', 'Memakai bahasa Indonesia sebagai bahasa persatuan', 'Tidak menyebarkan berita bohong (hoaks)', 'Bekerja sama untuk kepentingan bersama']), tp('Sebelum membagikan berita di media sosial, periksa dulu kebenarannya.')],
        soal: [['Sikap yang dapat memecah persatuan adalah…', 'menyebarkan berita bohong', 'menghormati perbedaan', 'bergotong royong', 'memakai bahasa Indonesia']],
        resep: [...SIKAP('menjaga persatuan', ['Menghormati teman yang berbeda suku dan agama.', 'Memeriksa kebenaran berita sebelum membagikannya.', 'Bergotong royong membersihkan lingkungan.', 'Memakai bahasa Indonesia dalam pergaulan antarsuku.', 'Menyelesaikan masalah dengan musyawarah.'], ['Menyebarkan berita bohong.', 'Mengejek suku atau agama lain.', 'Membentuk kelompok yang mengucilkan teman berbeda.', 'Memprovokasi tawuran antarsekolah.', 'Merendahkan budaya daerah lain di media sosial.']),
          T([['toleransi', 'menghargai perbedaan'], ['hoaks', 'berita bohong'], ['provokasi', 'hasutan untuk berbuat buruk'], ['gotong royong', 'bekerja sama untuk kepentingan bersama'], ['musyawarah', 'berunding untuk mencapai mufakat']], ['Arti {a} adalah…'], ['Istilah untuk {b} adalah…'])] },
    ] },
  ],
};

// ===================================================================== SENI RUPA
const seniRupa = {
  id: 'seni-rupa', nama: 'Seni Rupa', ikon: '🎨', warna: '#a855f7', ket: 'Aliran seni lukis, pelukis Indonesia, karya dari bahan bekas, dan pameran',
  bab: [
    { s: 1, id: 'lukis', nama: 'Seni Lukis', ikon: '🖼️', pelajaran: [
      { id: 'aliran-lukis', judul: 'Aliran Seni Lukis dan Pelukis Indonesia', ikon: '🖼️', ringkasan: 'Realisme, naturalisme, ekspresionisme, kubisme, dan pelukis besar Indonesia.',
        bisa: ['Menyebutkan aliran seni lukis', 'Mengenal pelukis Indonesia dan karyanya'],
        langkah: [d('Aliran seni lukis', ['Realisme: melukis kenyataan apa adanya', 'Naturalisme: melukis alam seindah dan semirip mungkin', 'Ekspresionisme: mengungkapkan perasaan dengan sapuan bebas', 'Kubisme: objek disusun dari bentuk-bentuk geometris', 'Surealisme: lukisan seperti mimpi']), d('Pelukis Indonesia', ['Raden Saleh: "Penangkapan Pangeran Diponegoro"', 'Affandi: maestro ekspresionisme, melukis langsung dari tube cat', 'Basuki Abdullah: pelukis potret dan pemandangan bergaya naturalis', 'S. Sudjojono: dijuluki Bapak Seni Rupa Modern Indonesia'])],
        soal: [['Lukisan "Penangkapan Pangeran Diponegoro" dibuat oleh…', 'Raden Saleh', 'Affandi', 'Basuki Abdullah', 'S. Sudjojono']],
        resep: [T([['realisme', 'melukis kenyataan apa adanya'], ['naturalisme', 'melukis alam semirip mungkin dengan aslinya'], ['ekspresionisme', 'mengungkapkan perasaan dengan sapuan bebas'], ['kubisme', 'menyusun objek dari bentuk-bentuk geometris'], ['surealisme', 'melukis suasana seperti mimpi']], ['Aliran {a} adalah aliran yang…'], ['Aliran lukis yang {b} disebut…']),
          T([['Raden Saleh', 'pelukis "Penangkapan Pangeran Diponegoro"'], ['Affandi', 'maestro ekspresionisme yang melukis langsung dari tube cat'], ['Basuki Abdullah', 'pelukis potret dan pemandangan bergaya naturalis'], ['S. Sudjojono', 'Bapak Seni Rupa Modern Indonesia']], ['{a} dikenal sebagai…'], ['Tokoh yang dikenal sebagai {b} adalah…'])] },
    ] },
    { s: 2, id: 'bahan-bekas', nama: 'Karya dari Bahan Bekas dan Pameran', ikon: '♻️', pelajaran: [
      { id: 'bahan-bekas', judul: 'Berkarya dari Bahan Bekas', ikon: '♻️', ringkasan: 'Barang bekas dapat diolah menjadi karya seni yang bermanfaat (3R).',
        bisa: ['Menjelaskan prinsip 3R', 'Membuat karya dari bahan bekas'],
        langkah: [d('Prinsip 3R', ['Reduce: mengurangi pemakaian barang sekali pakai', 'Reuse: memakai ulang barang', 'Recycle: mendaur ulang menjadi barang baru']), d('Contoh karya', ['Botol plastik → pot tanaman', 'Kardus → rumah-rumahan atau rak', 'Kain perca → keset atau tas', 'Tutup botol → hiasan dinding mozaik'])],
        soal: [['Memakai ulang botol bekas sebagai tempat pensil termasuk…', 'reuse', 'reduce', 'recycle', 'reject']],
        resep: [T([['membawa tas belanja sendiri', 'reduce'], ['mengurangi pemakaian sedotan plastik', 'reduce'], ['memakai botol minum isi ulang', 'reduce'], ['memakai kaleng bekas sebagai tempat pensil', 'reuse'], ['memakai kardus bekas untuk menyimpan mainan', 'reuse'], ['memberikan baju layak pakai kepada orang lain', 'reuse'], ['mengolah kertas bekas menjadi kertas daur ulang', 'recycle'], ['melelehkan plastik bekas menjadi bijih plastik baru', 'recycle'], ['mengolah sampah organik menjadi kompos', 'recycle']], ['"{a}" termasuk prinsip…'], ['Contoh prinsip {b} adalah…']),
          T([['botol plastik', 'pot tanaman'], ['kain perca', 'keset'], ['tutup botol', 'hiasan dinding mozaik'], ['koran bekas', 'anyaman keranjang'], ['ban bekas', 'kursi taman']], ['Bahan bekas {a} dapat dibuat menjadi…'], ['Karya {b} dapat dibuat dari…'])] },
      { id: 'pameran', judul: 'Menyiapkan Pameran Karya', ikon: '🏛️', ringkasan: 'Pameran adalah kegiatan memajang karya untuk dilihat orang banyak.',
        bisa: ['Menyebutkan tahap persiapan pameran', 'Menyebutkan tugas panitia pameran'],
        langkah: [d('Tahap pameran', ['Perencanaan: menentukan tema, waktu, tempat, dan membentuk panitia', 'Persiapan: mengumpulkan dan memilih karya, membuat label, menata ruang', 'Pelaksanaan: membuka pameran dan menyambut pengunjung', 'Evaluasi: menilai keberhasilan pameran']), d('Panitia', ['Ketua: memimpin kepanitiaan', 'Sekretaris: surat-menyurat dan pencatatan', 'Bendahara: mengatur keuangan', 'Kurator: memilih karya yang dipamerkan', 'Seksi dekorasi: menata ruang pameran'])],
        soal: [['Panitia yang bertugas memilih karya yang akan dipamerkan disebut…', 'kurator', 'bendahara', 'sekretaris', 'keamanan']],
        resep: [T([['ketua panitia', 'memimpin dan mengoordinasi panitia'], ['sekretaris', 'mengurus surat-menyurat dan pencatatan'], ['bendahara', 'mengatur keuangan'], ['kurator', 'memilih karya yang dipamerkan'], ['seksi dekorasi', 'menata ruang pameran'], ['seksi publikasi', 'menyebarkan informasi pameran']], ['Dalam pameran, tugas {a} adalah…'], ['Dalam pameran, panitia yang bertugas {b} adalah…']),
          T([['menentukan tema pameran', 'tahap perencanaan'], ['membentuk panitia', 'tahap perencanaan'], ['membuat label karya', 'tahap persiapan'], ['menata karya di ruang pameran', 'tahap persiapan'], ['menyambut pengunjung', 'tahap pelaksanaan'], ['menilai keberhasilan pameran', 'tahap evaluasi']], ['Kegiatan "{a}" termasuk…'], ['Contoh kegiatan pada {b} pameran adalah…'])] },
    ] },
  ],
};

// ===================================================================== PJOK
const pjok = {
  id: 'pjok', nama: 'PJOK', ikon: '⚽', warna: '#16a34a', ket: 'Atletik lempar, pencak silat, dan pertolongan pertama',
  bab: [
    { s: 1, id: 'atletik', nama: 'Atletik Nomor Lempar', ikon: '🥏', pelajaran: [
      { id: 'lempar', judul: 'Tolak Peluru, Lempar Cakram, dan Lempar Lembing', ikon: '🥏', ringkasan: 'Tiga nomor lempar dalam atletik dan cara melakukannya dengan aman.',
        bisa: ['Membedakan nomor lempar atletik', 'Melakukan gerak dasar tolak peluru dengan aman'],
        langkah: [d('Nomor lempar', ['Tolak peluru: peluru ditolak (didorong) dari bahu', 'Lempar cakram: cakram dilempar dengan putaran badan', 'Lempar lembing: lembing dilempar setelah awalan lari', 'Lontar martil: martil diputar lalu dilontarkan']), d('Tahap tolak peluru', ['Cara memegang: peluru diletakkan di pangkal jari, menempel di leher', 'Awalan: gaya menyamping atau membelakangi (O\'Brien)', 'Menolak: dorong peluru ke depan atas', 'Gerak lanjutan: menjaga keseimbangan agar tidak keluar lingkaran']), tp('Jangan berada di daerah lemparan saat teman berlatih.')],
        soal: [['Peluru dalam tolak peluru dilepaskan dengan cara…', 'ditolak dari bahu', 'diayun dari bawah', 'ditendang', 'digelindingkan']],
        resep: [T([['tolak peluru', 'peluru ditolak atau didorong dari bahu'], ['lempar cakram', 'cakram dilempar dengan putaran badan'], ['lempar lembing', 'lembing dilempar setelah awalan lari'], ['lontar martil', 'martil diputar lalu dilontarkan']], ['Pada {a},…'], ['Nomor lempar yang dilakukan dengan "{b}" adalah…']),
          P('nomor lempar', ['Tolak peluru dilakukan di dalam lingkaran.', 'Peluru ditolak, bukan dilempar.', 'Lembing dilempar setelah awalan lari.', 'Gaya O\'Brien adalah gaya membelakangi dalam tolak peluru.', 'Penonton tidak boleh berada di daerah lemparan.'], ['Peluru ditendang dengan kaki.', 'Lembing dilempar sambil duduk.', 'Penonton boleh berdiri di daerah jatuhnya peluru.', 'Lempar cakram dilakukan di kolam renang.', 'Tolak peluru dilakukan sambil berlari mengelilingi lapangan.'])] },
    ] },
    { s: 1, id: 'bela-diri', nama: 'Pencak Silat', ikon: '🥋', pelajaran: [
      { id: 'pencak-silat', judul: 'Gerak Dasar Pencak Silat', ikon: '🥋', ringkasan: 'Pencak silat adalah bela diri asli Indonesia yang diakui UNESCO pada 2019.',
        bisa: ['Menyebutkan gerak dasar pencak silat', 'Menjelaskan nilai sportivitas dalam bela diri'],
        langkah: [d('Gerak dasar', ['Kuda-kuda: posisi kaki yang kokoh', 'Sikap pasang: sikap siap menghadapi lawan', 'Pukulan: serangan dengan tangan', 'Tendangan: serangan dengan kaki', 'Tangkisan: menahan serangan lawan', 'Elakan: menghindari serangan lawan']), t('Pencak silat diakui UNESCO sebagai Warisan Budaya Takbenda pada 12 Desember 2019. Pencak silat melatih kedisiplinan dan rasa hormat, bukan untuk berkelahi.', 'Warisan budaya')],
        soal: [['Gerak menghindari serangan lawan dalam pencak silat disebut…', 'elakan', 'pukulan', 'tendangan', 'kuda-kuda']],
        resep: [T([['kuda-kuda', 'posisi kaki yang kokoh sebagai tumpuan'], ['sikap pasang', 'sikap siap menghadapi lawan'], ['pukulan', 'serangan dengan tangan'], ['tendangan', 'serangan dengan kaki'], ['tangkisan', 'menahan serangan lawan'], ['elakan', 'menghindari serangan lawan']], ['Dalam pencak silat, {a} adalah…'], ['Dalam pencak silat, gerak {b} disebut…']),
          P('pencak silat', ['Pencak silat adalah bela diri asli Indonesia.', 'Pencak silat diakui UNESCO pada tahun 2019.', 'Kuda-kuda membuat tubuh kokoh.', 'Pesilat menghormati lawan sebelum bertanding.', 'Pencak silat melatih kedisiplinan.'], ['Pencak silat berasal dari Eropa.', 'Pencak silat dipelajari untuk berkelahi di jalan.', 'Kuda-kuda dilakukan dengan berdiri satu kaki sambil menutup mata.', 'Pesilat boleh menyerang lawan yang sudah menyerah.', 'Pencak silat tidak memerlukan pemanasan.'])] },
    ] },
    { s: 2, id: 'p3k', nama: 'Pertolongan Pertama', ikon: '🩹', pelajaran: [
      { id: 'p3k', judul: 'Pertolongan Pertama pada Kecelakaan (P3K)', ikon: '🩹', ringkasan: 'Pertolongan pertama pada luka ringan, mimisan, dan luka bakar ringan.',
        bisa: ['Menyebutkan isi kotak P3K', 'Melakukan pertolongan pertama sederhana'],
        langkah: [d('Isi kotak P3K', ['Kain kasa dan plester', 'Cairan antiseptik', 'Perban', 'Kapas', 'Gunting kecil', 'Sarung tangan sekali pakai']), d('Pertolongan pertama', ['Luka gores: cuci dengan air bersih mengalir, beri antiseptik, tutup dengan plester', 'Mimisan: duduk dan condongkan badan ke depan, pencet bagian hidung yang lunak ±10 menit', 'Luka bakar ringan: aliri air bersih (bukan air es) selama ±20 menit; jangan dioles pasta gigi atau mentega', 'Terkilir: istirahatkan, kompres dingin, dan tinggikan bagian yang terkilir']), tp('Untuk luka berat, segera panggil orang dewasa atau petugas kesehatan.')],
        soal: [['Saat mimisan, posisi tubuh yang tepat adalah…', 'duduk dan condong ke depan', 'berbaring telentang', 'menengadah ke atas', 'berdiri sambil melompat']],
        resep: [T([['luka gores', 'cuci dengan air bersih, beri antiseptik, lalu tutup dengan plester'], ['mimisan', 'duduk condong ke depan dan pencet bagian hidung yang lunak'], ['luka bakar ringan', 'aliri air bersih mengalir selama sekitar 20 menit'], ['terkilir', 'istirahatkan dan kompres dingin']], ['Pertolongan pertama untuk {a} adalah…'], ['Langkah "{b}" adalah pertolongan pertama untuk…']),
          T([['kain kasa', 'menutup luka'], ['cairan antiseptik', 'membersihkan luka dari kuman'], ['perban', 'membalut luka'], ['plester', 'merekatkan penutup luka'], ['sarung tangan', 'melindungi penolong dari darah dan kuman']], ['Di kotak P3K, {a} berguna untuk…'], ['Isi kotak P3K yang berguna untuk {b} adalah…']),
          P('pertolongan pertama', ['Luka sebaiknya dicuci dengan air bersih mengalir.', 'Saat mimisan, badan dicondongkan ke depan.', 'Luka bakar ringan didinginkan dengan air mengalir.', 'Kotak P3K sebaiknya ada di rumah dan sekolah.', 'Luka berat harus segera ditangani petugas kesehatan.'], ['Luka bakar sebaiknya dioles pasta gigi.', 'Saat mimisan, kepala harus ditengadahkan ke belakang.', 'Luka gores dibersihkan dengan air kotor.', 'Luka bakar ringan dikompres dengan mentega.', 'Luka berat cukup didiamkan saja tanpa bantuan.'])] },
    ] },
  ],
};

// ===================================================================== BAHASA INGGRIS
const HOBI_EN = [['reading', 'membaca'], ['swimming', 'berenang'], ['drawing', 'menggambar'], ['singing', 'bernyanyi'], ['dancing', 'menari'], ['cooking', 'memasak'], ['fishing', 'memancing'], ['cycling', 'bersepeda'], ['playing football', 'bermain sepak bola'], ['gardening', 'berkebun']];
const CUACA_EN = [['sunny', 'cerah'], ['rainy', 'hujan'], ['cloudy', 'berawan'], ['windy', 'berangin'], ['stormy', 'badai'], ['hot', 'panas'], ['cold', 'dingin'], ['foggy', 'berkabut']];
const KENDARAAN_EN = [['car', 'mobil'], ['bus', 'bus'], ['train', 'kereta api'], ['plane', 'pesawat'], ['ship', 'kapal'], ['bicycle', 'sepeda'], ['motorcycle', 'sepeda motor'], ['truck', 'truk']];
const kosakata = (daftar) => [TA(daftar, ['Arti "{a}" adalah…', '"{a}" dalam bahasa Indonesia adalah…'], ['Bahasa Inggris dari "{b}" adalah…'])];
const bahasaInggris = {
  id: 'bahasa-inggris', nama: 'Bahasa Inggris', ikon: '🇬🇧', warna: '#0ea5e9', ket: 'Hobi, kemampuan (can), cuaca, dan kendaraan',
  bab: [
    { s: 1, id: 'hobbies', nama: 'Hobbies and Abilities', ikon: '🎨', pelajaran: [
      { id: 'hobi-inggris', judul: 'My Hobby', ikon: '🎨', ringkasan: 'Menyebutkan hobi dalam bahasa Inggris.',
        bisa: ['Menyebutkan hobi dalam bahasa Inggris', 'Menanyakan hobi teman'],
        langkah: [en('What is your hobby?', 'Apa hobimu?'), en('My hobby is reading.', 'Hobi saya membaca.'), ...HOBI_EN.map(([a, b]) => en(a, b))],
        soal: [['"My hobby is swimming" artinya…', 'Hobi saya berenang', 'Hobi saya membaca', 'Saya tidak bisa berenang', 'Hobi saya memancing']],
        resep: kosakata(HOBI_EN) },
      { id: 'can-inggris', judul: 'Can and Cannot', ikon: '💪', ringkasan: 'Menyatakan bisa dan tidak bisa dengan "can" dan "cannot".',
        bisa: ['Menyatakan kemampuan dengan can dan cannot'],
        langkah: [en('I can swim.', 'Saya bisa berenang.'), en('I cannot fly.', 'Saya tidak bisa terbang.'), en('Can you ride a bicycle?', 'Bisakah kamu naik sepeda?'), en('Yes, I can.', 'Ya, saya bisa.'), en('No, I cannot.', 'Tidak, saya tidak bisa.')],
        soal: [['"I cannot fly" artinya…', 'Saya tidak bisa terbang', 'Saya bisa terbang', 'Saya suka terbang', 'Saya mau terbang']],
        resep: [TA([['I can swim.', 'Saya bisa berenang.'], ['I cannot fly.', 'Saya tidak bisa terbang.'], ['She can sing.', 'Dia (perempuan) bisa bernyanyi.'], ['He can draw.', 'Dia (laki-laki) bisa menggambar.'], ['Birds can fly.', 'Burung bisa terbang.'], ['Fish can swim.', 'Ikan bisa berenang.'], ['A cat cannot fly.', 'Kucing tidak bisa terbang.'], ['Can you cook?', 'Bisakah kamu memasak?']], ['Arti "{a}" adalah…'], ['Bahasa Inggris dari "{b}" adalah…'])] },
    ] },
    { s: 2, id: 'weather-transport', nama: 'Weather and Transportation', ikon: '🌦️', pelajaran: [
      { id: 'cuaca-inggris', judul: 'The Weather', ikon: '🌦️', ringkasan: 'Menyebutkan keadaan cuaca dalam bahasa Inggris.',
        bisa: ['Menyebutkan cuaca dalam bahasa Inggris'],
        langkah: [en("How's the weather today?", 'Bagaimana cuaca hari ini?'), en('It is sunny.', 'Cuacanya cerah.'), ...CUACA_EN.map(([a, b]) => en(a, b))],
        soal: [['"It is rainy" artinya…', 'Cuacanya hujan', 'Cuacanya cerah', 'Cuacanya berangin', 'Cuacanya dingin']],
        resep: [...kosakata(CUACA_EN), TA([['umbrella', 'rainy'], ['sunglasses', 'sunny'], ['jacket', 'cold'], ['kite', 'windy']], ['We use a/an {a} when it is…'], ['When it is {b}, we usually use a/an…'])] },
      { id: 'kendaraan-inggris', judul: 'Transportation', ikon: '🚆', ringkasan: 'Nama-nama kendaraan dalam bahasa Inggris.',
        bisa: ['Menyebutkan kendaraan dalam bahasa Inggris'],
        langkah: [en('How do you go to school?', 'Bagaimana kamu pergi ke sekolah?'), en('I go to school by bus.', 'Saya pergi ke sekolah naik bus.'), ...KENDARAAN_EN.map(([a, b]) => en(a, b))],
        soal: [['"I go to school by bicycle" artinya…', 'Saya pergi ke sekolah naik sepeda', 'Saya pergi ke sekolah naik bus', 'Saya berjalan ke sekolah', 'Saya pergi ke pasar naik sepeda']],
        resep: [...kosakata(KENDARAAN_EN), TA([['plane', 'in the air'], ['ship', 'on the sea'], ['train', 'on the railway'], ['car', 'on the road']], ['A {a} moves…'], ['What moves {b}?'])] },
    ] },
  ],
};

// ===================================================================== BAHAN TAMBAHAN (≥ 200 variasi per pelajaran)
const TAMBAH = {
  'pidato': [P('pidato', ['Pidato disampaikan di depan orang banyak.', 'Pidato diawali dengan salam pembuka.', 'Isi pidato memuat gagasan utama.', 'Penutup pidato dapat berisi ajakan.', 'Lafal dan intonasi yang jelas membuat pidato mudah dipahami.'], ['Pidato selalu disampaikan dengan berbisik.', 'Pidato tidak memerlukan salam.', 'Isi pidato berada sebelum salam pembuka.', 'Penutup pidato berisi ucapan selamat datang.', 'Saat berpidato kita harus membelakangi hadirin.'])],
  'langsung-tidak': [P('kalimat langsung', ['Kalimat langsung memakai tanda petik.', 'Kalimat tidak langsung tidak memakai tanda petik.', 'Kalimat tidak langsung sering memakai kata "bahwa".', 'Kata ganti "aku" berubah menjadi "ia" dalam kalimat tidak langsung.', 'Huruf pertama petikan langsung ditulis dengan huruf kapital.'], ['Kalimat tidak langsung selalu memakai tanda petik.', 'Kalimat langsung tidak pernah memakai tanda petik.', 'Kata "bahwa" hanya dipakai dalam kalimat langsung.', 'Petikan langsung harus diawali huruf kecil.', 'Kalimat tidak langsung menirukan ucapan persis kata demi kata.'])],
  'biografi-tokoh': [P('biografi', ['Biografi berisi riwayat hidup seseorang.', 'Biografi ditulis berdasarkan fakta.', 'Autobiografi ditulis oleh tokoh itu sendiri.', 'Biografi dapat memberi teladan bagi pembaca.', 'R.A. Kartini lahir di Jepara.'], ['Biografi berisi cerita khayalan.', 'Autobiografi ditulis oleh orang lain.', 'Biografi tidak boleh memuat tanggal lahir tokoh.', 'R.A. Kartini lahir di Aceh.', 'Ki Hajar Dewantara dikenal sebagai Bapak Koperasi.'])],
  'mean-median-modus': [T([['2, 3, 3, 5, 7', '3'], ['1, 4, 6, 8, 9', '6'], ['5, 7, 9', '7'], ['10, 12, 15, 20, 30', '15'], ['8, 2, 5', '5'], ['9, 1, 4, 7, 3', '4']], ['Median dari data {a} adalah…']), T([['4, 4, 6, 8, 8, 8', '8'], ['2, 9, 9, 3', '9'], ['5, 5, 1, 2', '5'], ['7, 3, 3, 3, 7', '3'], ['1, 6, 6, 2, 6', '6']], ['Modus dari data {a} adalah…'])],
  'luas-permukaan': [P('luas permukaan', ['Luas permukaan kubus = 6 × s × s.', 'Kubus memiliki 6 sisi berbentuk persegi.', 'Balok memiliki 3 pasang sisi yang sama besar.', 'Satuan luas permukaan adalah satuan persegi, misalnya cm².', 'Luas permukaan adalah jumlah luas semua sisi.'], ['Luas permukaan kubus = s × s × s.', 'Satuan luas permukaan adalah cm³.', 'Kubus memiliki 8 sisi.', 'Balok memiliki 12 sisi.', 'Luas permukaan sama dengan volume.'])],
  'planet': [P('tata surya', ['Matahari adalah pusat tata surya.', 'Tata surya memiliki delapan planet.', 'Bulan adalah satelit alami Bumi.', 'Bumi berotasi sekitar 24 jam sekali.', 'Bumi mengelilingi Matahari sekitar 365¼ hari.'], ['Bumi adalah pusat tata surya.', 'Tata surya memiliki dua belas planet.', 'Bulan adalah sebuah bintang.', 'Bumi berotasi sekali dalam satu tahun.', 'Matahari mengelilingi Bumi setiap hari.'])],
  'asean': [T([['Indonesia', 'Rupiah'], ['Malaysia', 'Ringgit'], ['Thailand', 'Baht'], ['Filipina', 'Peso'], ['Vietnam', 'Dong'], ['Singapura', 'Dolar Singapura']], ['Mata uang negara {a} adalah…'], ['{b} adalah mata uang negara…'])],
  'globalisasi': [T([['kelapa sawit', 'komoditas ekspor Indonesia'], ['batu bara', 'komoditas ekspor Indonesia'], ['karet', 'komoditas ekspor Indonesia'], ['kopi', 'komoditas ekspor Indonesia'], ['gandum', 'komoditas impor Indonesia'], ['kedelai', 'komoditas impor Indonesia']], ['Bagi Indonesia, {a} termasuk…'], ['Contoh {b} adalah…'])],
  'persatuan': [P('persatuan', ['Bahasa Indonesia adalah bahasa persatuan.', 'Hoaks dapat memecah belah persatuan.', 'Toleransi berarti menghargai perbedaan.', 'Persatuan memperkuat bangsa.', 'Masalah sebaiknya diselesaikan dengan musyawarah.'], ['Hoaks memperkuat persatuan bangsa.', 'Toleransi berarti memaksakan pendapat.', 'Perbedaan suku harus dihilangkan.', 'Tawuran adalah cara menjaga persatuan.', 'Berita sebaiknya dibagikan tanpa diperiksa.'])],
  'aliran-lukis': [P('seni lukis', ['Affandi adalah pelukis aliran ekspresionisme.', 'Raden Saleh melukis "Penangkapan Pangeran Diponegoro".', 'Kubisme memakai bentuk-bentuk geometris.', 'Naturalisme melukis alam semirip mungkin.', 'S. Sudjojono dijuluki Bapak Seni Rupa Modern Indonesia.'], ['Kubisme melukis alam semirip foto tanpa bentuk geometris.', 'Raden Saleh adalah pemain sepak bola.', 'Affandi terkenal dengan aliran kubisme murni.', 'Surealisme melukis kenyataan apa adanya.', 'Naturalisme melukis perasaan dengan sapuan bebas.'])],
  'bahan-bekas': [P('3R', ['Reduce berarti mengurangi.', 'Reuse berarti memakai ulang.', 'Recycle berarti mendaur ulang.', 'Prinsip 3R membantu mengurangi sampah.', 'Botol bekas dapat dijadikan pot tanaman.'], ['Reduce berarti mendaur ulang.', 'Reuse berarti membuang barang.', 'Recycle berarti membakar sampah.', 'Prinsip 3R menambah sampah.', 'Barang bekas tidak bisa dijadikan karya seni.'])],
  'pameran': [P('pameran', ['Pameran memajang karya untuk dilihat pengunjung.', 'Kurator memilih karya yang dipamerkan.', 'Setiap karya diberi label nama pembuat dan judul.', 'Tema pameran ditentukan pada tahap perencanaan.', 'Evaluasi dilakukan setelah pameran selesai.'], ['Kurator bertugas mengatur keuangan.', 'Evaluasi dilakukan sebelum perencanaan.', 'Karya pameran tidak perlu diberi label.', 'Pameran harus diadakan tanpa panitia.', 'Bendahara memilih karya yang dipamerkan.'])],
};
for (const [k, v] of Object.entries({
  'teks-laporan': [T([['Kucing adalah hewan mamalia yang banyak dipelihara manusia.', 'pernyataan umum'], ['Tubuh kucing ditutupi bulu dan memiliki kumis yang peka.', 'deskripsi bagian'], ['Kucing memakan daging dan ikan.', 'deskripsi bagian'], ['Kucing berkembang biak dengan melahirkan.', 'deskripsi bagian'], ['Dengan demikian, kucing adalah hewan yang cocok dijadikan sahabat manusia.', 'penutup']], ['Dalam teks laporan tentang kucing, kalimat "{a}" termasuk bagian…']),
    T([['laporan pengamatan tanaman kacang hijau', 'teks laporan'], ['cerita Timun Mas', 'dongeng'], ['resep membuat nasi goreng', 'teks petunjuk'], ['riwayat hidup R.A. Kartini', 'biografi']], ['"{a}" termasuk jenis…'], ['Contoh {b} adalah…'])],
  'globalisasi': [P('globalisasi', ['Globalisasi membuat komunikasi antarnegara lebih mudah.', 'Internet adalah salah satu sarana globalisasi.', 'Ekspor dapat menambah pendapatan negara.', 'Impor dilakukan untuk memenuhi kebutuhan yang belum tercukupi di dalam negeri.', 'Budaya asing perlu disaring sesuai nilai Pancasila.'], ['Globalisasi membuat komunikasi antarnegara mustahil.', 'Ekspor berarti membeli barang dari luar negeri.', 'Impor berarti menjual barang ke luar negeri.', 'Semua budaya asing harus ditiru tanpa disaring.', 'Globalisasi hanya terjadi di desa terpencil.'])],
  'fungsi-pancasila': [T([['Ketuhanan Yang Maha Esa', 'bintang'], ['Kemanusiaan yang adil dan beradab', 'rantai'], ['Persatuan Indonesia', 'pohon beringin'], ['Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan', 'kepala banteng'], ['Keadilan sosial bagi seluruh rakyat Indonesia', 'padi dan kapas']], ['Lambang sila "{a}" adalah…'], ['Sila yang dilambangkan dengan {b} adalah…'])],
  'aliran-lukis': [T([['lukisan pemandangan sawah yang sangat mirip aslinya', 'naturalisme'], ['lukisan dengan sapuan kasar penuh perasaan', 'ekspresionisme'], ['lukisan wajah tersusun dari kotak dan segitiga', 'kubisme'], ['lukisan jam yang meleleh seperti dalam mimpi', 'surealisme'], ['lukisan kehidupan petani apa adanya', 'realisme']], ['"{a}" termasuk aliran…'])],
  'lempar': [T([['lingkaran tolakan', 'tempat berdiri saat menolak peluru'], ['balok penahan', 'papan di depan lingkaran tolak peluru agar tidak keluar'], ['sektor lemparan', 'daerah tempat jatuhnya alat lempar'], ['awalan', 'gerakan persiapan sebelum melempar atau menolak']], ['Dalam nomor lempar, {a} adalah…'], ['Dalam nomor lempar, {b} disebut…'])],
  'p3k': [SIKAP('saat menolong orang yang terluka', ['Memanggil orang dewasa jika lukanya berat.', 'Mencuci tangan sebelum merawat luka.', 'Memakai sarung tangan jika ada darah.', 'Menenangkan teman yang terluka.', 'Menyimpan kotak P3K di tempat yang mudah dijangkau.'], ['Mengoles pasta gigi pada luka bakar.', 'Menengadahkan kepala orang yang mimisan.', 'Membersihkan luka dengan air kotor.', 'Menertawakan teman yang terluka.', 'Memindahkan orang yang jatuh dari ketinggian secara sembarangan.'])[0]],
})) TAMBAH[k] = [...(TAMBAH[k] ?? []), ...v];
TAMBAH['langsung-tidak'].push(T([['Ani berkata, "Aku suka membaca."', 'Ani berkata bahwa ia suka membaca.'], ['Ibu berpesan, "Jangan lupa membawa payung."', 'Ibu berpesan agar aku tidak lupa membawa payung.'], ['Budi berkata, "Saya akan datang besok."', 'Budi berkata bahwa ia akan datang besok.'], ['Dokter berkata, "Kamu harus banyak istirahat."', 'Dokter berkata bahwa aku harus banyak istirahat.']], ['Kalimat tidak langsung yang tepat dari \'{a}\' adalah…']));
TAMBAH['teks-laporan'].push(P('ciri teks laporan', ['Teks laporan memakai bahasa yang lugas dan jelas.', 'Teks laporan memuat istilah ilmiah yang sesuai.', 'Teks laporan disusun setelah melakukan pengamatan.', 'Kesimpulan teks laporan sesuai dengan isi pengamatan.', 'Teks laporan dapat dilengkapi gambar atau tabel.'], ['Teks laporan memakai bahasa berbunga-bunga seperti puisi.', 'Teks laporan ditulis tanpa pengamatan.', 'Kesimpulan teks laporan boleh bertentangan dengan isinya.', 'Teks laporan berisi pendapat pribadi yang tidak bisa dibuktikan.', 'Teks laporan tidak boleh memuat tabel.']));
TAMBAH['lempar'].push(SIKAP('latihan nomor lempar', ['Melempar hanya setelah ada aba-aba dari guru.', 'Memastikan sektor lemparan kosong sebelum melempar.', 'Mengambil alat lempar setelah semua selesai melempar.', 'Melakukan pemanasan bahu dan lengan.', 'Membawa lembing dengan ujung menghadap ke bawah.'], ['Melempar lembing ke arah teman.', 'Berlari di sektor lemparan saat teman melempar.', 'Bercanda dengan memutar-mutar peluru.', 'Melempar tanpa menunggu aba-aba.', 'Membawa lembing sambil berlari ke arah kerumunan.'])[0]);
TAMBAH['fungsi-pancasila'].push(T([['pandangan hidup', 'pedoman bersikap sehari-hari'], ['ideologi', 'cita-cita dan gagasan dasar bangsa'], ['dasar negara', 'landasan penyelenggaraan negara']], ['Pancasila sebagai {a} artinya…']));
TAMBAH['langsung-tidak'].push(T([['tanda petik', 'kalimat langsung'], ['kata "bahwa"', 'kalimat tidak langsung'], ['kata ganti "aku" dari pembicara', 'kalimat langsung'], ['kata "agar" untuk menyampaikan pesan', 'kalimat tidak langsung']], ['Ciri {a} biasanya terdapat pada…']));
TAMBAH['aliran-lukis'].push(P('alat dan bahan melukis', ['Kanvas adalah kain tebal untuk melukis.', 'Palet dipakai untuk mencampur cat.', 'Cat minyak lambat kering.', 'Cat air memakai air sebagai pengencer.', 'Kuas tersedia dalam berbagai ukuran.'], ['Palet dipakai untuk membingkai lukisan.', 'Cat air diencerkan dengan minyak tanah.', 'Kanvas adalah alat untuk mencampur warna.', 'Kuas hanya tersedia dalam satu ukuran.', 'Cat minyak kering dalam satu detik.']));
TAMBAH['fungsi-pancasila'].push(P('nilai Pancasila', ['Beribadah sesuai agama adalah pengamalan sila pertama.', 'Menolong sesama adalah pengamalan sila kedua.', 'Mencintai tanah air adalah pengamalan sila ketiga.', 'Bermusyawarah adalah pengamalan sila keempat.', 'Bersikap adil adalah pengamalan sila kelima.'], ['Bermusyawarah adalah pengamalan sila pertama.', 'Mencintai tanah air adalah pengamalan sila kelima.', 'Menolong sesama bertentangan dengan Pancasila.', 'Bersikap adil adalah pengamalan sila ketiga.', 'Beribadah adalah pengamalan sila keempat.']));
TAMBAH['pidato'].push(T([['salam pembuka', 'bagian pertama'], ['pendahuluan', 'bagian kedua'], ['isi', 'bagian ketiga'], ['penutup', 'bagian terakhir']], ['Dalam struktur pidato, {a} adalah…'], ['Dalam struktur pidato, {b} adalah…']));
for (const m of [bahasaIndonesia, matematika, ipas, pancasila, seniRupa, pjok, bahasaInggris])
  for (const b of m.bab) for (const pl of b.pelajaran) if (TAMBAH[pl.id]) pl.resep = [...(pl.resep ?? []), ...TAMBAH[pl.id]];

export default {
  dir: '03-sd/06-kelas-6',
  info: { nama: 'Kelas 6', ikon: '6️⃣', keterangan: 'Fase C · Bilangan bulat, lingkaran, bangun ruang, statistika, tata surya, ASEAN' },
  bank: bankDasar,
  permainan: permainanSD,
  mapel: [bahasaIndonesia, matematika, ipas, pancasila, seniRupa, pjok, bahasaInggris],
};
