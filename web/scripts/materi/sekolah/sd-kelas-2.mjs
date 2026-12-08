// SD KELAS 2 (Fase A Kurikulum Merdeka, lanjutan) — Semester 1 & 2.
// Ditulis sendiri mengikuti Capaian Pembelajaran; bahasa sederhana untuk anak 7–8 tahun.
import { bankDasar, permainanSD, t, c, d, tp, kt, kl, hb, nt, P, T, SIKAP } from './_alat.mjs';

// ===================================================================== BAHASA INDONESIA
const SINONIM = [['pandai', 'pintar'], ['senang', 'gembira'], ['indah', 'cantik'], ['sulit', 'sukar'], ['cepat', 'lekas'], ['sedih', 'duka'], ['melihat', 'memandang'], ['berbicara', 'berkata'], ['bohong', 'dusta'], ['awal', 'mula'], ['hadiah', 'kado'], ['baju', 'pakaian'], ['rumah', 'tempat tinggal'], ['murid', 'siswa'], ['ibu', 'bunda'], ['ayah', 'bapak']];
const ANTONIM = [['besar', 'kecil'], ['tinggi', 'pendek'], ['panas', 'dingin'], ['siang', 'malam'], ['naik', 'turun'], ['masuk', 'keluar'], ['buka', 'tutup'], ['senang', 'sedih'], ['cepat', 'lambat'], ['tebal', 'tipis'], ['berat', 'ringan'], ['kaya', 'miskin'], ['atas', 'bawah'], ['datang', 'pergi'], ['bersih', 'kotor'], ['basah', 'kering'], ['terang', 'gelap']];
const KATA_JENIS = [['meja', 'kata benda'], ['buku', 'kata benda'], ['sepeda', 'kata benda'], ['pohon', 'kata benda'], ['sendok', 'kata benda'], ['jendela', 'kata benda'], ['bola', 'kata benda'], ['makan', 'kata kerja'], ['berlari', 'kata kerja'], ['menulis', 'kata kerja'], ['membaca', 'kata kerja'], ['menyapu', 'kata kerja'], ['bernyanyi', 'kata kerja'], ['melompat', 'kata kerja'], ['merah', 'kata sifat'], ['tinggi', 'kata sifat'], ['manis', 'kata sifat'], ['rajin', 'kata sifat'], ['bersih', 'kata sifat'], ['dingin', 'kata sifat']];
const KALIMAT_SPO = [['Ibu memasak sayur.', 'Ibu', 'memasak', 'sayur'], ['Adik minum susu.', 'Adik', 'minum', 'susu'], ['Ayah membaca koran.', 'Ayah', 'membaca', 'koran'], ['Rina menyiram bunga.', 'Rina', 'menyiram', 'bunga'], ['Kakak menulis surat.', 'Kakak', 'menulis', 'surat'], ['Pak tani menanam padi.', 'Pak tani', 'menanam', 'padi'], ['Kucing mengejar tikus.', 'Kucing', 'mengejar', 'tikus'], ['Budi menendang bola.', 'Budi', 'menendang', 'bola'], ['Nenek menjahit baju.', 'Nenek', 'menjahit', 'baju'], ['Guru menulis soal.', 'Guru', 'menulis', 'soal']];

