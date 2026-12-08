// Bahan soal acak tambahan untuk pelajaran jenjang umum (PAUD → Dewasa).
// Kunci = lokasi file pelajaran (tanpa .json). Nilai = resep tambahan untuk bank soal acaknya.
//   P(topik, [pernyataan benar], [pernyataan salah]) → soal "mana yang BENAR/SALAH"
//   T([[a, b], …], [template tanya b], [template tanya a]?) → soal pasangan bolak-balik
// ATURAN: setiap pasangan harus jelas satu jawabannya. Generator membuang pengecoh yang juga benar.
const P = (topik, benar, salah) => ({ jenis: 'pernyataan', topik, benar, salah });
const T = (baris, tanyaB, tanyaA) => ({ jenis: 'tabel', baris, tanyaB, ...(tanyaA ? { tanyaA } : {}) });

const EMOJI = ['🍎', '⭐', '🐟', '🎈', '🚗', '🌸', '🐥', '🍌', '⚽', '🧸'];
const hitungan = (angka) => EMOJI.flatMap((e) => angka.map((n) => [e.repeat(n), String(n)]));
const tambahGambar = () => {
  const r = [];
  for (const e of EMOJI.slice(0, 6)) for (let a = 1; a <= 4; a++) for (let b = 1; a + b <= 5; b++) r.push([`${e.repeat(a)} + ${e.repeat(b)}`, String(a + b)]);
  return r;
};
const kaliTabel = () => {
  const r = [];
  for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) r.push([`${a} × ${b}`, String(a * b)]);
  return r;
};