const bahasaIndonesia = {
  id: 'bahasa-indonesia', nama: 'Bahasa Indonesia', ikon: '📖', warna: '#ef4444', ket: 'Membaca lancar, kosakata, kalimat, puisi, dan cerita',
  bab: [
    { s: 1, id: 'membaca-lancar', nama: 'Membaca Lancar', ikon: '🗣️', pelajaran: [
      { id: 'membaca-nyaring', judul: 'Membaca Nyaring dan Intonasi', ikon: '📢', ringkasan: 'Membaca dengan suara jelas dan nada yang sesuai tanda baca.',
        bisa: ['Membaca kalimat dengan lafal yang jelas', 'Menyesuaikan nada dengan tanda titik, tanya, dan seru'],
        langkah: [t('Membaca nyaring artinya membaca dengan suara keras dan jelas agar didengar orang lain. Perhatikan tanda baca agar nadanya tepat.', 'Membaca nyaring'),
          d('Nada mengikuti tanda baca', ['Tanda titik (.) → nada turun di akhir', 'Tanda tanya (?) → nada naik di akhir', 'Tanda seru (!) → nada tinggi dan tegas', 'Tanda koma (,) → berhenti sebentar']),
          c('Coba baca', 'Hari ini cerah.\nApakah kamu sudah sarapan?\nAyo berangkat sekarang!'), tp('Baca dengan posisi duduk tegak, buku tidak terlalu dekat dengan mata.')],
        soal: [['Saat membaca kalimat tanya, nada di akhir kalimat…', 'naik', 'turun', 'datar dan pelan', 'berbisik'], ['Saat bertemu tanda koma, kita…', 'berhenti sebentar', 'berhenti lama sekali', 'berteriak', 'melompati kalimat']],
        resep: [{ jenis: 'baca-kalimat' },
          T([['.', 'nada turun di akhir kalimat'], ['?', 'nada naik di akhir kalimat'], ['!', 'nada tinggi dan tegas'], [',', 'berhenti sebentar lalu lanjut']], ['Saat membaca, tanda "{a}" berarti…'], ['Tanda baca yang berarti {b} adalah…']),
          P('membaca nyaring', ['Membaca nyaring berarti membaca dengan suara keras dan jelas.', 'Kalimat tanya dibaca dengan nada naik.', 'Duduk tegak saat membaca itu baik.', 'Jarak mata dan buku sekitar 30 cm.', 'Lafal harus jelas agar pendengar paham.'], ['Membaca nyaring dilakukan dengan berbisik.', 'Kalimat tanya dibaca dengan nada turun.', 'Membaca sambil berbaring di tempat gelap itu baik.', 'Tanda koma tidak perlu diperhatikan.', 'Buku sebaiknya ditempelkan ke mata.'])] },
      { id: 'jenis-kata', judul: 'Kata Benda, Kata Kerja, Kata Sifat', ikon: '🔤', ringkasan: 'Kata benda = nama benda, kata kerja = kegiatan, kata sifat = keadaan.',
        bisa: ['Membedakan kata benda, kata kerja, dan kata sifat', 'Menemukan jenis kata dalam kalimat'],
        langkah: [d('Jenis kata', ['🪑 Kata benda: nama benda, orang, hewan, tempat (meja, ibu, kucing, pasar)', '🏃 Kata kerja: kegiatan atau perbuatan (makan, berlari, menulis)', '🌈 Kata sifat: keadaan atau sifat (merah, tinggi, rajin)']),
          c('Dalam kalimat', 'Kucing (benda) itu berlari (kerja) dengan cepat (sifat).')],
        soal: [['Kata "menyapu" termasuk…', 'kata kerja', 'kata benda', 'kata sifat', 'kata tanya']],
        resep: [T(KATA_JENIS, ['Kata "{a}" termasuk…', 'Jenis kata "{a}" adalah…'], ['Contoh {b} adalah…'])] },
    ] },
    { s: 1, id: 'kosakata', nama: 'Kaya Kosakata', ikon: '📚', pelajaran: [
      { id: 'sinonim', judul: 'Persamaan Kata (Sinonim)', ikon: '🟰', ringkasan: 'Sinonim adalah kata yang artinya sama atau mirip.',
        bisa: ['Menyebutkan persamaan kata', 'Mengganti kata dengan sinonimnya dalam kalimat'],
        langkah: [t('Sinonim adalah kata-kata yang artinya sama atau hampir sama.', 'Apa itu sinonim?'), d('Contoh sinonim', SINONIM.slice(0, 8).map(([a, b]) => `${a} = ${b}`)), c('Dalam kalimat', 'Dina anak yang pandai. → Dina anak yang pintar.')],
        soal: [['Sinonim kata "senang" adalah…', 'gembira', 'sedih', 'marah', 'takut']],
        resep: [T(SINONIM, ['Persamaan kata "{a}" adalah…', 'Kata yang artinya sama dengan "{a}" adalah…'], ['Persamaan kata "{b}" adalah…'])] },
      { id: 'antonim', judul: 'Lawan Kata (Antonim)', ikon: '↔️', ringkasan: 'Antonim adalah kata yang artinya berlawanan.',
        bisa: ['Menyebutkan lawan kata', 'Memakai lawan kata dalam kalimat'],
        langkah: [t('Antonim adalah kata-kata yang artinya berlawanan.', 'Apa itu antonim?'), d('Contoh antonim', ANTONIM.slice(0, 8).map(([a, b]) => `${a} ↔ ${b}`)), c('Dalam kalimat', 'Gajah itu besar, semut itu kecil.')],
        soal: [['Lawan kata "naik" adalah…', 'turun', 'tinggi', 'atas', 'lari']],
        resep: [T(ANTONIM, ['Lawan kata "{a}" adalah…', 'Antonim dari "{a}" adalah…'], ['Lawan kata "{b}" adalah…'])] },
    ] },
    { s: 1, id: 'kalimat-sederhana', nama: 'Kalimat Sederhana', ikon: '💬', pelajaran: [
      { id: 'pelaku-kegiatan', judul: 'Siapa dan Melakukan Apa?', ikon: '🧑‍🍳', ringkasan: 'Kalimat sederhana memiliki pelaku (subjek), kegiatan (predikat), dan sering juga objek.',
        bisa: ['Menemukan pelaku, kegiatan, dan benda dalam kalimat', 'Menyusun kalimat sederhana'],
        langkah: [t('Kalimat sederhana biasanya menjawab: siapa? melakukan apa? apa yang dikenai?', 'Bagian kalimat'), c('Contoh', 'Ibu (siapa) memasak (melakukan apa) sayur (apa).'), tp('Kalimat yang lengkap minimal punya pelaku dan kegiatan, misalnya "Adik tidur."')],
        soal: [['Dalam kalimat "Ayah mencuci mobil.", siapa pelakunya?', 'Ayah', 'mencuci', 'mobil', 'Ibu']],
        resep: [T(KALIMAT_SPO.map(([k, s]) => [k, s]), ['Dalam kalimat "{a}", siapa pelakunya?']), T(KALIMAT_SPO.map(([k, , p]) => [k, p]), ['Dalam kalimat "{a}", apa kegiatannya?']), T(KALIMAT_SPO.map(([k, , , o]) => [k, o]), ['Dalam kalimat "{a}", benda apa yang dikenai kegiatan?'])] },
      { id: 'kata-tanya', judul: 'Kata Tanya', ikon: '❓', ringkasan: 'Apa, siapa, di mana, kapan, mengapa, bagaimana, dan berapa.',
        bisa: ['Memilih kata tanya yang tepat', 'Membuat kalimat tanya'],
        langkah: [d('Kata tanya dan gunanya', ['Siapa → menanyakan orang', 'Apa → menanyakan benda atau hal', 'Di mana → menanyakan tempat', 'Kapan → menanyakan waktu', 'Mengapa → menanyakan alasan', 'Bagaimana → menanyakan cara atau keadaan', 'Berapa → menanyakan jumlah'])],
        soal: [['Kata tanya untuk menanyakan tempat adalah…', 'di mana', 'kapan', 'siapa', 'berapa']],
        resep: [T([['Siapa', 'orang'], ['Di mana', 'tempat'], ['Kapan', 'waktu'], ['Mengapa', 'alasan'], ['Bagaimana', 'cara atau keadaan'], ['Berapa', 'jumlah']], ['Kata tanya "{a}" dipakai untuk menanyakan…'], ['Kata tanya untuk menanyakan {b} adalah…']),
          T([['Di mana rumahmu?', 'tempat'], ['Kapan kamu berulang tahun?', 'waktu'], ['Berapa umurmu?', 'jumlah'], ['Mengapa kamu terlambat?', 'alasan'], ['Bagaimana cara membuat layang-layang?', 'cara'], ['Siapa nama gurumu?', 'orang'], ['Di mana kamu bersekolah?', 'tempat'], ['Kapan kita libur?', 'waktu'], ['Berapa kakimu?', 'jumlah'], ['Mengapa daun berwarna hijau?', 'alasan']], ['Kalimat "{a}" menanyakan…'])] },
    ] },
    { s: 2, id: 'menulis-rapi', nama: 'Menulis dengan Benar', ikon: '✍️', pelajaran: [
      { id: 'huruf-kapital', judul: 'Huruf Kapital untuk Nama', ikon: '🔠', ringkasan: 'Huruf kapital dipakai di awal kalimat dan nama orang, tempat, hari, bulan, dan Tuhan.',
        bisa: ['Menulis nama orang, tempat, hari, dan bulan dengan huruf kapital'],
        langkah: [d('Huruf kapital dipakai untuk', ['Awal kalimat', 'Nama orang: Siti, Budi', 'Nama kota dan negara: Medan, Indonesia', 'Nama hari: Senin', 'Nama bulan: Januari', 'Nama sungai, gunung, pulau: Sungai Musi, Pulau Bali']), c('Benar ✅', 'Pada hari Minggu, Rani pergi ke Bogor.')],
        soal: [['Penulisan yang benar adalah…', 'Kota Surabaya', 'kota surabaya', 'Kota surabaya', 'kOTA sURABAYA']],
        resep: [T([['siti pergi ke pasar.', 'Siti pergi ke pasar.'], ['kami tinggal di bandung.', 'Kami tinggal di Bandung.'], ['hari ini hari rabu.', 'Hari ini hari Rabu.'], ['aku lahir bulan mei.', 'Aku lahir bulan Mei.'], ['paman tinggal di pulau lombok.', 'Paman tinggal di Pulau Lombok.'], ['budi dan andi bermain bola.', 'Budi dan Andi bermain bola.'], ['sungai musi ada di palembang.', 'Sungai Musi ada di Palembang.'], ['kemarin hari jumat.', 'Kemarin hari Jumat.']], ['Perbaikan penulisan "{a}" yang benar adalah…']),
          P('huruf kapital', ['Nama hari ditulis dengan huruf kapital di awal.', 'Nama bulan ditulis dengan huruf kapital di awal.', 'Nama kota ditulis dengan huruf kapital di awal.', 'Awal kalimat memakai huruf kapital.', 'Nama orang memakai huruf kapital di awal.', 'Nama pulau memakai huruf kapital di awal.'], ['Nama bulan ditulis dengan huruf kecil semua.', 'Nama kota boleh ditulis huruf kecil.', 'Awal kalimat memakai huruf kecil.', 'Huruf kapital hanya untuk akhir kalimat.', 'Nama orang ditulis huruf kecil semua.', 'Nama hari tidak perlu huruf kapital.'])] },
      { id: 'tanda-koma', judul: 'Tanda Koma untuk Perincian', ikon: '✒️', ringkasan: 'Tanda koma (,) memisahkan benda yang disebutkan satu per satu.',
        bisa: ['Memakai tanda koma untuk memerinci benda'],
        langkah: [t('Jika menyebutkan beberapa benda berurutan, pisahkan dengan koma. Sebelum benda terakhir pakai kata "dan".', 'Koma perincian'), c('Contoh', 'Ibu membeli bayam, wortel, dan tomat.\nDi kelas ada meja, kursi, dan papan tulis.')],
        soal: [['Penulisan yang benar adalah…', 'Aku suka apel, jeruk, dan pisang.', 'Aku suka apel jeruk dan pisang.', 'Aku suka, apel jeruk dan pisang.', 'Aku, suka apel, jeruk, dan, pisang.']],
        resep: [T([['Di tasku ada buku pensil dan penghapus.', 'Di tasku ada buku, pensil, dan penghapus.'], ['Rina membeli gula telur dan tepung.', 'Rina membeli gula, telur, dan tepung.'], ['Hewan di kebun ada ayam bebek dan kambing.', 'Hewan di kebun ada ayam, bebek, dan kambing.'], ['Warna pelangi ada merah kuning dan hijau.', 'Warna pelangi ada merah, kuning, dan hijau.'], ['Ayah menanam cabai tomat dan terong.', 'Ayah menanam cabai, tomat, dan terong.'], ['Aku punya kakak adik dan sepupu.', 'Aku punya kakak, adik, dan sepupu.']], ['Penulisan yang benar untuk "{a}" adalah…']),
          P('tanda koma', ['Koma dipakai untuk memisahkan perincian benda.', 'Sebelum benda terakhir biasanya ditulis kata "dan".', 'Saat membaca, berhenti sebentar di tanda koma.', 'Koma ditulis menempel pada kata sebelumnya.'], ['Koma dipakai di akhir kalimat berita.', 'Koma ditulis sebelum setiap kata dalam kalimat.', 'Saat membaca, tanda koma dilewati tanpa berhenti.', 'Koma dipakai untuk mengakhiri kalimat tanya.'])] },
    ] },
    { s: 2, id: 'puisi', nama: 'Puisi Anak', ikon: '🎵', pelajaran: [
      { id: 'puisi-anak', judul: 'Membaca Puisi', ikon: '📜', ringkasan: 'Puisi terdiri atas bait dan baris; kata di akhir baris sering berbunyi sama (rima).',
        bisa: ['Menyebutkan bait dan baris puisi', 'Menemukan rima', 'Membaca puisi dengan ekspresi'],
        langkah: [c('Puisi "Pelangi"', 'Pelangi di langit biru,\nwarnamu indah selalu.\nMerah kuning hijau ungu,\nmembuat hatiku tak pilu.\n\nSetelah hujan reda,\nkau datang menyapa.\nAku tersenyum gembira,\nbersama teman semua.'),
          d('Bagian puisi', ['Baris: satu deret kalimat dalam puisi', 'Bait: kumpulan beberapa baris', 'Rima: persamaan bunyi di akhir baris (biru – selalu – ungu – pilu)']), tp('Baca puisi dengan perasaan: suara jelas, ekspresi wajah sesuai isi.')],
        soal: [['Puisi "Pelangi" terdiri atas berapa bait?', '2', '4', '8', '1'], ['Satu bait puisi "Pelangi" terdiri atas berapa baris?', '4', '2', '8', '6']],
        resep: [T([['Berapa bait puisi "Pelangi"?', '2 bait'], ['Berapa baris dalam satu bait?', '4 baris'], ['Berapa baris seluruh puisi?', '8 baris'], ['Kapan pelangi datang menurut puisi?', 'setelah hujan reda'], ['Apa perasaan penulis?', 'gembira'], ['Di mana pelangi berada?', 'di langit biru'], ['Warna apa yang disebut di baris ketiga?', 'merah kuning hijau ungu']], ['Puisi "Pelangi": {a}']),
          T([['baris', 'satu deret kalimat dalam puisi'], ['bait', 'kumpulan beberapa baris puisi'], ['rima', 'persamaan bunyi di akhir baris'], ['judul', 'nama atau kepala puisi'], ['penyair', 'orang yang menulis puisi']], ['Dalam puisi, "{a}" adalah…'], ['Dalam puisi, {b} disebut…']),
          T([['biru', 'selalu'], ['reda', 'menyapa'], ['ungu', 'pilu'], ['gembira', 'semua']], ['Dalam puisi "Pelangi", kata yang berima dengan "{a}" adalah…'])] },
    ] },
    { s: 2, id: 'dongeng', nama: 'Dongeng dan Fabel', ikon: '🦊', pelajaran: [
      { id: 'kancil-buaya', judul: 'Fabel: Kancil dan Buaya', ikon: '🦌', ringkasan: 'Fabel adalah cerita dengan tokoh hewan yang berperilaku seperti manusia.',
        bisa: ['Menceritakan kembali isi fabel', 'Menyebutkan tokoh, tempat, dan pesan cerita'],
        langkah: [t('Fabel adalah cerita yang tokohnya hewan, tetapi bisa berbicara dan berpikir seperti manusia.', 'Apa itu fabel?'),
          kl('Kancil ingin menyeberangi sungai untuk makan mentimun di seberang.', '🦌'), kl('Di sungai ada banyak buaya yang lapar.', '🐊'), kl('Kancil berkata, "Raja memerintahkan aku menghitung kalian. Berbarislah!"', '👑'), kl('Para buaya berbaris dari tepi ke tepi sungai.', '🐊🐊🐊'), kl('Kancil melompat di punggung buaya sambil berhitung, "Satu, dua, tiga…" sampai di seberang.', '🦘'), kl('Buaya baru sadar telah ditipu, tetapi kancil sudah pergi.', '😮'),
          t('Kancil cerdik, tetapi menipu itu tidak baik. Kecerdikan sebaiknya dipakai untuk kebaikan.', 'Pesan')],
        soal: [['Tokoh fabel "Kancil dan Buaya" adalah…', 'kancil dan buaya', 'kucing dan anjing', 'semut dan gajah', 'ayam dan bebek'], ['Bagaimana cara kancil menyeberang sungai?', 'melompat di punggung buaya', 'naik perahu', 'berenang sendiri', 'terbang']],
        resep: [T([['Siapa tokoh yang cerdik?', 'kancil'], ['Apa yang ingin dimakan kancil?', 'mentimun'], ['Di mana cerita terjadi?', 'di tepi sungai'], ['Siapa yang disuruh berbaris?', 'para buaya'], ['Apa alasan palsu kancil?', 'disuruh raja menghitung buaya'], ['Bagaimana kancil sampai di seberang?', 'melompati punggung buaya'], ['Apa jenis cerita ini?', 'fabel']], ['Fabel "Kancil dan Buaya": {a}']),
          P('fabel "Kancil dan Buaya"', ['Kancil ingin ke seberang sungai.', 'Buaya-buaya sedang lapar.', 'Kancil berpura-pura disuruh raja.', 'Kancil melompati punggung buaya.', 'Tokoh fabel adalah hewan.', 'Kancil sampai di seberang dengan selamat.'], ['Kancil menyeberang dengan perahu.', 'Buaya-buaya sedang kenyang dan tidur.', 'Kancil dimakan buaya.', 'Tokoh fabel ini adalah manusia.', 'Kancil ingin makan daging.', 'Buaya membantu kancil dengan tulus.'])] },
      { id: 'pesan-moral', judul: 'Pesan dalam Cerita', ikon: '💡', ringkasan: 'Setiap cerita punya pesan baik yang bisa kita tiru.',
        bisa: ['Menemukan pesan moral cerita', 'Meniru sifat baik tokoh'],
        langkah: [d('Contoh pesan', ['Semut rajin menyimpan makanan → kita harus rajin dan bersiap untuk masa depan', 'Kura-kura yang tekun mengalahkan kelinci yang sombong → jangan sombong, tetap tekun', 'Anak yang jujur dipercaya → jujur itu penting'])],
        soal: [['Pesan cerita kura-kura dan kelinci adalah…', 'jangan sombong dan tetap tekun', 'jangan berlari', 'kelinci selalu menang', 'tidur itu penting saat lomba']],
        resep: [T([['Semut rajin mengumpulkan makanan sebelum musim hujan.', 'rajin dan bersiap sebelum kesulitan'], ['Kura-kura terus berjalan pelan tanpa berhenti dan menang lomba.', 'tekun dan pantang menyerah'], ['Kelinci tidur saat lomba karena merasa pasti menang.', 'jangan sombong'], ['Anak gembala berbohong ada serigala sampai tidak dipercaya.', 'jangan berbohong'], ['Tikus kecil menolong singa yang terjerat jaring.', 'saling menolong walau kecil'], ['Burung gagak memasukkan batu ke kendi agar airnya naik.', 'berpikir cerdas saat ada masalah']], ['Cerita: "{a}" Pesannya adalah…'])] },
    ] },
    { s: 2, id: 'bercerita', nama: 'Bercerita Pengalaman', ikon: '🎙️', pelajaran: [
      { id: 'urutan-cerita', judul: 'Urutan Kejadian', ikon: '🔢', ringkasan: 'Cerita yang baik urut: pertama, kemudian, setelah itu, akhirnya.',
        bisa: ['Mengurutkan kejadian', 'Memakai kata urutan saat bercerita'],
        langkah: [d('Kata urutan', ['Pertama / mula-mula', 'Kemudian / lalu', 'Setelah itu', 'Akhirnya']), c('Cerita membuat teh', 'Pertama, siapkan gelas.\nKemudian, masukkan teh celup dan gula.\nSetelah itu, tuang air panas dengan bantuan orang dewasa.\nAkhirnya, aduk dan teh siap diminum.')],
        soal: [['Kata yang dipakai untuk kejadian terakhir adalah…', 'akhirnya', 'pertama', 'mula-mula', 'kemudian']],
        resep: [T([['siapkan gelas', 'langkah pertama'], ['masukkan teh celup dan gula', 'langkah kedua'], ['tuang air panas', 'langkah ketiga'], ['aduk lalu teh siap diminum', 'langkah terakhir']], ['Dalam membuat teh, "{a}" adalah…'], ['Dalam membuat teh, {b} adalah…']),
          T([['bangun tidur', 'pertama'], ['mandi', 'kedua'], ['sarapan', 'ketiga'], ['berangkat sekolah', 'keempat']], ['Urutan pagi hari: "{a}" adalah kegiatan ke…']),
          P('menceritakan pengalaman', ['Cerita yang baik disampaikan secara urut.', 'Kata "akhirnya" dipakai untuk kejadian terakhir.', 'Kata "pertama" dipakai untuk kejadian awal.', 'Saat bercerita, suara harus jelas.', 'Pengalaman bisa diceritakan dengan kata urutan.'], ['Kata "akhirnya" dipakai untuk kejadian pertama.', 'Cerita boleh diacak urutannya agar seru.', 'Saat bercerita, kita membelakangi pendengar.', 'Kata "pertama" dipakai di akhir cerita.', 'Bercerita harus dengan berbisik.'])] },
    ] },
  ],
};

// ===================================================================== MATEMATIKA
const matematika = {
  id: 'matematika', nama: 'Matematika', ikon: '🔢', warna: '#3b82f6', ket: 'Bilangan sampai 1.000, + dan −, perkalian awal, ukuran, pecahan, waktu, uang, data',
  bab: [
    { s: 1, id: 'bilangan-1000', nama: 'Bilangan sampai 1.000', ikon: '💯', pelajaran: [
      { id: 'ratusan', judul: 'Ratusan, Puluhan, Satuan', ikon: '🧱', ringkasan: 'Bilangan tiga angka terdiri atas ratusan, puluhan, dan satuan.',
        bisa: ['Membaca dan menulis bilangan sampai 1.000', 'Menentukan nilai tempat ratusan, puluhan, satuan'],
        langkah: [t('Sepuluh puluhan = 1 ratusan = 100. Bilangan 345 terdiri atas 3 ratusan, 4 puluhan, dan 5 satuan.', 'Nilai tempat'), c('Uraian', '345 = 300 + 40 + 5\nDibaca: tiga ratus empat puluh lima'), nt(58), tp('Angka paling kiri pada bilangan tiga angka adalah ratusan.')],
        soal: [['Nilai angka 7 pada 732 adalah…', '700', '70', '7', '32'], ['Bilangan 609 dibaca…', 'enam ratus sembilan', 'enam puluh sembilan', 'enam ratus sembilan puluh', 'sembilan ratus enam']],
        resep: [{ jenis: 'nilai-angka', maks: 999 },
          T([['125', 'seratus dua puluh lima'], ['210', 'dua ratus sepuluh'], ['348', 'tiga ratus empat puluh delapan'], ['407', 'empat ratus tujuh'], ['560', 'lima ratus enam puluh'], ['615', 'enam ratus lima belas'], ['789', 'tujuh ratus delapan puluh sembilan'], ['890', 'delapan ratus sembilan puluh'], ['903', 'sembilan ratus tiga'], ['1.000', 'seribu'], ['111', 'seratus sebelas'], ['999', 'sembilan ratus sembilan puluh sembilan']], ['Bilangan {a} dibaca…'], ['"{b}" ditulis…'])] },
      { id: 'membandingkan-1000', judul: 'Membandingkan dan Mengurutkan', ikon: '⚖️', ringkasan: 'Memakai tanda > (lebih dari), < (kurang dari), dan = (sama dengan).',
        bisa: ['Membandingkan dua bilangan dengan tanda >, <, =', 'Mengurutkan bilangan'],
        langkah: [d('Tanda perbandingan', ['> artinya lebih dari: 8 > 5', '< artinya kurang dari: 3 < 9', '= artinya sama dengan: 4 = 4']), tp('Bandingkan dulu angka ratusan; jika sama, bandingkan puluhan; jika masih sama, bandingkan satuan.')],
        soal: [['Tanda yang tepat untuk 456 … 465 adalah…', '<', '>', '=', '+']],
        resep: [{ jenis: 'bandingkan', maks: 999 }, { jenis: 'urutan', maks: 999 },
          T([['327 … 372', '<'], ['500 … 499', '>'], ['618 … 618', '='], ['909 … 990', '<'], ['745 … 547', '>'], ['120 … 102', '>'], ['333 … 333', '='], ['281 … 812', '<'], ['654 … 645', '>'], ['400 … 404', '<']], ['Tanda yang tepat untuk {a} adalah…'])] },
      { id: 'pola-bilangan', judul: 'Loncat Hitung, Ganjil, dan Genap', ikon: '🐸', ringkasan: 'Membilang loncat 2, 5, 10, 100 serta mengenal bilangan ganjil dan genap.',
        bisa: ['Melanjutkan pola bilangan', 'Membedakan bilangan ganjil dan genap'],
        langkah: [c('Loncat 2', '2, 4, 6, 8, 10, …'), c('Loncat 5', '5, 10, 15, 20, …'), c('Loncat 100', '100, 200, 300, …'), d('Ganjil dan genap', ['Genap: satuannya 0, 2, 4, 6, 8', 'Ganjil: satuannya 1, 3, 5, 7, 9'])],
        soal: [['Bilangan 57 termasuk bilangan…', 'ganjil', 'genap', 'puluhan', 'ratusan']],
        resep: [{ jenis: 'loncat', langkah: [2, 5, 10] },
          T([...[12, 30, 48, 64, 86, 100, 222, 410, 536, 778].map((n) => [String(n), 'genap']), ...[13, 27, 45, 59, 71, 99, 305, 417, 583, 761].map((n) => [String(n), 'ganjil'])], ['Bilangan {a} termasuk bilangan…'], ['Contoh bilangan {b} adalah…']),
          T([['100, 200, 300, …', '400'], ['150, 250, 350, …', '450'], ['900, 800, 700, …', '600'], ['20, 40, 60, …', '80'], ['25, 50, 75, …', '100'], ['3, 6, 9, …', '12']], ['Lanjutkan polanya: {a}'])] },
    ] },
    { s: 1, id: 'tambah-kurang-100', nama: 'Penjumlahan dan Pengurangan', ikon: '🧮', pelajaran: [
      { id: 'tambah-100', judul: 'Penjumlahan sampai 100', ikon: '➕', ringkasan: 'Menjumlahkan dengan cara bersusun, termasuk menyimpan.',
        bisa: ['Menjumlahkan bilangan dua angka', 'Memakai cara bersusun dengan menyimpan'],
        langkah: [c('Tanpa menyimpan', '  23\n+ 45\n----\n  68'), c('Dengan menyimpan', '  38\n+ 27\n----\n  65\nSatuan: 8 + 7 = 15 → tulis 5, simpan 1 puluhan.'), tp('Jumlahkan satuan dulu, baru puluhan.')],
        soal: [['47 + 35 = …', '82', '72', '712', '81']],
        resep: [{ jenis: 'tambah', maks: 100 }, { jenis: 'cerita', operasi: '+', maks: 100 }] },
      { id: 'kurang-100', judul: 'Pengurangan sampai 100', ikon: '➖', ringkasan: 'Mengurangkan dengan cara bersusun, termasuk meminjam.',
        bisa: ['Mengurangkan bilangan dua angka', 'Memakai cara bersusun dengan meminjam'],
        langkah: [c('Dengan meminjam', '  52\n− 18\n----\n  34\nSatuan: 2 kurang 8 tidak bisa → pinjam 1 puluhan: 12 − 8 = 4. Puluhan: 4 − 1 = 3.'), tp('Periksa jawaban: 34 + 18 = 52 ✅')],
        soal: [['70 − 26 = …', '44', '54', '56', '46']],
        resep: [{ jenis: 'kurang', maks: 100 }, { jenis: 'cerita', operasi: '-', maks: 100 }] },
      { id: 'tambah-kurang-1000', judul: 'Penjumlahan dan Pengurangan Ratusan', ikon: '🔢', ringkasan: 'Menjumlahkan dan mengurangkan bilangan sampai 1.000.',
        bisa: ['Menjumlahkan dan mengurangkan bilangan tiga angka'],
        langkah: [c('Bersusun', '  245\n+ 132\n-----\n  377'), c('Ratusan bulat', '300 + 400 = 700\n900 − 500 = 400')],
        soal: [['600 + 300 = …', '900', '630', '9.000', '800']],
        resep: [{ jenis: 'tambah', maks: 1000 }, { jenis: 'kurang', maks: 1000 }] },
    ] },
    { s: 1, id: 'pengukuran', nama: 'Panjang dan Berat', ikon: '📏', pelajaran: [
      { id: 'satuan-panjang', judul: 'Mengukur Panjang: cm dan m', ikon: '📏', ringkasan: 'Panjang diukur dengan penggaris (cm) dan meteran (m). 1 m = 100 cm.',
        bisa: ['Mengukur dengan penggaris', 'Mengubah meter ke sentimeter'],
        langkah: [t('Satuan tidak baku (jengkal, langkah) hasilnya bisa berbeda-beda. Satuan baku (cm, m) hasilnya sama untuk semua orang.', 'Satuan baku'), d('Alat ukur', ['Penggaris → sentimeter (cm)', 'Meteran → meter (m)']), c('Ingat', '1 meter = 100 sentimeter')],
        soal: [['1 meter = … cm', '100', '10', '1.000', '50'], ['Alat untuk mengukur panjang pensil adalah…', 'penggaris', 'timbangan', 'jam', 'termometer']],
        resep: [{ jenis: 'konversi', satuan: [['m', 'cm', 100]], maks: 9 },
          T([['panjang pensil', 'sentimeter (cm)'], ['lebar buku', 'sentimeter (cm)'], ['panjang penghapus', 'sentimeter (cm)'], ['panjang lapangan', 'meter (m)'], ['tinggi tiang bendera', 'meter (m)'], ['panjang kolam renang', 'meter (m)']], ['Satuan yang paling cocok untuk mengukur {a} adalah…'])] },
      { id: 'satuan-berat', judul: 'Mengukur Berat: kg', ikon: '⚖️', ringkasan: 'Berat diukur dengan timbangan dalam satuan kilogram (kg).',
        bisa: ['Membandingkan berat benda', 'Membaca berat dalam kilogram'],
        langkah: [t('Alat untuk mengukur berat adalah timbangan. Satuannya kilogram (kg).'), c('Contoh', 'Sekarung beras 5 kg lebih berat daripada sekantong gula 1 kg.')],
        soal: [['Alat untuk mengukur berat adalah…', 'timbangan', 'penggaris', 'jam', 'meteran']],
        resep: [{ jenis: 'konversi', satuan: [['kg', 'g', 1000]], maks: 5 },
          T([['beras 5 kg atau beras 2 kg', 'beras 5 kg'], ['semangka 3 kg atau jeruk 1 kg', 'semangka 3 kg'], ['gula 2 kg atau garam 1 kg', 'gula 2 kg'], ['tepung 4 kg atau tepung 6 kg', 'tepung 6 kg'], ['ikan 1 kg atau daging 3 kg', 'daging 3 kg'], ['kentang 7 kg atau bawang 2 kg', 'kentang 7 kg']], ['Mana yang lebih berat: {a}?']),
          P('mengukur berat', ['Timbangan dipakai untuk mengukur berat.', '1 kilogram sama dengan 1.000 gram.', 'Sekarung beras 10 kg lebih berat dari 1 kg gula.', 'Satuan baku berat adalah kilogram.'], ['Penggaris dipakai untuk mengukur berat.', '1 kilogram sama dengan 10 gram.', 'Kilogram adalah satuan panjang.', 'Jam dipakai untuk mengukur berat.'])] },
    ] },
    { s: 2, id: 'perkalian-awal', nama: 'Perkalian dan Pembagian Awal', ikon: '✖️', pelajaran: [
      { id: 'perkalian', judul: 'Perkalian sebagai Penjumlahan Berulang', ikon: '✖️', ringkasan: '3 × 4 artinya 4 + 4 + 4 = 12.',
        bisa: ['Mengubah penjumlahan berulang menjadi perkalian', 'Menghafal perkalian 1 sampai 5'],
        langkah: [t('Perkalian adalah penjumlahan berulang. 3 × 4 dibaca "tiga kali empat", artinya 4 dijumlahkan sebanyak 3 kali.', 'Apa itu perkalian?'), c('Contoh', '3 × 4 = 4 + 4 + 4 = 12\n2 × 5 = 5 + 5 = 10'), hb('🍬', 4, '+', 4), tp('Urutan perkalian boleh ditukar: 3 × 4 = 4 × 3 = 12.')],
        soal: [['4 + 4 + 4 sama dengan…', '3 × 4', '4 × 4', '3 + 4', '4 × 1']],
        resep: [{ jenis: 'kali', maks: 5 },
          T([['2 + 2 + 2', '3 × 2'], ['5 + 5', '2 × 5'], ['3 + 3 + 3 + 3', '4 × 3'], ['4 + 4 + 4 + 4 + 4', '5 × 4'], ['1 + 1 + 1', '3 × 1'], ['5 + 5 + 5', '3 × 5'], ['2 + 2 + 2 + 2', '4 × 2'], ['4 + 4', '2 × 4']], ['{a} sama dengan…'], ['{b} sama dengan…'])] },
      { id: 'pembagian', judul: 'Pembagian sebagai Berbagi Sama Banyak', ikon: '➗', ringkasan: '12 : 3 artinya 12 benda dibagi rata kepada 3 anak, masing-masing 4.',
        bisa: ['Membagi benda sama banyak', 'Menghubungkan pembagian dengan perkalian'],
        langkah: [t('Pembagian artinya berbagi sama banyak. 12 : 3 = 4 karena 3 × 4 = 12.', 'Berbagi rata'), c('Contoh', '10 permen dibagi rata untuk 2 anak → setiap anak dapat 5 permen.\n10 : 2 = 5')],
        soal: [['15 : 3 = …', '5', '3', '12', '45']],
        resep: [{ jenis: 'bagi', maks: 5 },
          T([['8 kue dibagi rata untuk 2 anak', '4 kue'], ['12 pensil dibagi rata untuk 3 anak', '4 pensil'], ['10 jeruk dibagi rata untuk 5 anak', '2 jeruk'], ['15 kelereng dibagi rata untuk 3 anak', '5 kelereng'], ['20 permen dibagi rata untuk 4 anak', '5 permen'], ['6 apel dibagi rata untuk 3 anak', '2 apel'], ['16 buku dibagi rata untuk 4 anak', '4 buku']], ['{a}. Setiap anak mendapat…'])] },
    ] },
    { s: 2, id: 'pecahan', nama: 'Pecahan Sederhana', ikon: '🍕', pelajaran: [
      { id: 'setengah-seperempat', judul: 'Setengah dan Seperempat', ikon: '🍕', ringkasan: 'Setengah (½) = 1 dari 2 bagian sama besar; seperempat (¼) = 1 dari 4 bagian sama besar.',
        bisa: ['Mengenal pecahan ½ dan ¼', 'Membagi benda menjadi bagian sama besar'],
        langkah: [t('Pecahan adalah bagian dari keseluruhan yang dibagi sama besar.', 'Apa itu pecahan?'), d('Contoh', ['🍕 Pizza dibagi 2 sama besar, satu bagian = ½ (setengah)', '🍰 Kue dibagi 4 sama besar, satu bagian = ¼ (seperempat)']), tp('Bagian harus SAMA BESAR. Jika tidak sama besar, bukan setengah.')],
        soal: [['Kue dibagi 4 bagian sama besar. Satu bagian disebut…', 'seperempat', 'setengah', 'sepertiga', 'satu'], ['Setengah dari 10 permen adalah…', '5', '2', '10', '20']],
        resep: [T([['½', 'setengah'], ['¼', 'seperempat'], ['¾', 'tiga perempat'], ['⅓', 'sepertiga']], ['Pecahan {a} dibaca…'], ['"{b}" ditulis…']),
          T([['setengah dari 8', '4'], ['setengah dari 6', '3'], ['setengah dari 12', '6'], ['setengah dari 20', '10'], ['seperempat dari 8', '2'], ['seperempat dari 12', '3'], ['seperempat dari 4', '1'], ['seperempat dari 20', '5'], ['setengah dari 14', '7'], ['seperempat dari 16', '4']], ['Berapakah {a}?']),
          P('pecahan', ['Setengah artinya 1 dari 2 bagian sama besar.', 'Seperempat artinya 1 dari 4 bagian sama besar.', 'Dua bagian seperempat sama dengan setengah.', 'Bagian pecahan harus sama besar.', 'Setengah lebih besar dari seperempat.'], ['Setengah artinya 1 dari 4 bagian.', 'Seperempat lebih besar dari setengah.', 'Bagian pecahan boleh berbeda ukuran.', 'Seperempat artinya 4 dari 1 bagian.', 'Setengah dari 10 adalah 2.'])] },
    ] },
    { s: 2, id: 'waktu-uang', nama: 'Waktu dan Uang', ikon: '⏰', pelajaran: [
      { id: 'jam-setengah', judul: 'Membaca Jam Tepat dan Setengah', ikon: '🕧', ringkasan: 'Jarum panjang di 12 → jam tepat; jarum panjang di 6 → setengah jam lewat.',
        bisa: ['Membaca jam tepat dan setengah', 'Menyebutkan lama waktu dalam jam'],
        langkah: [d('Jarum jam', ['Jarum pendek menunjukkan jam', 'Jarum panjang menunjukkan menit', 'Jarum panjang di angka 12 → menit 00', 'Jarum panjang di angka 6 → menit 30']), c('Contoh', 'Jarum pendek di tengah antara 3 dan 4, jarum panjang di 6 → pukul 3.30 (setengah empat)'), d('Satuan waktu', ['1 jam = 60 menit', '1 hari = 24 jam', '1 minggu = 7 hari', '1 tahun = 12 bulan'])],
        soal: [['1 jam = … menit', '60', '100', '30', '24'], ['1 hari = … jam', '24', '12', '60', '7']],
        resep: [{ jenis: 'jam', menit: 30 },
          T([['1 jam', '60 menit'], ['1 hari', '24 jam'], ['1 minggu', '7 hari'], ['1 tahun', '12 bulan'], ['setengah jam', '30 menit'], ['2 jam', '120 menit']], ['{a} sama dengan…'], ['… sama dengan {b}']),
          T([['Januari', 'Februari'], ['Februari', 'Maret'], ['Maret', 'April'], ['April', 'Mei'], ['Mei', 'Juni'], ['Juni', 'Juli'], ['Juli', 'Agustus'], ['Agustus', 'September'], ['September', 'Oktober'], ['Oktober', 'November'], ['November', 'Desember'], ['Desember', 'Januari']], ['Bulan sesudah {a} adalah…'], ['Bulan sebelum {b} adalah…'])] },
      { id: 'uang', judul: 'Mengenal Uang Rupiah', ikon: '💰', ringkasan: 'Uang koin dan kertas rupiah; menjumlahkan dan menghitung kembalian.',
        bisa: ['Mengenal nilai uang koin dan kertas', 'Menjumlahkan nilai uang'],
        langkah: [d('Uang koin', ['Rp100', 'Rp200', 'Rp500', 'Rp1.000']), d('Uang kertas', ['Rp1.000', 'Rp2.000', 'Rp5.000', 'Rp10.000', 'Rp20.000', 'Rp50.000', 'Rp100.000']), c('Contoh', 'Rp5.000 + Rp2.000 = Rp7.000\nUang Rp10.000 untuk membeli Rp7.000 → kembalian Rp3.000'), tp('Simpan uang di dompet dan gunakan untuk hal yang perlu.')],
        soal: [['Rp2.000 + Rp2.000 + Rp1.000 = …', 'Rp5.000', 'Rp4.000', 'Rp6.000', 'Rp50.000']],
        resep: [{ jenis: 'uang', maks: 20000 },
          T([['membayar Rp10.000 untuk barang Rp7.000', 'Rp3.000'], ['membayar Rp5.000 untuk barang Rp3.500', 'Rp1.500'], ['membayar Rp20.000 untuk barang Rp15.000', 'Rp5.000'], ['membayar Rp2.000 untuk barang Rp1.500', 'Rp500'], ['membayar Rp10.000 untuk barang Rp4.000', 'Rp6.000'], ['membayar Rp50.000 untuk barang Rp45.000', 'Rp5.000'], ['membayar Rp5.000 untuk barang Rp1.000', 'Rp4.000']], ['Kembalian dari {a} adalah…'])] },
    ] },
    { s: 2, id: 'bangun-data', nama: 'Bangun Datar dan Data', ikon: '📊', pelajaran: [
      { id: 'sisi-sudut', judul: 'Sisi dan Sudut Bangun Datar', ikon: '🔷', ringkasan: 'Menghitung sisi dan sudut segitiga, persegi, persegi panjang, dan segi lima.',
        bisa: ['Menyebutkan banyak sisi dan sudut bangun datar'],
        langkah: [d('Sisi dan sudut', ['Segitiga: 3 sisi, 3 sudut', 'Persegi: 4 sisi sama panjang, 4 sudut siku-siku', 'Persegi panjang: 4 sisi (2 pasang sama panjang), 4 sudut siku-siku', 'Segi lima: 5 sisi, 5 sudut', 'Segi enam: 6 sisi, 6 sudut', 'Lingkaran: tidak punya sudut'])],
        soal: [['Segi enam memiliki … sisi', '6', '5', '4', '8']],
        resep: [T([['segitiga', '3 sisi'], ['persegi', '4 sisi sama panjang'], ['segi lima', '5 sisi'], ['segi enam', '6 sisi'], ['segi delapan', '8 sisi']], ['Bangun {a} memiliki…'], ['Bangun yang memiliki {b} adalah…']),
          P('bangun datar', ['Persegi memiliki 4 sudut siku-siku.', 'Lingkaran tidak memiliki sudut.', 'Segitiga memiliki 3 sudut.', 'Persegi panjang memiliki 2 pasang sisi sama panjang.', 'Banyak sisi segi lima sama dengan banyak sudutnya.'], ['Lingkaran memiliki 4 sudut.', 'Segitiga memiliki 4 sisi.', 'Persegi memiliki 5 sudut.', 'Segi enam memiliki 5 sisi.', 'Persegi panjang semua sisinya sama panjang.'])] },
      { id: 'piktogram', judul: 'Membaca Piktogram', ikon: '📊', ringkasan: 'Piktogram menyajikan data memakai gambar.',
        bisa: ['Membaca data dari piktogram', 'Menentukan yang terbanyak dan tersedikit'],
        langkah: [t('Piktogram adalah cara menyajikan data dengan gambar. Satu gambar mewakili satu benda (atau jumlah tertentu).', 'Apa itu piktogram?'), c('Buah kesukaan kelas 2', 'Apel: 🍎🍎🍎🍎\nJeruk: 🍊🍊🍊🍊🍊🍊\nPisang: 🍌🍌\nBuah paling disukai: jeruk (6 anak).')],
        soal: [['Dari contoh, berapa anak yang suka apel?', '4', '6', '2', '12']],
        resep: [{ jenis: 'data', maks: 8 }] },
    ] },
  ],
};