export const ACAK_UMUM = {
  // ============================ PAUD / TK
  '01-paud/01-umum/02-angka-kecil/01-hitung/01-angka-1-3': [
    T(hitungan([1, 2, 3]), ['Ada berapa? {a}', 'Hitung bendanya: {a}'], ['Mana yang jumlahnya {b}?']),
  ],
  '01-paud/01-umum/02-angka-kecil/01-hitung/02-angka-4-5': [
    T(hitungan([1, 2, 3, 4, 5]), ['Ada berapa? {a}', 'Hitung bendanya: {a}'], ['Mana yang jumlahnya {b}?']),
  ],
  '02-tk/01-umum/02-angka/01-hitung/02-tambah-sedikit': [
    T(tambahGambar(), ['Digabung jadi berapa? {a}', 'Hitung semuanya: {a}'], ['Mana yang jumlahnya {b}?']),
  ],

  // ============================ SD Ringkasan 4–6
  '03-sd/09-lanjut/01-matematika/01-perkalian/01-perkalian': [
    T(kaliTabel(), ['{a} = …', 'Hasil {a} adalah…']),
    P('perkalian', ['Perkalian adalah penjumlahan berulang.', '3 × 4 sama dengan 4 + 4 + 4.', 'Bilangan apa pun dikali 1 hasilnya bilangan itu sendiri.', 'Bilangan apa pun dikali 0 hasilnya 0.', '5 × 6 sama dengan 6 × 5.', '10 × 7 = 70.'],
      ['3 × 4 sama dengan 3 + 4.', 'Bilangan apa pun dikali 0 hasilnya bilangan itu sendiri.', '5 × 6 lebih besar daripada 6 × 5.', '10 × 7 = 17.', 'Bilangan dikali 1 hasilnya selalu 1.', 'Perkalian adalah pengurangan berulang.']),
  ],
  '03-sd/09-lanjut/02-ipas/01-alam/01-makhluk-hidup': [
    T([['sapi', 'herbivora'], ['kambing', 'herbivora'], ['kelinci', 'herbivora'], ['kuda', 'herbivora'], ['jerapah', 'herbivora'], ['harimau', 'karnivora'], ['singa', 'karnivora'], ['elang', 'karnivora'], ['buaya', 'karnivora'], ['serigala', 'karnivora'], ['ayam', 'omnivora'], ['beruang', 'omnivora'], ['tikus', 'omnivora'], ['manusia', 'omnivora']],
      ['Menurut jenis makanannya, {a} termasuk…'], ['Hewan yang termasuk {b} adalah…']),
    T([['akar', 'menyerap air dan zat hara dari tanah'], ['batang', 'mengangkut air dan makanan ke seluruh tumbuhan'], ['daun', 'tempat fotosintesis'], ['bunga', 'alat perkembangbiakan generatif'], ['stomata', 'tempat keluar-masuknya udara pada daun']],
      ['Fungsi {a} pada tumbuhan adalah…'], ['Bagian tumbuhan yang berfungsi {b} adalah…']),
    P('fotosintesis', ['Fotosintesis membutuhkan cahaya matahari.', 'Fotosintesis menghasilkan oksigen.', 'Fotosintesis terjadi di daun.', 'Klorofil memberi warna hijau pada daun.', 'Tumbuhan membutuhkan karbon dioksida untuk fotosintesis.', 'Hasil fotosintesis berupa zat gula (glukosa).'],
      ['Fotosintesis menghasilkan karbon dioksida sebagai bahan utama.', 'Fotosintesis terjadi di akar.', 'Fotosintesis tidak memerlukan cahaya.', 'Hewan melakukan fotosintesis.', 'Fotosintesis menghasilkan garam.', 'Klorofil berwarna merah.']),
  ],
  '03-sd/09-lanjut/02-ipas/01-alam/02-tubuh-manusia': [
    T([['jantung', 'memompa darah ke seluruh tubuh'], ['paru-paru', 'tempat pertukaran oksigen dan karbon dioksida'], ['lambung', 'mencerna makanan dengan bantuan asam'], ['ginjal', 'menyaring darah dan membentuk urine'], ['otak', 'pusat pengendali tubuh'], ['usus halus', 'menyerap sari-sari makanan'], ['usus besar', 'menyerap air dari sisa makanan'], ['hati', 'menetralkan racun dan menghasilkan empedu'], ['kulit', 'melindungi tubuh dan mengeluarkan keringat']],
      ['Fungsi {a} adalah…'], ['Organ yang berfungsi {b} adalah…']),
    P('organ tubuh manusia', ['Jantung terus berdenyut walaupun kita tidur.', 'Oksigen masuk ke darah melalui paru-paru.', 'Ginjal menghasilkan urine.', 'Sari makanan diserap di usus halus.', 'Olahraga teratur menyehatkan jantung.', 'Merokok merusak paru-paru.'],
      ['Jantung berhenti berdenyut saat kita tidur.', 'Ginjal berfungsi untuk bernapas.', 'Sari makanan diserap di paru-paru.', 'Merokok menyehatkan paru-paru.', 'Otak berfungsi mencerna makanan.', 'Lambung berfungsi memompa darah.']),
  ],
  '03-sd/09-lanjut/02-ipas/01-alam/03-bumi-antariksa': [
    T([['Merkurius', 'planet pertama (paling dekat dengan Matahari)'], ['Venus', 'planet kedua'], ['Bumi', 'planet ketiga'], ['Mars', 'planet keempat'], ['Jupiter', 'planet kelima'], ['Saturnus', 'planet keenam'], ['Uranus', 'planet ketujuh'], ['Neptunus', 'planet kedelapan (paling jauh dari Matahari)']],
      ['Urutan {a} dari Matahari adalah…'], ['Nama {b} adalah…']),
    T([['Jupiter', 'planet terbesar'], ['Merkurius', 'planet terkecil'], ['Mars', 'dijuluki planet merah'], ['Saturnus', 'terkenal dengan cincinnya yang besar dan terang'], ['Bumi', 'satu-satunya planet yang diketahui memiliki kehidupan'], ['Venus', 'planet terpanas']],
      ['{a} dikenal sebagai…'], ['Planet yang {b} adalah…']),
    P('Bumi dan tata surya', ['Bumi berotasi sekali dalam sekitar 24 jam.', 'Rotasi Bumi menyebabkan siang dan malam.', 'Bumi mengelilingi Matahari sekitar 365 hari sekali.', 'Bulan adalah satelit alami Bumi.', 'Matahari adalah sebuah bintang.', 'Tata surya memiliki 8 planet.'],
      ['Matahari mengelilingi Bumi.', 'Bulan adalah sebuah planet.', 'Rotasi Bumi berlangsung satu tahun.', 'Tata surya memiliki 12 planet.', 'Matahari adalah sebuah planet.', 'Revolusi Bumi menyebabkan siang dan malam.']),
  ],
  '03-sd/09-lanjut/02-ipas/01-alam/04-energi-wujud': [
    T([['mencair', 'padat → cair'], ['membeku', 'cair → padat'], ['menguap', 'cair → gas'], ['mengembun', 'gas → cair'], ['menyublim', 'padat → gas'], ['mengkristal (deposisi)', 'gas → padat']],
      ['Perubahan wujud "{a}" adalah…'], ['Perubahan wujud {b} disebut…']),
    T([['es batu berubah menjadi air', 'mencair'], ['air dimasukkan ke freezer menjadi es', 'membeku'], ['air mendidih berkurang', 'menguap'], ['bagian luar gelas es menjadi basah', 'mengembun'], ['kapur barus lama-lama habis', 'menyublim'], ['lilin dipanaskan meleleh', 'mencair'], ['pakaian basah dijemur menjadi kering', 'menguap'], ['embun di daun pada pagi hari', 'mengembun']],
      ['Peristiwa "{a}" adalah contoh…']),
    T([['matahari', 'sumber energi cahaya dan panas'], ['baterai', 'energi kimia menjadi listrik'], ['kipas angin', 'listrik menjadi gerak'], ['lampu', 'listrik menjadi cahaya'], ['setrika', 'listrik menjadi panas'], ['radio', 'listrik menjadi bunyi']],
      ['Perubahan atau sumber energi pada {a} adalah…']),
  ],
  '03-sd/09-lanjut/02-ipas/02-sosial/01-kebangsaan': [
    T([['Proklamasi Kemerdekaan', '17 Agustus 1945'], ['Hari Sumpah Pemuda', '28 Oktober 1928'], ['Hari Kebangkitan Nasional', '20 Mei'], ['Hari Pahlawan', '10 November'], ['Hari Lahir Pancasila', '1 Juni'], ['Hari Pendidikan Nasional', '2 Mei'], ['Hari Kartini', '21 April']],
      ['{a} diperingati pada tanggal…'], ['Tanggal {b} diperingati sebagai…']),
    T([['Ir. Soekarno', 'presiden pertama Republik Indonesia'], ['Mohammad Hatta', 'wakil presiden pertama Republik Indonesia'], ['Ki Hajar Dewantara', 'Bapak Pendidikan Nasional'], ['R.A. Kartini', 'pelopor emansipasi perempuan'], ['W.R. Supratman', 'pencipta lagu Indonesia Raya'], ['Fatmawati', 'penjahit bendera pusaka Merah Putih']],
      ['{a} dikenal sebagai…'], ['Tokoh yang dikenal sebagai {b} adalah…']),
    P('kebangsaan Indonesia', ['Dasar negara Indonesia adalah Pancasila.', 'Lagu kebangsaan Indonesia adalah Indonesia Raya.', 'Bendera Indonesia berwarna merah dan putih.', 'Teks proklamasi dibacakan oleh Ir. Soekarno.', 'Bhinneka Tunggal Ika artinya berbeda-beda tetapi tetap satu.'],
      ['Dasar negara Indonesia adalah UUD Hindia Belanda.', 'Indonesia merdeka pada tahun 1928.', 'Bendera Indonesia berwarna merah dan biru.', 'Lagu kebangsaan Indonesia adalah Garuda Pancasila.', 'Pancasila memiliki tujuh sila.', 'Bhinneka Tunggal Ika artinya semua harus sama.']),
  ],
  '03-sd/09-lanjut/02-ipas/02-sosial/02-budaya': [
    T([['Rumah Gadang', 'Sumatra Barat'], ['Tongkonan', 'Sulawesi Selatan (Toraja)'], ['Honai', 'Papua'], ['Joglo', 'Jawa Tengah'], ['Rumah Panjang (Betang)', 'Kalimantan Barat'], ['Bolon', 'Sumatra Utara (Batak)'], ['Krong Bade', 'Aceh']],
      ['Rumah adat {a} berasal dari…'], ['Rumah adat dari {b} adalah…']),
    T([['Tari Saman', 'Aceh'], ['Tari Kecak', 'Bali'], ['Tari Piring', 'Sumatra Barat'], ['Tari Jaipong', 'Jawa Barat'], ['Tari Pendet', 'Bali'], ['Tari Reog', 'Jawa Timur (Ponorogo)'], ['Tari Tor-Tor', 'Sumatra Utara']],
      ['{a} berasal dari…'], ['Tarian dari {b} adalah…']),
    T([['komodo', 'Nusa Tenggara Timur'], ['orangutan', 'Kalimantan dan Sumatra'], ['badak bercula satu', 'Ujung Kulon, Banten'], ['burung cendrawasih', 'Papua'], ['anoa', 'Sulawesi']],
      ['Habitat asli {a} ada di…'], ['Satwa khas {b} adalah…']),
  ],
  '03-sd/09-lanjut/02-ipas/02-sosial/03-ekonomi': [
    T([['pangan, sandang, papan', 'kebutuhan primer'], ['televisi dan kulkas', 'kebutuhan sekunder'], ['mobil mewah dan perhiasan', 'kebutuhan tersier']],
      ['"{a}" termasuk…']),
    T([['produsen', 'orang yang membuat barang atau jasa'], ['konsumen', 'orang yang memakai barang atau jasa'], ['distributor', 'orang yang menyalurkan barang dari produsen ke konsumen'], ['koperasi', 'badan usaha berasas kekeluargaan'], ['pasar', 'tempat bertemunya penjual dan pembeli'], ['barter', 'tukar-menukar barang dengan barang']],
      ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
    P('kegiatan ekonomi', ['Menabung adalah menyisihkan uang untuk masa depan.', 'Petani termasuk produsen.', 'Uang adalah alat tukar yang sah.', 'Kebutuhan primer harus dipenuhi lebih dulu.', 'Bank Indonesia adalah bank sentral Indonesia.', 'Pembeli di pasar adalah konsumen.'],
      ['Mobil mewah termasuk kebutuhan primer.', 'Barter adalah jual beli memakai uang.', 'Konsumen adalah orang yang membuat barang.', 'Menabung berarti menghabiskan uang.', 'Kebutuhan tersier harus dipenuhi paling dulu.', 'Distributor adalah pemakai akhir barang.']),
  ],

  // ============================ SMP
  '04-smp/01-umum/02-ipa/01-fisika/02-konsep-fisika': [
    T([['panjang', 'meter (m)'], ['massa', 'kilogram (kg)'], ['waktu', 'sekon (s)'], ['suhu', 'kelvin (K)'], ['kuat arus listrik', 'ampere (A)'], ['jumlah zat', 'mol (mol)'], ['intensitas cahaya', 'kandela (cd)']],
      ['Satuan SI untuk besaran {a} adalah…'], ['{b} adalah satuan SI untuk besaran…']),
    T([['gaya', 'newton (N)'], ['energi', 'joule (J)'], ['daya', 'watt (W)'], ['tekanan', 'pascal (Pa)'], ['kecepatan', 'meter per sekon (m/s)'], ['massa jenis', 'kilogram per meter kubik (kg/m³)'], ['frekuensi', 'hertz (Hz)']],
      ['Satuan SI untuk {a} adalah…'], ['{b} adalah satuan untuk…']),
    P('konsep fisika SMP', ['Kecepatan = jarak : waktu.', 'Massa jenis = massa : volume.', 'Benda yang massa jenisnya lebih kecil dari air akan terapung.', 'Gaya gravitasi menarik benda ke pusat Bumi.', 'Bunyi tidak dapat merambat di ruang hampa.', 'Cahaya merambat lurus.'],
      ['Kecepatan = jarak × waktu.', 'Bunyi dapat merambat di ruang hampa.', 'Satuan massa dalam SI adalah gram.', 'Benda dengan massa jenis lebih besar dari air selalu terapung.', 'Satuan gaya adalah joule.', 'Cahaya hanya merambat melalui air.']),
  ],
  '04-smp/01-umum/02-ipa/02-biologi/01-sel-tubuh': [
    T([['membran sel', 'mengatur keluar-masuknya zat'], ['inti sel (nukleus)', 'mengatur seluruh kegiatan sel dan menyimpan DNA'], ['mitokondria', 'tempat respirasi sel penghasil energi'], ['ribosom', 'tempat sintesis protein'], ['kloroplas', 'tempat fotosintesis'], ['dinding sel', 'memberi bentuk tetap dan melindungi sel tumbuhan'], ['vakuola', 'menyimpan air dan zat makanan']],
      ['Fungsi {a} adalah…'], ['Bagian sel yang berfungsi {b} adalah…']),
    T([['sel', 'satuan terkecil makhluk hidup'], ['jaringan', 'kumpulan sel yang bentuk dan fungsinya sama'], ['organ', 'kumpulan jaringan yang bekerja sama'], ['sistem organ', 'kumpulan organ yang bekerja sama'], ['organisme', 'makhluk hidup utuh']],
      ['{a} adalah…'], ['Tingkat organisasi kehidupan yang merupakan {b} disebut…']),
    P('sel', ['Sel tumbuhan memiliki dinding sel.', 'Sel hewan tidak memiliki kloroplas.', 'Sel tumbuhan memiliki kloroplas.', 'Mitokondria menghasilkan energi.', 'Semua makhluk hidup tersusun atas sel.', 'Sel dapat diamati dengan mikroskop.'],
      ['Sel hewan memiliki dinding sel.', 'Sel tumbuhan tidak memiliki membran sel.', 'Ribosom adalah tempat fotosintesis.', 'Sel hewan memiliki kloroplas.', 'Benda mati tersusun atas sel hidup.', 'Organ adalah satuan terkecil makhluk hidup.']),
  ],
  '04-smp/01-umum/02-ipa/03-kimia/01-zat': [
    T([['H₂O', 'air'], ['NaCl', 'garam dapur (natrium klorida)'], ['CO₂', 'karbon dioksida'], ['O₂', 'gas oksigen'], ['C₆H₁₂O₆', 'glukosa'], ['NH₃', 'amonia'], ['HCl', 'asam klorida']],
      ['Rumus kimia {a} adalah lambang dari…'], ['Rumus kimia {b} adalah…']),
    T([['H', 'hidrogen'], ['O', 'oksigen'], ['C', 'karbon'], ['N', 'nitrogen'], ['Na', 'natrium'], ['Fe', 'besi'], ['Cu', 'tembaga'], ['Au', 'emas'], ['Ag', 'perak'], ['Ca', 'kalsium']],
      ['Unsur dengan lambang {a} adalah…'], ['Lambang unsur {b} adalah…']),
    T([['emas', 'unsur'], ['oksigen', 'unsur'], ['besi', 'unsur'], ['air', 'senyawa'], ['garam dapur', 'senyawa'], ['karbon dioksida', 'senyawa'], ['udara', 'campuran'], ['air laut', 'campuran'], ['sirup', 'campuran']],
      ['{a} termasuk…']),
  ],
  '04-smp/01-umum/02-ipa/04-bumi/01-bumi': [
    T([['troposfer', 'lapisan terbawah tempat terjadinya cuaca'], ['stratosfer', 'lapisan yang mengandung ozon'], ['mesosfer', 'lapisan tempat meteor terbakar'], ['termosfer', 'lapisan tempat terjadinya aurora']],
      ['{a} adalah…'], ['Lapisan atmosfer yang merupakan {b} adalah…']),
    T([['kerak bumi', 'lapisan terluar Bumi yang padat'], ['mantel bumi', 'lapisan tebal di bawah kerak yang sebagian meleleh (magma)'], ['inti luar', 'lapisan cair yang terbuat dari besi dan nikel'], ['inti dalam', 'lapisan terdalam yang padat dan sangat panas']],
      ['{a} adalah…'], ['Lapisan Bumi berupa {b} adalah…']),
    P('Bumi', ['Rotasi Bumi menyebabkan siang dan malam.', 'Revolusi Bumi menyebabkan pergantian musim.', 'Gempa bumi tektonik disebabkan pergeseran lempeng.', 'Indonesia berada di pertemuan beberapa lempeng.', 'Gerhana Matahari terjadi saat Bulan berada di antara Bumi dan Matahari.', 'Lapisan ozon melindungi Bumi dari sinar ultraviolet.'],
      ['Rotasi Bumi menyebabkan pergantian musim tahunan.', 'Gerhana Bulan terjadi saat Bulan berada di antara Bumi dan Matahari.', 'Indonesia jauh dari pertemuan lempeng.', 'Inti bumi adalah lapisan terluar.', 'Lapisan ozon ada di troposfer saja.', 'Gempa tektonik disebabkan angin kencang.']),
  ],
  '04-smp/01-umum/03-ips/01-sejarah/01-sejarah-indonesia': [
    T([['Kutai', 'kerajaan Hindu tertua di Indonesia (Kalimantan Timur)'], ['Sriwijaya', 'kerajaan maritim Buddha di Sumatra'], ['Majapahit', 'kerajaan Hindu-Buddha dengan patih Gajah Mada'], ['Samudra Pasai', 'kerajaan Islam di pesisir utara Aceh dengan raja Sultan Malik as-Saleh'], ['Demak', 'kerajaan Islam pertama di Jawa'], ['Mataram Kuno', 'kerajaan yang membangun Candi Borobudur dan Prambanan']],
      ['Kerajaan {a} dikenal sebagai…'], ['Kerajaan yang dikenal sebagai {b} adalah…']),
    T([['Budi Utomo berdiri', '1908'], ['Sumpah Pemuda', '1928'], ['Proklamasi Kemerdekaan', '1945'], ['Pertempuran Surabaya', '1945'], ['Konferensi Meja Bundar', '1949'], ['Konferensi Asia Afrika di Bandung', '1955']],
      ['Peristiwa "{a}" terjadi pada tahun…']),
    P('sejarah Indonesia', ['VOC adalah kongsi dagang Belanda.', 'Sumpah Pemuda berisi ikrar satu tanah air, satu bangsa, dan satu bahasa.', 'Teks proklamasi diketik oleh Sayuti Melik.', 'Jepang menduduki Indonesia pada 1942–1945.', 'BPUPKI merumuskan dasar negara.', 'Gajah Mada terkenal dengan Sumpah Palapa.'],
      ['VOC adalah kongsi dagang Jepang.', 'Sumpah Pemuda terjadi tahun 1945.', 'Teks proklamasi diketik oleh Gajah Mada.', 'Jepang menjajah Indonesia selama 350 tahun.', 'Sumpah Palapa diucapkan oleh Soekarno.', 'Budi Utomo berdiri tahun 1945.']),
  ],
  '04-smp/01-umum/03-ips/02-geografi/01-geografi': [
    T([['Sumatra', 'Danau Toba'], ['Jawa', 'Gunung Semeru'], ['Kalimantan', 'Sungai Kapuas'], ['Sulawesi', 'Danau Poso'], ['Papua', 'Puncak Jaya']],
      ['{b} terletak di pulau…'], ['Di pulau {a} terdapat…']),
    T([['garis lintang', 'garis khayal yang sejajar khatulistiwa'], ['garis bujur', 'garis khayal yang menghubungkan kutub utara dan selatan'], ['skala peta', 'perbandingan jarak di peta dengan jarak sebenarnya'], ['legenda peta', 'keterangan simbol-simbol pada peta'], ['mata angin', 'penunjuk arah pada peta']],
      ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
    P('geografi Indonesia', ['Indonesia dilalui garis khatulistiwa.', 'Indonesia memiliki iklim tropis.', 'Indonesia memiliki dua musim: hujan dan kemarau.', 'Indonesia terletak di antara Benua Asia dan Australia.', 'Indonesia terletak di antara Samudra Hindia dan Pasifik.', 'Indonesia adalah negara kepulauan.'],
      ['Indonesia memiliki empat musim.', 'Indonesia terletak di Benua Eropa.', 'Indonesia beriklim kutub.', 'Indonesia diapit Samudra Atlantik dan Arktik.', 'Indonesia tidak dilalui khatulistiwa.', 'Indonesia hanya terdiri dari satu pulau.']),
  ],
  '04-smp/01-umum/03-ips/03-ekonomi/01-ekonomi': [
    T([['produksi', 'kegiatan menghasilkan atau menambah nilai guna barang'], ['distribusi', 'kegiatan menyalurkan barang dari produsen ke konsumen'], ['konsumsi', 'kegiatan menggunakan atau menghabiskan nilai guna barang'], ['permintaan', 'jumlah barang yang ingin dibeli pada berbagai harga'], ['penawaran', 'jumlah barang yang ingin dijual pada berbagai harga'], ['inflasi', 'kenaikan harga barang secara umum dan terus-menerus']],
      ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
    P('hukum permintaan dan penawaran', ['Jika harga naik, jumlah barang yang diminta cenderung turun.', 'Jika harga naik, jumlah barang yang ditawarkan cenderung naik.', 'Harga keseimbangan terjadi saat permintaan sama dengan penawaran.', 'Kelangkaan terjadi karena kebutuhan tidak terbatas sedangkan sumber daya terbatas.', 'Koperasi berasaskan kekeluargaan.'],
      ['Jika harga naik, jumlah barang yang diminta selalu naik.', 'Jika harga naik, penjual mengurangi penawaran.', 'Kelangkaan terjadi karena sumber daya tidak terbatas.', 'Inflasi adalah turunnya harga secara umum.', 'Koperasi berasaskan persaingan bebas.']),
  ],

  // ============================ SMA
  '05-sma/01-umum/02-fisika/01-besaran/01-besaran-vektor': [
    T([['perpindahan', 'besaran vektor'], ['kecepatan', 'besaran vektor'], ['percepatan', 'besaran vektor'], ['gaya', 'besaran vektor'], ['momentum', 'besaran vektor'], ['jarak', 'besaran skalar'], ['kelajuan', 'besaran skalar'], ['massa', 'besaran skalar'], ['waktu', 'besaran skalar'], ['energi', 'besaran skalar'], ['suhu', 'besaran skalar']],
      ['{a} termasuk…'], ['Contoh {b} adalah…']),
    T([['gaya', '[M][L][T]⁻²'], ['kecepatan', '[L][T]⁻¹'], ['percepatan', '[L][T]⁻²'], ['energi', '[M][L]²[T]⁻²'], ['massa jenis', '[M][L]⁻³'], ['luas', '[L]²']],
      ['Dimensi {a} adalah…'], ['Besaran dengan dimensi {b} adalah…']),
    P('besaran dan vektor', ['Vektor memiliki besar dan arah.', 'Skalar hanya memiliki besar.', 'Dua vektor 3 N dan 4 N yang saling tegak lurus menghasilkan resultan 5 N.', 'Dua vektor searah dijumlahkan secara langsung.', 'Resultan dua vektor berlawanan arah adalah selisihnya.', 'Satuan SI suhu adalah kelvin.'],
      ['Skalar memiliki besar dan arah.', 'Massa adalah besaran vektor.', 'Resultan 3 N dan 4 N yang tegak lurus adalah 7 N.', 'Jarak adalah besaran vektor.', 'Kecepatan adalah besaran skalar.', 'Satuan SI suhu adalah fahrenheit.']),
  ],
  '05-sma/01-umum/02-fisika/02-dinamika/02-energi': [
    T([['energi kinetik', 'Ek = ½·m·v²'], ['energi potensial gravitasi', 'Ep = m·g·h'], ['usaha', 'W = F·s'], ['daya', 'P = W / t'], ['energi mekanik', 'Em = Ep + Ek'], ['momentum', 'p = m·v']],
      ['Rumus {a} adalah…'], ['Rumus {b} digunakan untuk menghitung…']),
    P('usaha dan energi', ['Energi tidak dapat diciptakan atau dimusnahkan.', 'Pada benda jatuh bebas tanpa gesekan, energi mekaniknya tetap.', 'Benda diam tidak memiliki energi kinetik.', 'Semakin tinggi benda, semakin besar energi potensialnya.', 'Satuan usaha sama dengan satuan energi, yaitu joule.', '1 watt sama dengan 1 joule per sekon.'],
      ['Energi dapat diciptakan dari ketiadaan.', 'Benda diam memiliki energi kinetik terbesar.', 'Satuan daya adalah joule.', 'Energi potensial tidak bergantung pada ketinggian.', 'Usaha bernilai nol jika gaya searah perpindahan.', '1 watt sama dengan 1 newton per meter.']),
    T([['m = 2 kg, v = 3 m/s → Ek', '9 J'], ['m = 4 kg, v = 5 m/s → Ek', '50 J'], ['m = 1 kg, v = 10 m/s → Ek', '50 J'], ['m = 2 kg, h = 5 m, g = 10 m/s² → Ep', '100 J'], ['m = 3 kg, h = 10 m, g = 10 m/s² → Ep', '300 J'], ['F = 20 N, s = 4 m → W', '80 J'], ['W = 600 J, t = 30 s → P', '20 W'], ['F = 15 N, s = 10 m → W', '150 J']],
      ['Hitung: {a} = …']),
  ],
  '05-sma/01-umum/03-kimia/01-atom/01-struktur-atom': [
    T([['proton', 'partikel bermuatan positif di inti atom'], ['neutron', 'partikel tidak bermuatan di inti atom'], ['elektron', 'partikel bermuatan negatif yang mengelilingi inti']],
      ['{a} adalah…'], ['{b} disebut…']),
    T([['Dalton', 'atom digambarkan seperti bola pejal yang tidak dapat dibagi'], ['Thomson', 'model roti kismis: elektron tersebar dalam bola positif'], ['Rutherford', 'atom memiliki inti kecil bermuatan positif'], ['Bohr', 'elektron beredar pada lintasan (kulit) dengan energi tertentu']],
      ['Teori atom {a} menyatakan…'], ['Teori "{b}" dikemukakan oleh…']),
    T([['¹²₆C', '6 proton, 6 neutron, 6 elektron'], ['²³₁₁Na', '11 proton, 12 neutron, 11 elektron'], ['¹⁶₈O', '8 proton, 8 neutron, 8 elektron'], ['⁴⁰₂₀Ca', '20 proton, 20 neutron, 20 elektron'], ['³⁵₁₇Cl', '17 proton, 18 neutron, 17 elektron'], ['²⁷₁₃Al', '13 proton, 14 neutron, 13 elektron'], ['¹⁴₇N', '7 proton, 7 neutron, 7 elektron'], ['²⁴₁₂Mg', '12 proton, 12 neutron, 12 elektron'], ['³⁹₁₉K', '19 proton, 20 neutron, 19 elektron'], ['⁵⁶₂₆Fe', '26 proton, 30 neutron, 26 elektron'], ['¹⁹₉F', '9 proton, 10 neutron, 9 elektron']],
      ['Atom netral {a} memiliki…']),
    P('struktur atom', ['Konfigurasi elektron Na (nomor atom 11) adalah 2 8 1.', 'Atom Mg (nomor atom 12) memiliki 2 elektron valensi.', 'Ion Na⁺ terbentuk karena atom Na melepas 1 elektron.', 'Ion Cl⁻ terbentuk karena atom Cl menerima 1 elektron.', 'Nomor atom menunjukkan jumlah proton.', 'Nomor massa = jumlah proton + neutron.', 'Isotop memiliki nomor atom sama tetapi nomor massa berbeda.', 'Pada atom netral, jumlah elektron sama dengan jumlah proton.', 'Elektron valensi adalah elektron pada kulit terluar.'],
      ['Konfigurasi elektron Na (nomor atom 11) adalah 2 9.', 'Ion Na⁺ terbentuk karena atom Na menerima 1 elektron.', 'Atom Mg (nomor atom 12) memiliki 4 elektron valensi.', 'Nomor atom menunjukkan jumlah neutron.', 'Nomor massa = jumlah elektron saja.', 'Isotop memiliki nomor atom berbeda.', 'Elektron berada di dalam inti atom.', 'Neutron bermuatan negatif.']),
  ],
  '05-sma/01-umum/03-kimia/02-ikatan/01-ikatan-kimia': [
    T([['NaCl', 'ikatan ion'], ['KBr', 'ikatan ion'], ['MgO', 'ikatan ion'], ['CaCl₂', 'ikatan ion'], ['H₂O', 'ikatan kovalen'], ['CH₄', 'ikatan kovalen'], ['NH₃', 'ikatan kovalen'], ['CO₂', 'ikatan kovalen'], ['Fe (padat)', 'ikatan logam'], ['Cu (padat)', 'ikatan logam']],
      ['Senyawa/zat {a} memiliki…'], ['Contoh zat dengan {b} adalah…']),
    T([['ikatan ion', 'serah-terima elektron antara logam dan nonlogam'], ['ikatan kovalen', 'pemakaian bersama pasangan elektron antar-nonlogam'], ['ikatan logam', 'lautan elektron yang mengikat ion-ion logam'], ['ikatan kovalen koordinasi', 'pasangan elektron bersama yang berasal dari satu atom saja']],
      ['{a} terbentuk melalui…'], ['Ikatan yang terbentuk melalui {b} disebut…']),
    P('ikatan kimia', ['Atom cenderung mencapai konfigurasi elektron gas mulia (kaidah oktet).', 'Senyawa ion umumnya memiliki titik leleh tinggi.', 'Lelehan senyawa ion dapat menghantarkan listrik.', 'Gas mulia sukar bereaksi karena konfigurasinya stabil.', 'Ikatan rangkap tiga terdapat pada molekul N₂.'],
      ['Senyawa ion terbentuk antar-atom gas mulia.', 'Ikatan kovalen terbentuk melalui serah-terima elektron.', 'Gas mulia sangat mudah bereaksi.', 'Molekul H₂ berikatan ion.', 'Padatan logam tidak dapat menghantarkan listrik.']),
  ],
  '05-sma/01-umum/03-kimia/02-ikatan/02-asam-basa': [
    T([['HCl', 'asam kuat'], ['H₂SO₄', 'asam kuat'], ['HNO₃', 'asam kuat'], ['CH₃COOH', 'asam lemah'], ['HF', 'asam lemah'], ['NaOH', 'basa kuat'], ['KOH', 'basa kuat'], ['NH₃ (NH₄OH)', 'basa lemah']],
      ['{a} termasuk…'], ['Contoh {b} adalah…']),
    T([['pH = 1', 'asam'], ['pH = 4', 'asam'], ['pH = 7', 'netral'], ['pH = 9', 'basa'], ['pH = 13', 'basa'], ['[H⁺] = 10⁻³ M', 'asam'], ['[OH⁻] = 10⁻² M (25°C)', 'basa']],
      ['Larutan dengan {a} bersifat…']),
    T([['[H⁺] = 10⁻² M', 'pH = 2'], ['[H⁺] = 10⁻⁵ M', 'pH = 5'], ['[H⁺] = 10⁻⁷ M', 'pH = 7'], ['[OH⁻] = 10⁻³ M (25°C)', 'pH = 11'], ['[OH⁻] = 10⁻¹ M (25°C)', 'pH = 13'], ['[H⁺] = 10⁻⁴ M', 'pH = 4']],
      ['Larutan dengan {a} memiliki…']),
    P('asam dan basa', ['Asam mengubah lakmus biru menjadi merah.', 'Basa mengubah lakmus merah menjadi biru.', 'Menurut Arrhenius, asam menghasilkan ion H⁺ dalam air.', 'Menurut Arrhenius, basa menghasilkan ion OH⁻ dalam air.', 'Reaksi asam dan basa menghasilkan garam dan air.', 'Larutan netral pada 25°C memiliki pH 7.'],
      ['Asam mengubah lakmus merah menjadi biru.', 'Basa menghasilkan ion H⁺ dalam air.', 'pH lebih dari 7 bersifat asam.', 'Reaksi asam dan basa menghasilkan gas oksigen.', 'Larutan netral pada 25°C memiliki pH 1.', 'NaOH adalah asam kuat.']),
  ],
  '05-sma/01-umum/04-biologi/01-sel/01-sel': [
    T([['retikulum endoplasma kasar', 'mengangkut protein yang dibuat ribosom'], ['badan Golgi', 'mengemas dan menyekresikan zat'], ['lisosom', 'mencerna zat dan organel rusak dengan enzim'], ['mitokondria', 'respirasi seluler penghasil ATP'], ['ribosom', 'sintesis protein'], ['nukleus', 'menyimpan materi genetik dan mengatur kegiatan sel'], ['kloroplas', 'fotosintesis'], ['sentriol', 'membantu pembelahan sel hewan']],
      ['Fungsi {a} adalah…'], ['Organel yang berfungsi {b} adalah…']),
    T([['difusi', 'perpindahan zat dari konsentrasi tinggi ke rendah tanpa energi'], ['osmosis', 'perpindahan air melalui membran semipermeabel'], ['transpor aktif', 'perpindahan zat melawan gradien konsentrasi dengan energi ATP'], ['endositosis', 'pemasukan zat besar ke dalam sel dengan membentuk vesikel'], ['eksositosis', 'pengeluaran zat dari sel melalui vesikel']],
      ['{a} adalah…'], ['Proses {b} disebut…']),
    P('sel', ['Sel prokariotik tidak memiliki membran inti.', 'Bakteri termasuk sel prokariotik.', 'Sel eukariotik memiliki membran inti.', 'Mitokondria memiliki DNA sendiri.', 'Membran sel bersifat selektif permeabel.', 'Mitosis menghasilkan dua sel anak identik.'],
      ['Bakteri memiliki membran inti.', 'Sel prokariotik memiliki mitokondria seperti sel hewan.', 'Mitosis menghasilkan empat sel anak haploid.', 'Membran sel bisa dilewati semua zat dengan bebas.', 'Ribosom hanya ada pada sel tumbuhan.', 'Lisosom berfungsi untuk fotosintesis.']),
  ],
  '05-sma/01-umum/04-biologi/01-sel/02-genetika': [
    T([['gen', 'unit pewarisan sifat yang terletak pada kromosom'], ['alel', 'bentuk alternatif dari satu gen'], ['genotipe', 'susunan gen suatu individu'], ['fenotipe', 'sifat yang tampak dari luar'], ['homozigot', 'pasangan alel yang sama (misal AA atau aa)'], ['heterozigot', 'pasangan alel yang berbeda (misal Aa)'], ['mutasi', 'perubahan materi genetik']],
      ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
    T([['Perbandingan fenotipe keturunan Aa × Aa (dominan penuh)', '3 : 1'], ['Perbandingan genotipe keturunan Aa × Aa (AA : Aa : aa)', '1 : 2 : 1'], ['Perbandingan fenotipe keturunan AaBb × AaBb (dominan penuh)', '9 : 3 : 3 : 1'], ['Perbandingan fenotipe keturunan Aa × aa', '1 : 1']],
      ['{a} adalah…']),
    T([['AA × aa', 'semua Aa'], ['AA × AA', 'semua AA'], ['aa × aa', 'semua aa'], ['Aa × aa', 'Aa dan aa'], ['AA × Aa', 'AA dan Aa']],
      ['Genotipe keturunan dari persilangan {a} adalah…']),
    P('genetika', ['Manusia memiliki 46 kromosom di sel tubuhnya.', 'Sel kelamin manusia memiliki 23 kromosom.', 'DNA berbentuk heliks ganda.', 'Mendel disebut Bapak Genetika.', 'Basa adenin berpasangan dengan timin pada DNA.', 'Laki-laki memiliki kromosom kelamin XY.'],
      ['Manusia memiliki 23 kromosom di sel tubuhnya.', 'Adenin berpasangan dengan guanin pada DNA.', 'Perempuan memiliki kromosom kelamin XY.', 'DNA berbentuk rantai tunggal lurus.', 'Darwin disebut Bapak Genetika.', 'Sel kelamin manusia memiliki 46 kromosom.']),
  ],
  '05-sma/01-umum/04-biologi/02-ekologi/01-ekologi': [
    T([['produsen', 'makhluk hidup yang membuat makanan sendiri (tumbuhan hijau)'], ['konsumen tingkat I', 'pemakan produsen (herbivora)'], ['konsumen tingkat II', 'pemakan konsumen tingkat I'], ['dekomposer', 'pengurai sisa makhluk hidup (bakteri dan jamur)'], ['habitat', 'tempat hidup suatu makhluk hidup'], ['populasi', 'kumpulan individu sejenis di suatu tempat'], ['komunitas', 'kumpulan berbagai populasi di suatu tempat'], ['ekosistem', 'hubungan timbal balik makhluk hidup dengan lingkungannya']],
      ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
    T([['lebah dan bunga', 'simbiosis mutualisme'], ['ikan remora dan hiu', 'simbiosis komensalisme'], ['anggrek dan pohon tempatnya menempel', 'simbiosis komensalisme'], ['benalu dan pohon inangnya', 'simbiosis parasitisme'], ['kutu dan kucing', 'simbiosis parasitisme'], ['bakteri Rhizobium dan akar kacang-kacangan', 'simbiosis mutualisme']],
      ['Hubungan {a} adalah…'], ['Contoh {b} adalah…']),
    P('ekologi', ['Energi dalam ekosistem berasal dari Matahari.', 'Energi berkurang di setiap tingkat trofik.', 'Jaring-jaring makanan terdiri atas beberapa rantai makanan.', 'Pengurai mengembalikan zat hara ke tanah.', 'Rantai makanan selalu dimulai dari produsen.'],
      ['Rantai makanan dimulai dari karnivora.', 'Energi bertambah di setiap tingkat trofik.', 'Pengurai adalah tumbuhan hijau.', 'Populasi adalah kumpulan berbagai jenis makhluk hidup.', 'Benalu dan pohon termasuk simbiosis mutualisme.']),
  ],
  '05-sma/01-umum/04-biologi/02-ekologi/02-sistem-tubuh': [
    T([['sistem pencernaan', 'mencerna makanan dan menyerap sari makanan'], ['sistem pernapasan', 'pertukaran oksigen dan karbon dioksida'], ['sistem peredaran darah', 'mengangkut oksigen, sari makanan, dan zat sisa'], ['sistem ekskresi', 'mengeluarkan zat sisa metabolisme'], ['sistem saraf', 'menerima rangsang dan mengatur respons tubuh'], ['sistem hormon (endokrin)', 'mengatur tubuh melalui hormon di dalam darah'], ['sistem kekebalan', 'melindungi tubuh dari kuman penyakit']],
      ['Fungsi {a} adalah…'], ['Sistem organ yang berfungsi {b} adalah…']),
    T([['sel darah merah (eritrosit)', 'mengangkut oksigen'], ['sel darah putih (leukosit)', 'melawan kuman penyakit'], ['keping darah (trombosit)', 'membantu pembekuan darah'], ['plasma darah', 'mengangkut sari makanan dan zat sisa']],
      ['Fungsi {a} adalah…'], ['Komponen darah yang berfungsi {b} adalah…']),
    T([['insulin', 'menurunkan kadar gula darah'], ['adrenalin', 'mempercepat detak jantung saat terkejut atau takut'], ['tiroksin', 'mengatur metabolisme tubuh'], ['hormon pertumbuhan (GH)', 'mengatur pertumbuhan tubuh']],
      ['Fungsi hormon {a} adalah…'], ['Hormon yang berfungsi {b} adalah…']),
  ],

  // ============================ SMK
  '06-smk/02-tkj/01-jaringan-dasar/02-konsep/01-osi-port': [
    T([['Physical', 'lapisan 1'], ['Data Link', 'lapisan 2'], ['Network', 'lapisan 3'], ['Transport', 'lapisan 4'], ['Session', 'lapisan 5'], ['Presentation', 'lapisan 6'], ['Application', 'lapisan 7']],
      ['Lapisan OSI "{a}" adalah…'], ['Nama {b} pada model OSI adalah…']),
    T([['HTTP', '80'], ['HTTPS', '443'], ['FTP (kontrol)', '21'], ['SSH', '22'], ['Telnet', '23'], ['SMTP', '25'], ['DNS', '53'], ['POP3', '110'], ['IMAP', '143'], ['RDP', '3389']],
      ['Port standar layanan {a} adalah…'], ['Port {b} secara standar dipakai oleh…']),
    T([['hub', 'Physical'], ['switch', 'Data Link'], ['router', 'Network'], ['alamat MAC', 'Data Link'], ['alamat IP', 'Network'], ['TCP dan UDP', 'Transport']],
      ['{a} bekerja di lapisan OSI…']),
  ],
  '06-smk/03-rpl/01-logika-pemrograman/01-dasar/01-konsep': [
    T([['variabel', 'tempat menyimpan data yang nilainya bisa berubah'], ['konstanta', 'nilai yang tidak berubah selama program berjalan'], ['percabangan (if)', 'memilih perintah berdasarkan kondisi'], ['perulangan (loop)', 'menjalankan perintah berulang kali'], ['fungsi', 'kumpulan perintah bernama yang bisa dipanggil ulang'], ['array', 'kumpulan data sejenis dalam satu nama dengan indeks'], ['algoritma', 'langkah-langkah logis untuk menyelesaikan masalah']],
      ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
    T([['5', 'integer'], ['3.14', 'float'], ['"halo"', 'string'], ['true', 'boolean'], ['-20', 'integer'], ['0.5', 'float'], ['"123"', 'string'], ['false', 'boolean']],
      ['Nilai {a} bertipe data…']),
    T([['true AND false', 'false'], ['true OR false', 'true'], ['NOT true', 'false'], ['false OR false', 'false'], ['true AND true', 'true'], ['NOT false', 'true'], ['5 > 3', 'true'], ['2 == 3', 'false'], ['4 != 4', 'false'], ['7 >= 7', 'true']],
      ['Hasil ekspresi logika {a} adalah…']),
    T([['10 % 3 (sisa bagi)', '1'], ['17 % 5 (sisa bagi)', '2'], ['20 % 4 (sisa bagi)', '0'], ['7 // 2 (bagi bulat)', '3'], ['9 // 4 (bagi bulat)', '2'], ['2 + 3 * 4', '14'], ['(2 + 3) * 4', '20'], ['10 - 2 * 3', '4']],
      ['Hasil operasi {a} adalah…']),
  ],
  '06-smk/04-akuntansi/01-akuntansi-dasar/01-dasar/02-debit-kredit': [
    T([['kas', 'aset (harta)'], ['piutang usaha', 'aset (harta)'], ['peralatan', 'aset (harta)'], ['perlengkapan', 'aset (harta)'], ['utang usaha', 'liabilitas (kewajiban)'], ['utang bank', 'liabilitas (kewajiban)'], ['modal pemilik', 'ekuitas (modal)'], ['pendapatan jasa', 'pendapatan'], ['beban gaji', 'beban'], ['beban sewa', 'beban']],
      ['Akun {a} termasuk kelompok…'], ['Contoh akun {b} adalah…']),
    T([['aset bertambah', 'debit'], ['aset berkurang', 'kredit'], ['liabilitas bertambah', 'kredit'], ['liabilitas berkurang', 'debit'], ['modal bertambah', 'kredit'], ['modal berkurang', 'debit'], ['pendapatan bertambah', 'kredit'], ['beban bertambah', 'debit']],
      ['Jika {a}, akun itu dicatat di sisi…']),
    T([['membeli peralatan secara tunai', 'Peralatan (D), Kas (K)'], ['menerima pendapatan jasa tunai', 'Kas (D), Pendapatan Jasa (K)'], ['membayar gaji karyawan', 'Beban Gaji (D), Kas (K)'], ['pemilik menyetor modal tunai', 'Kas (D), Modal (K)'], ['membeli perlengkapan secara kredit', 'Perlengkapan (D), Utang Usaha (K)'], ['membayar utang usaha', 'Utang Usaha (D), Kas (K)']],
      ['Jurnal untuk transaksi "{a}" adalah…']),
  ],
  '06-smk/05-otomotif/01-teknik-dasar/01-dasar/01-mesin': [
    T([['langkah hisap', 'campuran udara dan bahan bakar masuk ke silinder'], ['langkah kompresi', 'campuran dipadatkan oleh piston'], ['langkah usaha (kerja)', 'campuran terbakar dan mendorong piston ke bawah'], ['langkah buang', 'gas sisa pembakaran dikeluarkan']],
      ['Pada mesin 4 tak, {a} adalah saat…'], ['Langkah ketika {b} disebut…']),
    T([['busi', 'memercikkan api untuk membakar campuran di mesin bensin'], ['piston', 'bergerak naik-turun di dalam silinder'], ['poros engkol (crankshaft)', 'mengubah gerak naik-turun menjadi gerak putar'], ['karburator', 'mencampur udara dan bahan bakar'], ['radiator', 'mendinginkan air pendingin mesin'], ['aki', 'menyimpan energi listrik'], ['oli mesin', 'melumasi komponen mesin agar tidak aus'], ['katup (klep)', 'membuka dan menutup saluran masuk dan buang']],
      ['Fungsi {a} adalah…'], ['Komponen yang berfungsi {b} adalah…']),
    P('mesin kendaraan', ['Mesin diesel tidak memakai busi.', 'Mesin diesel menyalakan bahan bakar dengan udara bertekanan dan bersuhu tinggi.', 'Mesin 4 tak menyelesaikan satu siklus dalam dua putaran poros engkol.', 'Mesin 2 tak menyelesaikan satu siklus dalam satu putaran poros engkol.', 'Oli harus diganti secara berkala.'],
      ['Mesin diesel memakai busi untuk pembakaran.', 'Mesin 4 tak menyelesaikan satu siklus dalam satu putaran poros engkol.', 'Oli mesin tidak perlu diganti.', 'Radiator berfungsi memercikkan api.', 'Aki berfungsi mendinginkan mesin.']),
  ],
  '06-smk/06-tata-boga/01-dasar-boga/01-dapur/01-teknik-higiene': [
    T([['merebus (boiling)', 'memasak dalam air mendidih'], ['mengukus (steaming)', 'memasak dengan uap air panas'], ['menggoreng (deep frying)', 'memasak dalam minyak banyak hingga bahan terendam'], ['menumis (sautéing)', 'memasak dengan sedikit minyak sambil diaduk'], ['memanggang (baking)', 'memasak dengan udara panas di dalam oven'], ['membakar (grilling)', 'memasak di atas sumber panas langsung'], ['blanching', 'merebus sebentar lalu langsung didinginkan di air es']],
      ['Teknik {a} adalah…'], ['Teknik {b} disebut…']),
    P('higiene dan sanitasi dapur', ['Cuci tangan dengan sabun sebelum mengolah makanan.', 'Talenan untuk daging mentah dipisah dari talenan sayur siap makan.', 'Makanan matang disimpan dalam keadaan tertutup.', 'Rambut diikat dan memakai penutup kepala saat memasak.', 'Bakteri berkembang cepat pada suhu 5–60°C (zona bahaya).', 'Bahan yang masuk lebih dulu dipakai lebih dulu (FIFO).'],
      ['Satu talenan boleh dipakai untuk daging mentah lalu langsung untuk buah tanpa dicuci.', 'Makanan matang boleh dibiarkan terbuka seharian.', 'Juru masak boleh bekerja saat sedang diare.', 'Suhu 5–60°C adalah suhu paling aman menyimpan makanan lama.', 'Memasak tidak perlu cuci tangan jika memakai celemek.', 'Bahan terbaru selalu dipakai lebih dulu.']),
  ],

  // ============================ KULIAH
  '07-kuliah/01-dasar-umum/02-statistika/01-deskriptif/02-metode-penelitian': [
    T([['populasi', 'seluruh objek yang menjadi sasaran penelitian'], ['sampel', 'sebagian dari populasi yang diteliti'], ['variabel bebas (independen)', 'variabel yang memengaruhi'], ['variabel terikat (dependen)', 'variabel yang dipengaruhi'], ['hipotesis', 'dugaan sementara yang akan diuji'], ['validitas', 'ketepatan alat ukur mengukur yang seharusnya diukur'], ['reliabilitas', 'konsistensi hasil pengukuran bila diulang']],
      ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
    T([['jenis kelamin', 'skala nominal'], ['golongan darah', 'skala nominal'], ['peringkat juara kelas', 'skala ordinal'], ['tingkat pendidikan (SD, SMP, SMA)', 'skala ordinal'], ['suhu dalam °C', 'skala interval'], ['tahun kalender', 'skala interval'], ['berat badan', 'skala rasio'], ['pendapatan bulanan', 'skala rasio']],
      ['Data "{a}" diukur dengan…'], ['Contoh data yang diukur dengan {b} adalah…']),
    T([['simple random sampling', 'setiap anggota populasi punya peluang sama untuk terpilih'], ['stratified sampling', 'populasi dibagi menjadi lapisan, lalu diambil dari tiap lapisan'], ['cluster sampling', 'yang dipilih acak adalah kelompok/wilayah'], ['purposive sampling', 'sampel dipilih berdasarkan kriteria tertentu'], ['systematic sampling', 'sampel diambil setiap urutan ke-k']],
      ['Teknik {a} adalah…'], ['Teknik sampling di mana {b} disebut…']),
  ],

  // ============================ DEWASA
  '08-dewasa/01-keterampilan-hidup/01-literasi-keuangan/01-mengatur-uang/03-aman-finansial': [
    T([['dana darurat', 'tabungan untuk kejadian tak terduga, idealnya 3–6 bulan pengeluaran'], ['asuransi', 'perlindungan risiko dengan membayar premi'], ['investasi', 'menanamkan uang agar nilainya bertambah di masa depan'], ['inflasi', 'kenaikan harga yang membuat nilai uang turun'], ['diversifikasi', 'menyebar investasi ke beberapa jenis aset'], ['bunga majemuk', 'bunga yang dihitung dari pokok ditambah bunga sebelumnya']],
      ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
    T([['OJK (Otoritas Jasa Keuangan)', 'mengawasi lembaga jasa keuangan dan memberi izin usaha'], ['LPS (Lembaga Penjamin Simpanan)', 'menjamin simpanan nasabah bank'], ['Bank Indonesia', 'bank sentral yang menjaga nilai rupiah'], ['BPJS Kesehatan', 'jaminan kesehatan nasional']],
      ['Peran {a} adalah…'], ['Lembaga yang berperan {b} adalah…']),
    P('aman finansial', ['Investasi yang menjanjikan untung tetap sangat tinggi tanpa risiko patut dicurigai sebagai penipuan.', 'Cek izin pinjaman online dan investasi di situs resmi OJK.', 'Jangan membagikan kode OTP kepada siapa pun.', 'Dana darurat sebaiknya mudah dicairkan.', 'Semakin tinggi potensi imbal hasil, umumnya semakin tinggi risikonya.', 'Cicilan utang sebaiknya tidak melebihi sekitar sepertiga penghasilan.'],
      ['Investasi dengan untung 10% per hari pasti aman.', 'Kode OTP boleh diberikan ke petugas yang menelepon.', 'Pinjaman online ilegal aman karena prosesnya cepat.', 'Dana darurat sebaiknya disimpan di aset yang sulit dicairkan.', 'Investasi tanpa risiko pasti memberi untung besar.', 'Meminjam untuk menutup utang lain adalah cara aman keluar dari utang.']),
  ],
  '08-dewasa/01-keterampilan-hidup/02-literasi-digital/01-aman/01-keamanan': [
    T([['phishing', 'penipuan berupa pesan/situs palsu untuk mencuri data login'], ['malware', 'program jahat yang merusak atau mencuri data'], ['ransomware', 'program jahat yang mengunci data lalu meminta tebusan'], ['autentikasi dua faktor (2FA)', 'verifikasi tambahan selain kata sandi'], ['hoaks', 'informasi palsu yang sengaja disebarkan'], ['social engineering', 'manipulasi psikologis agar korban memberikan data rahasia'], ['jejak digital', 'rekam aktivitas kita di internet yang sulit dihapus']],
      ['{a} adalah…'], ['Istilah untuk {b} adalah…']),
    T([['Bu4h!Mangga#2024', 'kuat'], ['T3rbang_Ke-Bulan!', 'kuat'], ['123456', 'lemah'], ['password', 'lemah'], ['tanggallahir1990', 'lemah'], ['qwerty', 'lemah']],
      ['Kata sandi "{a}" termasuk…']),
    P('keamanan digital', ['Gunakan kata sandi berbeda untuk setiap akun penting.', 'Aktifkan autentikasi dua faktor.', 'Perbarui aplikasi dan sistem operasi secara berkala.', 'Periksa alamat situs sebelum memasukkan kata sandi.', 'Cek kebenaran berita dari beberapa sumber tepercaya sebelum membagikannya.', 'Jangan memasang aplikasi dari sumber yang tidak jelas.'],
      ['Memakai satu kata sandi untuk semua akun itu aman.', 'Tautan hadiah dari nomor tak dikenal pasti aman diklik.', 'Kode OTP boleh dibagikan ke teman dekat.', 'Wi-Fi publik aman untuk membuka mobile banking tanpa perlindungan.', 'Berita viral pasti benar.', 'Pembaruan aplikasi sebaiknya selalu ditunda selamanya.']),
  ],
  '08-dewasa/01-keterampilan-hidup/03-dunia-kerja/01-kerja/01-melamar': [
    T([['CV (curriculum vitae)', 'ringkasan data diri, pendidikan, pengalaman, dan keterampilan'], ['surat lamaran', 'surat yang menyatakan minat melamar posisi tertentu'], ['portofolio', 'kumpulan contoh hasil karya'], ['surat referensi', 'surat rekomendasi dari atasan atau dosen'], ['wawancara kerja', 'tanya jawab untuk menilai kecocokan pelamar'], ['psikotes', 'tes untuk mengukur kemampuan berpikir dan kepribadian']],
      ['{a} adalah…'], ['Dokumen/tahap yang berupa {b} adalah…']),
    T([['Situation', 'situasi atau latar belakang masalah'], ['Task', 'tugas atau tanggung jawabmu'], ['Action', 'tindakan yang kamu lakukan'], ['Result', 'hasil dari tindakanmu']],
      ['Dalam metode STAR, "{a}" berarti…'], ['Dalam metode STAR, {b} disebut…']),
    SIKAP_KERJA(),
  ],
};

function SIKAP_KERJA() {
  return P('melamar kerja', ['Sesuaikan CV dengan lowongan yang dilamar.', 'Datang wawancara 10–15 menit lebih awal.', 'Pelajari profil perusahaan sebelum wawancara.', 'Jawab pertanyaan wawancara dengan jujur dan disertai contoh.', 'Lowongan yang meminta biaya pendaftaran patut dicurigai sebagai penipuan.', 'Kirim ucapan terima kasih setelah wawancara.'],
    ['Melebih-lebihkan pengalaman di CV dengan data palsu itu wajar.', 'Datang terlambat ke wawancara tidak masalah.', 'Lowongan resmi biasanya meminta transfer uang pendaftaran.', 'Menjelekkan atasan lama saat wawancara memberi kesan baik.', 'Satu CV yang sama tanpa diubah pasti cocok untuk semua lowongan.', 'Tidak perlu tahu apa pun tentang perusahaan sebelum wawancara.']);
}