// ===================================================================== PENDIDIKAN PANCASILA
const LAGU_DAERAH = [['Apuse', 'Papua'], ['Yamko Rambe Yamko', 'Papua'], ['Rasa Sayange', 'Maluku'], ['Ampar-Ampar Pisang', 'Kalimantan Selatan'], ['Manuk Dadali', 'Jawa Barat'], ['Gundul-Gundul Pacul', 'Jawa Tengah'], ['Bungong Jeumpa', 'Aceh'], ['Ayam Den Lapeh', 'Sumatra Barat'], ['Sinanggar Tulo', 'Sumatra Utara'], ['Kicir-Kicir', 'DKI Jakarta'], ['Si Patokaan', 'Sulawesi Utara'], ['Anging Mammiri', 'Sulawesi Selatan'], ['Bolelebo', 'Nusa Tenggara Timur'], ['Janger', 'Bali']];
const pancasila = {
  id: 'pendidikan-pancasila', nama: 'Pendidikan Pancasila', ikon: '🦅', warna: '#dc2626', ket: 'Sila Pancasila, hak dan kewajiban, keberagaman, dan hidup rukun',
  bab: [
    { s: 1, id: 'pancasila-sehari-hari', nama: 'Pancasila dalam Kehidupanku', ikon: '⭐', pelajaran: [
      { id: 'bunyi-sila', judul: 'Bunyi Sila Pancasila', ikon: '📜', ringkasan: 'Lima sila Pancasila dan simbolnya.',
        bisa: ['Menyebutkan bunyi sila Pancasila secara urut', 'Mencocokkan sila dengan simbolnya'],
        langkah: [d('Pancasila', ['1. Ketuhanan Yang Maha Esa ⭐', '2. Kemanusiaan yang Adil dan Beradab ⛓️', '3. Persatuan Indonesia 🌳', '4. Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan 🐂', '5. Keadilan Sosial bagi Seluruh Rakyat Indonesia 🌾']), tp('Pancasila adalah dasar negara Indonesia.')],
        soal: [['Sila ketiga Pancasila berbunyi…', 'Persatuan Indonesia', 'Ketuhanan Yang Maha Esa', 'Kemanusiaan yang Adil dan Beradab', 'Keadilan Sosial bagi Seluruh Rakyat Indonesia']],
        resep: [T([['sila pertama', 'Ketuhanan Yang Maha Esa'], ['sila kedua', 'Kemanusiaan yang Adil dan Beradab'], ['sila ketiga', 'Persatuan Indonesia'], ['sila keempat', 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan'], ['sila kelima', 'Keadilan Sosial bagi Seluruh Rakyat Indonesia']], ['Bunyi {a} Pancasila adalah…'], ['"{b}" adalah…']),
          T([['bintang', 'sila pertama'], ['rantai', 'sila kedua'], ['pohon beringin', 'sila ketiga'], ['kepala banteng', 'sila keempat'], ['padi dan kapas', 'sila kelima']], ['Simbol {a} melambangkan…'], ['Simbol {b} adalah…'])] },
      { id: 'contoh-sila', judul: 'Contoh Sikap Sesuai Sila', ikon: '🤝', ringkasan: 'Mengamalkan Pancasila di rumah dan sekolah.',
        bisa: ['Memberi contoh sikap sesuai setiap sila'],
        langkah: [d('Contoh pengamalan', ['Sila 1: berdoa sebelum belajar, menghormati teman beribadah', 'Sila 2: menolong teman yang jatuh, tidak mengejek', 'Sila 3: bermain dengan semua teman, cinta tanah air', 'Sila 4: musyawarah memilih ketua kelas', 'Sila 5: berbagi makanan, menghargai hasil kerja orang lain'])],
        soal: [['Musyawarah memilih ketua kelas sesuai sila ke…', '4', '1', '2', '5']],
        resep: [T([['berdoa sebelum belajar', 'sila pertama'], ['menghormati teman yang sedang beribadah', 'sila pertama'], ['menolong teman yang jatuh', 'sila kedua'], ['tidak mengejek teman', 'sila kedua'], ['bermain dengan teman dari suku berbeda', 'sila ketiga'], ['memakai produk dalam negeri', 'sila ketiga'], ['musyawarah memilih ketua kelas', 'sila keempat'], ['menerima hasil musyawarah', 'sila keempat'], ['berbagi makanan dengan teman', 'sila kelima'], ['menghargai hasil karya orang lain', 'sila kelima']], ['Sikap "{a}" sesuai dengan…'], ['Contoh sikap sesuai {b} adalah…'])] },
    ] },
    { s: 1, id: 'hak-kewajiban', nama: 'Hak dan Kewajiban', ikon: '⚖️', pelajaran: [
      { id: 'hak-kewajiban-anak', judul: 'Hak dan Kewajiban Anak', ikon: '🧒', ringkasan: 'Hak adalah sesuatu yang boleh kita terima; kewajiban adalah sesuatu yang harus kita kerjakan.',
        bisa: ['Membedakan hak dan kewajiban', 'Melaksanakan kewajiban di rumah dan sekolah'],
        langkah: [d('Hak anak', ['Mendapat kasih sayang', 'Mendapat pendidikan', 'Bermain dan beristirahat', 'Mendapat makanan bergizi']), d('Kewajiban anak', ['Belajar dengan rajin', 'Membantu orang tua', 'Mematuhi aturan', 'Menjaga kebersihan']), tp('Laksanakan kewajiban dulu, baru menuntut hak.')],
        soal: [['Belajar dengan rajin termasuk…', 'kewajiban', 'hak', 'hukuman', 'hadiah']],
        resep: [T([['mendapat kasih sayang orang tua', 'hak'], ['mendapat pendidikan', 'hak'], ['bermain dan beristirahat', 'hak'], ['mendapat makanan bergizi', 'hak'], ['mendapat perlindungan', 'hak'], ['belajar dengan rajin', 'kewajiban'], ['membantu orang tua', 'kewajiban'], ['mematuhi aturan sekolah', 'kewajiban'], ['menjaga kebersihan kelas', 'kewajiban'], ['mengerjakan tugas dari guru', 'kewajiban']], ['"{a}" termasuk…'], ['Contoh {b} anak adalah…'])] },
    ] },
    { s: 2, id: 'keberagaman', nama: 'Indonesia yang Beragam', ikon: '🌈', pelajaran: [
      { id: 'lagu-daerah', judul: 'Lagu Daerah Nusantara', ikon: '🎶', ringkasan: 'Setiap daerah punya lagu daerah yang khas.',
        bisa: ['Menyebutkan lagu daerah dan asalnya', 'Bangga terhadap budaya Indonesia'],
        langkah: [d('Contoh lagu daerah', LAGU_DAERAH.slice(0, 8).map(([l, a]) => `${l} — ${a}`)), tp('Keberagaman budaya membuat Indonesia kaya. Kita wajib melestarikannya.')],
        soal: [['Lagu "Manuk Dadali" berasal dari…', 'Jawa Barat', 'Papua', 'Aceh', 'Bali']],
        resep: [T(LAGU_DAERAH, ['Lagu "{a}" berasal dari…'], ['Lagu daerah dari {b} adalah…'])] },
      { id: 'pakaian-adat', judul: 'Pakaian dan Rumah Adat', ikon: '👘', ringkasan: 'Pakaian adat dan rumah adat dari berbagai daerah.',
        bisa: ['Mencocokkan pakaian dan rumah adat dengan daerahnya'],
        langkah: [d('Rumah adat', ['Rumah Gadang — Sumatra Barat', 'Joglo — Jawa Tengah', 'Honai — Papua', 'Tongkonan — Sulawesi Selatan']), d('Pakaian adat', ['Ulos — Sumatra Utara (kain khas Batak)', 'Kebaya — banyak daerah, misalnya Jawa', 'Baju Bodo — Sulawesi Selatan', 'Ulee Balang — Aceh'])],
        soal: [['Rumah adat Honai berasal dari…', 'Papua', 'Jawa Tengah', 'Bali', 'Aceh']],
        resep: [T([['Rumah Gadang', 'Sumatra Barat'], ['Joglo', 'Jawa Tengah'], ['Honai', 'Papua'], ['Tongkonan', 'Sulawesi Selatan'], ['Krong Bade', 'Aceh'], ['Bolon', 'Sumatra Utara'], ['Betang', 'Kalimantan Tengah']], ['Rumah adat {a} berasal dari…'], ['Rumah adat dari {b} adalah…']),
          T([['Baju Bodo', 'Sulawesi Selatan'], ['Ulee Balang', 'Aceh'], ['Kain Ulos', 'Sumatra Utara'], ['Payas Agung', 'Bali'], ['Baju Kurung Basiba', 'Sumatra Barat'], ['King Baba dan King Bibinge', 'Kalimantan Barat']], ['Pakaian adat {a} berasal dari…'], ['Pakaian adat dari {b} adalah…'])] },
    ] },
    { s: 2, id: 'hidup-rukun', nama: 'Hidup Rukun', ikon: '🏘️', pelajaran: [
      { id: 'rukun-tetangga', judul: 'Rukun dengan Tetangga', ikon: '🏘️', ringkasan: 'Hidup rukun di lingkungan rumah: saling menolong dan menghormati.',
        bisa: ['Memberi contoh hidup rukun dengan tetangga'],
        langkah: [d('Hidup rukun', ['Saling menyapa', 'Menjenguk tetangga yang sakit', 'Ikut kerja bakti', 'Tidak membuat keributan', 'Menghormati perbedaan'])],
        soal: [['Contoh hidup rukun dengan tetangga adalah…', 'menjenguk tetangga yang sakit', 'menyalakan musik keras tengah malam', 'membuang sampah ke halaman tetangga', 'tidak pernah menyapa']],
        resep: SIKAP('hidup rukun bertetangga', ['Saling menyapa saat bertemu.', 'Menjenguk tetangga yang sakit.', 'Ikut kerja bakti membersihkan selokan.', 'Menghormati tetangga yang berbeda agama.', 'Meminjamkan barang kepada tetangga yang membutuhkan.', 'Mengucapkan selamat saat tetangga merayakan hari raya.'], ['Menyalakan musik keras tengah malam.', 'Membuang sampah ke halaman tetangga.', 'Mengejek tetangga yang berbeda suku.', 'Memetik buah tetangga tanpa izin.', 'Tidak mau ikut kerja bakti.', 'Bermain bola sampai memecahkan kaca lalu kabur.']) },
    ] },
  ],
};

// ===================================================================== SENI RUPA
const seniRupa = {
  id: 'seni-rupa', nama: 'Seni Rupa', ikon: '🎨', warna: '#a855f7', ket: 'Bentuk, tekstur, mencetak, dan karya dari bahan alam',
  bab: [
    { s: 1, id: 'unsur-rupa', nama: 'Bentuk dan Tekstur', ikon: '🔷', pelajaran: [
      { id: 'geometris-organik', judul: 'Bentuk Geometris dan Organik', ikon: '🔷', ringkasan: 'Bentuk geometris teratur (lingkaran, persegi); bentuk organik bebas seperti di alam (daun, awan).',
        bisa: ['Membedakan bentuk geometris dan organik', 'Menggambar dengan kedua bentuk'],
        langkah: [d('Bentuk geometris', ['Lingkaran', 'Persegi', 'Segitiga', 'Persegi panjang']), d('Bentuk organik', ['Daun', 'Awan', 'Bunga', 'Genangan air']), tp('Gambar rumah memakai bentuk geometris, lalu pohon dan awan memakai bentuk organik.')],
        soal: [['Bentuk awan termasuk bentuk…', 'organik', 'geometris', 'persegi', 'segitiga']],
        resep: [T([['lingkaran', 'geometris'], ['persegi', 'geometris'], ['segitiga', 'geometris'], ['persegi panjang', 'geometris'], ['jajargenjang', 'geometris'], ['daun', 'organik'], ['awan', 'organik'], ['kelopak bunga', 'organik'], ['genangan air', 'organik'], ['batu kali', 'organik']], ['Bentuk {a} termasuk bentuk…'], ['Contoh bentuk {b} adalah…'])] },
      { id: 'tekstur', judul: 'Tekstur: Kasar dan Halus', ikon: '🪵', ringkasan: 'Tekstur adalah sifat permukaan benda yang bisa diraba.',
        bisa: ['Membedakan tekstur kasar dan halus', 'Membuat gosokan tekstur (frottage)'],
        langkah: [t('Tekstur adalah sifat permukaan benda: kasar atau halus. Kita bisa merasakannya dengan meraba.', 'Apa itu tekstur?'), c('Gosokan tekstur', 'Letakkan kertas di atas daun atau koin, lalu gosok dengan krayon miring. Teksturnya akan tercetak!')],
        soal: [['Permukaan kaca jendela teksturnya…', 'halus', 'kasar', 'berduri', 'berbulu']],
        resep: [T([['kertas amplas', 'kasar'], ['kulit durian', 'kasar'], ['batu bata', 'kasar'], ['kulit kayu pohon', 'kasar'], ['parutan kelapa', 'kasar'], ['kaca jendela', 'halus'], ['kain sutra', 'halus'], ['kulit apel', 'halus'], ['permukaan keramik', 'halus'], ['kertas HVS', 'halus']], ['Tekstur {a} terasa…'], ['Benda yang teksturnya {b} adalah…'])] },
    ] },
    { s: 2, id: 'berkarya', nama: 'Mencetak dan Bahan Alam', ikon: '🍃', pelajaran: [
      { id: 'mencetak', judul: 'Mencetak dengan Cap', ikon: '🖐️', ringkasan: 'Membuat gambar dengan cap jari, cap daun, atau cap pelepah pisang.',
        bisa: ['Membuat karya cetak sederhana'],
        langkah: [d('Langkah mencetak', ['Siapkan cat air dan kertas', 'Oleskan cat pada benda cetakan (jari, daun, potongan pelepah)', 'Tekan ke kertas', 'Angkat pelan-pelan, biarkan kering']), tp('Pakai celemek atau baju bekas agar baju tidak kotor.')],
        soal: [['Benda yang bisa dipakai untuk mencetak adalah…', 'daun', 'gelas kaca pecah', 'paku', 'pisau']],
        resep: [T([['mengoleskan cat ke cetakan', 'langkah pertama'], ['menekan cetakan ke kertas', 'langkah kedua'], ['mengangkat cetakan pelan-pelan', 'langkah ketiga'], ['menjemur hasil sampai kering', 'langkah keempat']], ['Dalam mencetak, "{a}" adalah…'], ['Dalam mencetak, {b} adalah…']),
          P('mencetak', ['Cap jari bisa dibuat dengan cat air.', 'Daun bisa dipakai sebagai cetakan.', 'Pelepah pisang bisa dipotong untuk dijadikan cap.', 'Hasil cetakan perlu dikeringkan.', 'Memakai celemek menjaga baju tetap bersih.'], ['Mencetak harus memakai paku.', 'Hasil cetakan langsung dilipat walau masih basah.', 'Cat dioleskan ke kertas lalu ditekan dengan pisau.', 'Mencetak tidak memerlukan cat atau tinta.', 'Cetakan harus dari pecahan kaca.'])] },
      { id: 'bahan-alam', judul: 'Karya dari Bahan Alam', ikon: '🍂', ringkasan: 'Daun, ranting, biji, dan kerang bisa diubah menjadi karya indah.',
        bisa: ['Menyebutkan bahan alam untuk berkarya', 'Membuat hiasan dari bahan alam'],
        langkah: [d('Bahan alam dan karyanya', ['Biji-bijian → mozaik', 'Daun kering → kolase', 'Ranting → bingkai foto', 'Kerang → hiasan dinding', 'Tanah liat → patung kecil'])],
        soal: [['Biji-bijian bisa dibuat menjadi…', 'mozaik', 'baju', 'sepatu', 'kaca']],
        resep: [T([['biji kacang hijau', 'mozaik'], ['daun kering', 'kolase'], ['ranting kayu', 'bingkai foto'], ['kulit kerang', 'hiasan dinding'], ['tanah liat', 'patung kecil'], ['batok kelapa', 'mangkuk atau gantungan kunci']], ['Bahan alam {a} cocok dibuat menjadi…'], ['Bahan alam untuk membuat {b} adalah…']),
          T([['biji kacang hijau', 'bahan alam'], ['daun kering', 'bahan alam'], ['ranting kayu', 'bahan alam'], ['kulit kerang', 'bahan alam'], ['plastik', 'bahan buatan'], ['kertas karton', 'bahan buatan'], ['kain flanel', 'bahan buatan'], ['manik-manik plastik', 'bahan buatan']], ['{a} termasuk…'])] },
    ] },
  ],
};

// ===================================================================== PJOK
const GIZI = [['nasi', 'karbohidrat (sumber tenaga)'], ['roti', 'karbohidrat (sumber tenaga)'], ['singkong', 'karbohidrat (sumber tenaga)'], ['jagung', 'karbohidrat (sumber tenaga)'], ['ubi', 'karbohidrat (sumber tenaga)'], ['telur', 'protein (pembangun tubuh)'], ['ikan', 'protein (pembangun tubuh)'], ['tahu', 'protein (pembangun tubuh)'], ['tempe', 'protein (pembangun tubuh)'], ['daging ayam', 'protein (pembangun tubuh)'], ['bayam', 'vitamin dan mineral (pengatur tubuh)'], ['wortel', 'vitamin dan mineral (pengatur tubuh)'], ['jeruk', 'vitamin dan mineral (pengatur tubuh)'], ['pepaya', 'vitamin dan mineral (pengatur tubuh)'], ['brokoli', 'vitamin dan mineral (pengatur tubuh)']];
const pjok = {
  id: 'pjok', nama: 'PJOK', ikon: '⚽', warna: '#16a34a', ket: 'Variasi gerak, keseimbangan, menggiring bola, kebugaran, dan gizi',
  bab: [
    { s: 1, id: 'variasi-gerak', nama: 'Variasi Gerak Dasar', ikon: '🤸', pelajaran: [
      { id: 'variasi-lokomotor', judul: 'Variasi Berjalan, Berlari, dan Melompat', ikon: '🏃', ringkasan: 'Berjalan maju-mundur-menyamping, lari zig-zag, lompat kangkang.',
        bisa: ['Melakukan variasi gerak lokomotor dengan aman'],
        langkah: [d('Variasi gerak', ['Berjalan maju, mundur, dan menyamping', 'Berlari zig-zag di antara kerucut', 'Lompat dengan satu kaki (engklek)', 'Lompat kangkang dan rapat']), tp('Selalu pemanasan sebelum bergerak dan pendinginan setelahnya.')],
        soal: [['Permainan engklek melatih gerak…', 'melompat dengan satu kaki', 'berenang', 'melempar bola', 'menggiring bola']],
        resep: [T([['berjalan mundur', 'lokomotor'], ['lari zig-zag', 'lokomotor'], ['engklek', 'lokomotor'], ['lompat kangkang', 'lokomotor'], ['merangkak', 'lokomotor'], ['memutar lengan', 'non-lokomotor'], ['membungkuk', 'non-lokomotor'], ['memutar pinggang', 'non-lokomotor'], ['menggiring bola', 'manipulatif'], ['melempar bola', 'manipulatif'], ['menangkap bola', 'manipulatif']], ['Gerak "{a}" termasuk gerak…'], ['Contoh gerak {b} adalah…']),
          P('pemanasan dan pendinginan', ['Pemanasan dilakukan sebelum olahraga.', 'Pendinginan dilakukan setelah olahraga.', 'Pemanasan mencegah cedera otot.', 'Minum air putih setelah berolahraga itu baik.'], ['Pemanasan dilakukan setelah olahraga selesai.', 'Pendinginan dilakukan sebelum olahraga dimulai.', 'Olahraga tanpa pemanasan lebih aman.', 'Setelah olahraga tidak boleh minum sama sekali.'])] },
      { id: 'keseimbangan', judul: 'Gerak Keseimbangan', ikon: '🧘', ringkasan: 'Berdiri satu kaki, berjalan di atas garis, dan sikap pesawat terbang.',
        bisa: ['Mempertahankan keseimbangan tubuh'],
        langkah: [d('Latihan keseimbangan', ['Berdiri dengan satu kaki selama 10 hitungan', 'Berjalan di atas garis lurus', 'Sikap pesawat terbang: satu kaki diangkat ke belakang, tangan direntangkan', 'Berjalan sambil membawa buku di atas kepala']), tp('Pandangan lurus ke depan membantu tubuh tetap seimbang.')],
        soal: [['Agar tidak mudah jatuh saat berdiri satu kaki, pandangan sebaiknya…', 'lurus ke depan', 'ke atas langit', 'menutup mata', 'menoleh ke belakang terus']],
        resep: [P('keseimbangan', ['Berdiri satu kaki melatih keseimbangan.', 'Berjalan di atas garis lurus melatih keseimbangan.', 'Pandangan lurus ke depan membantu keseimbangan.', 'Tangan yang direntangkan membantu menjaga keseimbangan.', 'Sikap pesawat terbang melatih keseimbangan.'], ['Menutup mata membuat keseimbangan lebih mudah.', 'Keseimbangan tidak perlu dilatih.', 'Berlari cepat adalah latihan keseimbangan utama.', 'Melihat ke belakang terus membuat tubuh lebih seimbang.', 'Tangan harus dimasukkan saku agar seimbang.']),
          T([['berdiri satu kaki', 'keseimbangan'], ['berjalan di atas garis', 'keseimbangan'], ['sikap pesawat terbang', 'keseimbangan'], ['lari 50 meter', 'kecepatan'], ['lari bolak-balik cepat', 'kecepatan'], ['push-up', 'kekuatan otot lengan'], ['sit-up', 'kekuatan otot perut'], ['lari jarak jauh pelan', 'daya tahan'], ['membungkuk menyentuh ujung kaki', 'kelenturan']], ['Latihan "{a}" melatih…'], ['Contoh latihan {b} adalah…'])] },
    ] },
    { s: 2, id: 'bola-kebugaran', nama: 'Bermain Bola dan Hidup Sehat', ikon: '⚽', pelajaran: [
      { id: 'menggiring-bola', judul: 'Menggiring dan Menendang Bola', ikon: '⚽', ringkasan: 'Menggiring bola dengan kaki bagian dalam, lalu menendang ke sasaran.',
        bisa: ['Menggiring bola dengan kaki bagian dalam', 'Menendang bola ke sasaran'],
        langkah: [d('Cara menggiring bola', ['Sentuh bola pelan-pelan dengan kaki bagian dalam', 'Jaga bola tetap dekat dengan kaki', 'Pandangan sesekali ke depan']), tp('Bermain sportif: tidak mendorong atau menjegal teman.')],
        soal: [['Saat menggiring, bola sebaiknya…', 'tetap dekat dengan kaki', 'ditendang sejauh-jauhnya', 'dipegang dengan tangan', 'didiamkan']],
        resep: [T([['menggiring bola', 'mendorong bola pelan-pelan dengan kaki sambil berjalan'], ['menendang bola', 'mengayunkan kaki mengenai bola dengan kuat'], ['menghentikan bola', 'menahan bola dengan telapak kaki'], ['mengoper bola', 'menendang bola pelan ke arah teman'], ['memantulkan bola', 'mendorong bola ke lantai dengan telapak tangan']], ['Cara {a} adalah…'], ['"{b}" disebut…']),
          SIKAP('bermain bola', ['Mengoper bola kepada teman.', 'Bermain sesuai aturan.', 'Meminta maaf jika tidak sengaja menabrak teman.', 'Menghargai keputusan wasit.', 'Bergantian menjadi penjaga gawang.'], ['Menjegal teman dengan sengaja.', 'Marah saat timnya kalah.', 'Memegang bola dengan tangan saat sepak bola (bukan kiper).', 'Mendorong teman dari belakang.', 'Mengejek teman yang salah menendang.'])[0]] },
      { id: 'makanan-bergizi', judul: 'Makanan Bergizi Seimbang', ikon: '🥗', ringkasan: 'Isi Piringku: makanan pokok, lauk-pauk, sayur, dan buah.',
        bisa: ['Mengelompokkan makanan menurut zat gizinya', 'Memilih menu sehat'],
        langkah: [d('Isi Piringku', ['🍚 Makanan pokok (karbohidrat): sumber tenaga', '🍗 Lauk-pauk (protein): membangun tubuh', '🥦 Sayur dan 🍊 buah (vitamin dan mineral): menjaga kesehatan', '💧 Minum air putih yang cukup']), tp('Kurangi gula, garam, dan minyak berlebihan.')],
        soal: [['Telur termasuk sumber…', 'protein', 'karbohidrat', 'lemak saja', 'air']],
        resep: [T(GIZI, ['{a} termasuk sumber…'], ['Makanan sumber {b} adalah…']),
          P('makanan sehat', ['Sayur dan buah mengandung vitamin.', 'Nasi adalah sumber tenaga.', 'Air putih adalah minuman paling sehat.', 'Ikan dan telur membantu pertumbuhan.', 'Sarapan membuat kita bertenaga saat belajar.'], ['Minuman bersoda lebih sehat dari air putih.', 'Permen adalah sumber protein.', 'Makan sayur tidak ada manfaatnya.', 'Lebih baik tidak sarapan sebelum sekolah.', 'Makan mi instan setiap hari itu sehat.'])] },
    ] },
  ],
};


// ===================================================================== BAHAN TAMBAHAN (≥ 200 variasi per pelajaran)
const TAMBAH = {
  // Pilihan berupa kalimat yang sama dengan letak koma berbeda (hanya satu yang benar).
  'tanda-koma-pilih': [],
  'tanda-koma': [T([['Ibu menjemur baju celana dan selimut.', 'Ibu menjemur baju, celana, dan selimut.'], ['Di kebun ada mawar melati dan anggrek.', 'Di kebun ada mawar, melati, dan anggrek.'], ['Adik suka susu roti dan keju.', 'Adik suka susu, roti, dan keju.'], ['Kami bermain petak umpet lompat tali dan kelereng.', 'Kami bermain petak umpet, lompat tali, dan kelereng.'], ['Paman memelihara sapi kerbau dan domba.', 'Paman memelihara sapi, kerbau, dan domba.'], ['Budi membawa topi botol minum dan bekal.', 'Budi membawa topi, botol minum, dan bekal.']], ['Penulisan yang benar untuk "{a}" adalah…'])],
  'puisi-anak': [P('puisi', ['Puisi terdiri atas bait dan baris.', 'Rima adalah persamaan bunyi di akhir baris.', 'Puisi dibaca dengan ekspresi sesuai isinya.', 'Satu bait berisi beberapa baris.', 'Penulis puisi disebut penyair.', 'Judul puisi biasanya menggambarkan isinya.'], ['Puisi tidak memiliki baris.', 'Rima adalah jumlah bait puisi.', 'Puisi harus dibaca tanpa ekspresi.', 'Satu baris berisi beberapa bait.', 'Penulis puisi disebut wasit.', 'Puisi selalu terdiri atas satu kata.'])],
  'pesan-moral': [T([['Tokoh mengembalikan dompet yang ditemukan.', 'jujur'], ['Tokoh membantu nenek menyeberang jalan.', 'suka menolong'], ['Tokoh berlatih setiap hari sampai bisa.', 'tekun'], ['Tokoh membagi bekalnya kepada teman yang lupa membawa bekal.', 'suka berbagi'], ['Tokoh meminta maaf setelah berbuat salah.', 'berani mengakui kesalahan'], ['Tokoh menyelesaikan tugas tepat waktu.', 'disiplin'], ['Tokoh tidak mengejek teman yang kalah.', 'menghargai orang lain']], ['Dalam cerita, "{a}" Sifat baik tokoh itu adalah…'], ['Contoh perbuatan yang menunjukkan sifat {b} adalah…']),
    P('pesan cerita', ['Pesan cerita adalah pelajaran baik yang bisa kita tiru.', 'Sifat baik tokoh cerita patut dicontoh.', 'Sifat buruk tokoh cerita sebaiknya dihindari.', 'Satu cerita bisa memiliki lebih dari satu pesan.'], ['Pesan cerita selalu tentang hal buruk.', 'Sifat sombong tokoh patut ditiru.', 'Berbohong adalah pesan baik dari cerita.', 'Cerita tidak pernah memiliki pesan.'])],
  'urutan-cerita': [T([['menyiapkan pot berisi tanah', 'langkah pertama'], ['menanam biji di tanah', 'langkah kedua'], ['menyiram setiap hari', 'langkah ketiga'], ['biji tumbuh menjadi tunas', 'kejadian terakhir']], ['Menanam biji: "{a}" adalah…'], ['Menanam biji: {b} adalah…']),
    T([['pertama', 'awal cerita'], ['mula-mula', 'awal cerita'], ['kemudian', 'tengah cerita'], ['lalu', 'tengah cerita'], ['setelah itu', 'tengah cerita'], ['akhirnya', 'akhir cerita']], ['Kata "{a}" biasa dipakai di bagian…'])],
  'satuan-panjang': [{ jenis: 'konversi', satuan: [['m', 'cm', 100]], maks: 30 },
    P('mengukur panjang', ['1 meter sama dengan 100 sentimeter.', 'Penggaris dipakai untuk mengukur panjang pensil.', 'Meteran dipakai untuk mengukur panjang kelas.', 'Satuan baku hasilnya sama untuk semua orang.', 'Jengkal adalah satuan tidak baku.', 'Mengukur dimulai dari angka 0 pada penggaris.'], ['1 meter sama dengan 10 sentimeter.', 'Timbangan dipakai untuk mengukur panjang.', 'Jengkal adalah satuan baku.', 'Hasil mengukur dengan jengkal selalu sama untuk semua orang.', 'Mengukur dimulai dari angka 5 pada penggaris.', 'Jam dipakai untuk mengukur panjang meja.'])],
  'satuan-berat': [T([['timbangan badan', 'mengukur berat badan'], ['timbangan kue', 'menimbang bahan kue'], ['timbangan gantung', 'menimbang barang di pasar'], ['penggaris', 'mengukur panjang'], ['meteran', 'mengukur panjang'], ['jam', 'mengukur waktu']], ['Kegunaan {a} adalah…'], ['Alat untuk {b} adalah…'])],
  'uang': [T([['Rp100', 'uang koin'], ['Rp200', 'uang koin'], ['Rp500', 'uang koin'], ['Rp2.000', 'uang kertas'], ['Rp5.000', 'uang kertas'], ['Rp10.000', 'uang kertas'], ['Rp20.000', 'uang kertas'], ['Rp50.000', 'uang kertas'], ['Rp100.000', 'uang kertas']], ['{a} berupa…'], ['Contoh {b} adalah…'])],
  'sisi-sudut': [T([['segitiga', '3 sudut'], ['persegi', '4 sudut'], ['segi lima', '5 sudut'], ['segi enam', '6 sudut'], ['segi delapan', '8 sudut'], ['lingkaran', 'tidak bersudut']], ['Bangun {a} memiliki…'], ['Bangun yang memiliki {b} adalah…']),
    T([['papan tulis', 'persegi panjang'], ['ubin lantai', 'persegi'], ['penggaris segitiga', 'segitiga'], ['jam dinding', 'lingkaran'], ['sarang lebah', 'segi enam'], ['rambu berhenti (STOP)', 'segi delapan'], ['pintu', 'persegi panjang'], ['koin', 'lingkaran']], ['Bentuk {a} adalah…'])],
  'bunyi-sila': [P('Pancasila', ['Pancasila adalah dasar negara Indonesia.', 'Pancasila memiliki lima sila.', 'Bintang adalah simbol sila pertama.', 'Sila ketiga berbunyi Persatuan Indonesia.', 'Pancasila menjadi pedoman hidup bangsa Indonesia.', 'Lambang negara Indonesia adalah Garuda Pancasila.'], ['Pancasila memiliki tiga sila.', 'Rantai adalah simbol sila kelima.', 'Sila pertama berbunyi Persatuan Indonesia.', 'Pancasila adalah lagu kebangsaan.', 'Simbol sila ketiga adalah bintang.', 'Pancasila hanya berlaku untuk orang dewasa.'])],
  'mencetak': [T([['cap jari', 'jari tangan'], ['cap daun', 'daun'], ['cap pelepah pisang', 'potongan pelepah pisang'], ['cap kentang', 'potongan kentang'], ['cap tutup botol', 'tutup botol bekas']], ['Cetakan untuk membuat {a} adalah…'], ['Karya cetak dengan cetakan {b} disebut…'])],
  'bahan-alam': [P('bahan alam', ['Daun kering bisa dibuat kolase.', 'Biji-bijian bisa dibuat mozaik.', 'Kulit kerang bisa dijadikan hiasan.', 'Bahan alam berasal dari alam sekitar.', 'Ranting kayu bisa dibuat bingkai.'], ['Plastik termasuk bahan alam.', 'Bahan alam hanya bisa dibeli di toko elektronik.', 'Daun kering tidak bisa dipakai untuk berkarya.', 'Kerang berasal dari pabrik.', 'Kain flanel adalah bahan alam.'])],
  'menggiring-bola': [P('aturan sepak bola sederhana', ['Hanya penjaga gawang yang boleh memegang bola di daerahnya.', 'Gol terjadi jika bola masuk gawang lawan.', 'Wasit memimpin jalannya pertandingan.', 'Pemain tidak boleh menjegal lawan.', 'Bola dioper dengan kaki.'], ['Semua pemain boleh memegang bola dengan tangan.', 'Gol terjadi jika bola keluar lapangan.', 'Menjegal lawan diperbolehkan.', 'Pertandingan tidak memerlukan wasit.', 'Bola harus selalu dibawa dengan tangan.'])],
};
const varianKoma = (benda, awal) => {
  const [x, y, z] = benda;
  return { benar: `${awal} ${x}, ${y}, dan ${z}.`, salah: [`${awal} ${x} ${y} dan ${z}.`, `${awal}, ${x} ${y}, dan ${z}.`, `${awal} ${x}, ${y}, dan, ${z}.`, `${awal} ${x}, ${y} dan ${z},`, `${awal} ${x} ,${y} , dan ${z}.`, `${awal} ${x}, ${y}, dan ${z}`, `${awal} ${x}. ${y}. dan ${z}.`] };
};
for (const [awal, benda] of [['Ibu membeli', ['bayam', 'wortel', 'tomat']], ['Di kelas ada', ['meja', 'kursi', 'lemari']], ['Aku suka', ['apel', 'jeruk', 'pisang']], ['Kakek memelihara', ['ayam', 'bebek', 'kambing']], ['Rani membawa', ['buku', 'pensil', 'penggaris']], ['Kami menanam', ['cabai', 'terong', 'kacang']], ['Ayah memperbaiki', ['meja', 'pintu', 'jendela']], ['Nenek memasak', ['sayur asem', 'ikan goreng', 'sambal']], ['Di pantai ada', ['pasir', 'kerang', 'ombak']], ['Adik menggambar', ['rumah', 'pohon', 'matahari']]]) {
  const v = varianKoma(benda, awal);
  TAMBAH['tanda-koma'].push({ jenis: 'pernyataan', topik: `penulisan kalimat "${awal} ${benda.join(' ')}"`, benar: [v.benar], salah: v.salah });
}
TAMBAH['urutan-cerita'].push(P('kata urutan', ['"Pertama" dipakai untuk kejadian awal.', '"Kemudian" dipakai untuk kejadian berikutnya.', '"Akhirnya" dipakai untuk kejadian terakhir.', '"Setelah itu" menunjukkan kejadian sesudahnya.', '"Mula-mula" sama artinya dengan "pertama".'], ['"Akhirnya" dipakai untuk kejadian awal.', '"Pertama" dipakai untuk kejadian terakhir.', '"Mula-mula" artinya terakhir.', '"Kemudian" dipakai sebelum kejadian pertama.', 'Kata urutan tidak berguna dalam cerita.']));
TAMBAH['satuan-berat'].push(T([['sekarung beras', 'kilogram (kg)'], ['semangka', 'kilogram (kg)'], ['kambing', 'kilogram (kg)'], ['berat badanmu', 'kilogram (kg)'], ['sekeranjang mangga', 'kilogram (kg)'], ['sebuah karet gelang', 'gram (g)'], ['sebutir permen', 'gram (g)'], ['sebuah koin', 'gram (g)'], ['sebatang pensil', 'gram (g)'], ['selembar kertas', 'gram (g)']], ['Satuan yang paling cocok untuk berat {a} adalah…'], ['Benda yang beratnya cocok diukur dalam {b} adalah…']));
TAMBAH['mencetak'].push(P('alat dan bahan mencetak', ['Cat air bisa dipakai untuk mencetak.', 'Kentang bisa dipotong menjadi cap.', 'Pisau dipakai oleh orang dewasa untuk memotong cetakan.', 'Kertas gambar dipakai sebagai alas hasil cetak.', 'Tangan dicuci setelah mencetak.'], ['Anak boleh bermain pisau tanpa pengawasan.', 'Cat dioleskan ke mata agar warnanya cerah.', 'Hasil cetakan langsung digulung walau basah.', 'Mencetak hanya bisa memakai tinta printer.', 'Tangan tidak perlu dicuci setelah mencetak.']));
for (const m of [bahasaIndonesia, matematika, pancasila, seniRupa, pjok])
  for (const b of m.bab) for (const pl of b.pelajaran) if (TAMBAH[pl.id]) pl.resep = [...(pl.resep ?? []), ...TAMBAH[pl.id]];

export default {
  dir: '03-sd/02-kelas-2',
  info: { nama: 'Kelas 2', ikon: '2️⃣', keterangan: 'Fase A · Membaca lancar, bilangan sampai 1.000, pecahan, dan budaya' },
  bank: bankDasar,
  permainan: permainanSD,
  mapel: [bahasaIndonesia, matematika, pancasila, seniRupa, pjok],
};
