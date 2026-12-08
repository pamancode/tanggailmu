// Tipe data konten pelajaran.
// Bentuknya sama dengan file JSON di folder src/content.
// Hierarki: jenjang → jalur (tingkat/jurusan/bidang) → mapel → bab → pelajaran → soal.

export type Status = 'aktif' | 'segera';
/** Gaya tampilan: "anak" = tombol besar & ceria, "remaja"/"dewasa" = lebih rapi. */
export type Gaya = 'anak' | 'remaja' | 'dewasa';

/** Lencana otomatis: didapat saat semua pelajaran di folder tersebut selesai. */
export interface InfoLencana {
  nama: string;
  ikon: string;
}

export interface InfoJenjang {
  jenis: 'jenjang';
  nama: string;
  ikon: string;
  keterangan?: string;
  status: Status;
  gaya: Gaya;
  warna?: string;
  /** Judul halaman pilih jalur, mis. "Pilih jurusan" untuk SMK. */
  labelJalur?: string;
  /** true = ditampilkan terpisah sebagai bagian khusus (mis. Belajar Bahasa untuk semua umur). */
  terpisah?: boolean;
}

export interface InfoJalur {
  jenis: 'jalur';
  nama: string;
  ikon?: string;
  singkatan?: string;
  keterangan?: string;
  status: Status;
}

export interface InfoMapel {
  jenis: 'mapel';
  nama: string;
  ikon: string;
  warna?: string;
  keterangan?: string;
  lencana?: InfoLencana;
}

export interface InfoBab {
  jenis: 'bab';
  nama: string;
  ikon?: string;
  lencana?: InfoLencana;
  /** Semester (1, 2, … 8 untuk kuliah). Halaman menampilkan judul semester saat nilainya berganti. */
  semester?: number;
  /** Bab penilaian akhir semester (ditandai 📝, tidak diberi nomor bab). */
  ulangan?: boolean;
}

// ---------- Langkah materi ----------
// Setiap langkah boleh punya "suara" (teks yang dibacakan) dan "audio"
// (file cadangan di folder public/, dipakai jika perangkat tidak punya suara bahasa Indonesia).
interface DasarLangkah {
  suara?: string;
  audio?: string;
}

export type Langkah = DasarLangkah &
  (
    | { jenis: 'teks'; isi: string; judul?: string }
    | { jenis: 'contoh'; judul: string; isi: string }
    | { jenis: 'daftar'; judul?: string; butir: string[] }
    | { jenis: 'tips'; isi: string }
    /** Kartu frasa bahasa asing: tulisan asli, cara baca, arti, dan pengucapan (kode bahasa mis. "ja-JP"). */
    | { jenis: 'frasa'; asing: string; baca?: string; arti: string; lang: string }
    | { jenis: 'kartu-huruf'; huruf: string; gambar: string; kata: string }
    | { jenis: 'suku-kata'; judul?: string; suku: string[] }
    | { jenis: 'kata'; kata: string; suku: string[]; gambar: string }
    | { jenis: 'kalimat'; kalimat: string; gambar?: string }
    | { jenis: 'kartu-angka'; angka: number; benda?: string }
    | { jenis: 'hitung-benda'; benda: string; kiri: number; operasi: '+' | '-'; kanan: number }
    | { jenis: 'nilai-tempat'; angka: number }
    | { jenis: 'papan-angka'; sampai: number }
  );

// ---------- Soal latihan ----------
interface DasarSoal {
  suara?: string;
  audio?: string;
  /** Kalimat suara yang dirangkai dari beberapa potongan, mis. ["Mana huruf", "B"] (dipakai soal acak). */
  suaraBagian?: string[];
  /** true = soal tidak dibacakan (mis. kosakata bahasa Inggris). */
  tanpaSuara?: boolean;
  /** Penanda unik soal acak (agar tidak muncul dua kali dalam satu latihan). */
  id?: string;
}

export type Soal = DasarSoal &
  (
    | { jenis: 'dengar-pilih'; suara: string; pilihan: string[]; jawaban: number }
    | {
        jenis: 'pilih-gambar';
        tanya: string;
        /** Kata/kalimat yang harus dibaca anak (ditampilkan besar). */
        kata?: string;
        pilihan: { gambar: string; teks?: string }[];
        jawaban: number;
      }
    | {
        jenis: 'pilihan-ganda';
        tanya: string;
        gambar?: string;
        pilihan: string[];
        jawaban: number;
        /** Penjelasan singkat, tampil setelah dijawab benar (agar paham, bukan sekadar hafal). */
        penjelasan?: string;
        /** Tombol pengucapan bahasa asing (suara perangkat). */
        lafal?: { teks: string; lang: string };
      }
    | {
        jenis: 'hitung-benda';
        benda: string;
        kiri: number;
        operasi?: '+' | '-';
        kanan?: number;
        pilihan: number[];
        jawaban: number;
      }
    | {
        jenis: 'susun-kata';
        gambar: string;
        /** Potongan dalam URUTAN BENAR; aplikasi yang mengacaknya. */
        suku: string[];
        pemisah?: string;
        tanya?: string;
      }
  );

export interface DataPelajaran {
  judul: string;
  ikon?: string;
  menit?: number;
  ringkasan?: string;
  /** Tujuan belajar: "Setelah pelajaran ini kamu bisa …" */
  tujuan?: string[];
  langkah: Langkah[];
  /** Soal tetap (ditulis manual). */
  latihan: Soal[];
  /** Resep soal acak dari bank soal jalur (lihat _bank.json). */
  bank?: ResepSoal[];
  /** Jumlah soal per latihan (bawaan 6 jika ada bank). */
  jumlahSoal?: number;
}

// ---------- Bank soal (soal acak) ----------
/** Bahan bank soal satu jalur, dari file _bank.json. Semua bagian boleh dikosongkan jika tidak dipakai. */
export interface BankSoal {
  kata: { kata: string; suku: string[]; gambar: string }[];
  benda: string[];
  nama: string[];
  barang: { nama: string; gambar: string }[];
  kalimat: string[];
  /** Kosakata bahasa Inggris: { id: "buku", en: "book" } */
  kosakata: { id: string; en: string }[];
  /** Soal fakta/konsep: satu jawaban benar + beberapa pengecoh (dipilih acak). */
  fakta: { kelompok?: string; tanya: string; jawab: string; salah: string[]; gambar?: string; penjelasan?: string; tanpaSuara?: boolean }[];
  /** Kamus bahasa asing: { id: "terima kasih", asing: "ありがとう", baca: "arigatō", tema: "salam", level: "a1" } */
  kamus: { id: string; asing: string; baca?: string; tema: string; level: string }[];
}

/** Resep soal acak. Setiap kali latihan dibuka, aplikasi merakit soal baru dari resep ini. */
export type ResepSoal =
  // Membaca
  | { jenis: 'dengar-huruf'; huruf: string }
  | { jenis: 'huruf-awal'; huruf: string }
  | { jenis: 'dengar-suku'; konsonan: string }
  | { jenis: 'dengar-kata'; suku?: number }
  | { jenis: 'baca-gambar'; suku?: number }
  | { jenis: 'susun-kata'; suku?: number }
  | { jenis: 'suku-hilang'; suku?: number }
  | { jenis: 'jumlah-suku' }
  | { jenis: 'baca-kalimat' }
  // Berhitung
  | { jenis: 'hitung-benda'; min: number; maks: number }
  | { jenis: 'dengar-angka'; maks: number }
  | { jenis: 'tambah'; maks: number; benda?: boolean }
  | { jenis: 'kurang'; maks: number; benda?: boolean }
  | { jenis: 'bandingkan'; maks: number }
  | { jenis: 'urutan'; maks: number }
  | { jenis: 'nilai-tempat'; maks: number }
  | { jenis: 'loncat'; langkah: number[] }
  | { jenis: 'cerita'; operasi: '+' | '-'; maks: number }
  | { jenis: 'kali'; maks: number }
  | { jenis: 'bagi'; maks: number }
  // SMP – SMA
  | { jenis: 'bilangan-bulat'; maks: number }
  | { jenis: 'plsv'; maks: number }
  | { jenis: 'akar-kuadrat'; maks: number }
  | { jenis: 'newton' }
  // Kuliah
  | { jenis: 'statistik' }
  | { jenis: 'turunan' }
  // SMK
  | { jenis: 'subnet' }
  | { jenis: 'bep' }
  | { jenis: 'akuntansi' }
  // Dewasa & bahasa
  | { jenis: 'persen' }
  | { jenis: 'anggaran' }
  | { jenis: 'kosakata'; arah?: 'id-en' | 'en-id' }
  | { jenis: 'fakta'; kelompok?: string }
  | { jenis: 'dengar-gambar' }
  | { jenis: 'biner' }
  | { jenis: 'ohm' }
  | { jenis: 'resep-skala' }
  | { jenis: 'kamus'; level: string; tema?: string; nama: string; lang: string }
  // Umum (semua mapel): bahannya ditulis langsung di resep.
  /** Pernyataan benar/salah: soal "mana yang benar/salah" dirakit acak dari daftar pernyataan. */
  | { jenis: 'pernyataan'; topik: string; benar: string[]; salah: string[]; tanpaSuara?: boolean }
  /** Data berpasangan [a, b]: ditanyakan bolak-balik. Template memakai {a} atau {b}. */
  | { jenis: 'tabel'; baris: [string, string][]; tanyaB: string[]; tanyaA?: string[]; tanpaSuara?: boolean }
  // Matematika sekolah
  /** Nilai angka pada bilangan, mis. "Nilai angka 4 pada 345 adalah…" → 40. */
  | { jenis: 'nilai-angka'; maks: number }
  /** Menjumlahkan uang rupiah (koin & kertas) sampai `maks`. */
  | { jenis: 'uang'; maks: number }
  /** Membaca jam dari posisi jarum. menit: 60 = jam tepat, 30 = setengah, 15 = seperempat, 5 = per lima menit. */
  | { jenis: 'jam'; menit: 60 | 30 | 15 | 5 }
  /** Konversi satuan: [satuan besar, satuan kecil, pengali], mis. ["m", "cm", 100]. */
  | { jenis: 'konversi'; satuan: [string, string, number][]; maks: number }
  /** Membaca data piktogram sederhana dari benda di bank. */
  | { jenis: 'data'; maks: number }
  /** Faktor, kelipatan, KPK, dan FPB. mode: daftar mode yang dipakai (bawaan semua). */
  | { jenis: 'faktor-kelipatan'; maks: number; mode?: ('faktor' | 'kelipatan' | 'kpk' | 'fpb' | 'prima')[] }
  /** Keliling dan luas persegi/persegi panjang (dan segitiga siku-siku jika `segitiga`). */
  | { jenis: 'keliling-luas'; maks: number; segitiga?: boolean }
  /** Pecahan senilai, penyederhanaan, dan pecahan desimal. */
  | { jenis: 'pecahan'; mode?: ('senilai' | 'sederhana' | 'desimal' | 'banding' | 'tambah' | 'tambah-beda' | 'kurang-beda' | 'kali' | 'campuran' | 'persen')[] }
  /** Soal terapan: volume kubus/balok, kecepatan-jarak-waktu, skala peta, debit. */
  | { jenis: 'terapan'; mode?: ('volume' | 'kecepatan' | 'skala' | 'debit' | 'lingkaran' | 'tabung' | 'prisma' | 'luas-permukaan')[] };

// ---------- Permainan ----------
export type Permainan =
  | { id: string; jenis: 'cocokkan'; judul: string; ikon: string; keterangan?: string; pasangan: [string, string][] }
  | {
      id: string;
      jenis: 'balon';
      judul: string;
      ikon: string;
      keterangan?: string;
      ronde: { suara: string; audio?: string; benar: string; salah: string[] }[];
    }
  | {
      id: string;
      jenis: 'susun-kata';
      judul: string;
      ikon: string;
      keterangan?: string;
      kata: { gambar: string; suku: string[]; pemisah?: string }[];
    }
  /** ⚡ Kuis Kilat & 🌧️ Hujan Jawaban: soal tak terbatas dari resep bank soal jalur ini. */
  | { id: string; jenis: 'kilat' | 'hujan'; judul: string; ikon: string; keterangan?: string; resep: ResepSoal[]; detik?: number }
  /** 🧪 Lab Kimia virtual. */
  | { id: string; jenis: 'lab-kimia'; judul: string; ikon: string; keterangan?: string }
  /** 🏃 Lari Pintar & ✈️/🚀 Terbang Pintar: game arena dengan soal dari bank soal jalur. Tema mengikuti jenjang. */
  | { id: string; jenis: 'lari'; judul: string; ikon: string; keterangan?: string; resep: ResepSoal[]; tema?: 'kebun' | 'kota' | 'malam' }
  | { id: string; jenis: 'terbang'; judul: string; ikon: string; keterangan?: string; resep: ResepSoal[]; tema?: 'pesawat' | 'roket' | 'roket-cepat' };

// ---------- Hasil olahan katalog (dipakai komponen) ----------
export interface Pelajaran extends DataPelajaran {
  /** ID unik, mis. "sd.awal.membaca.huruf.huruf-vokal" (dipakai untuk menyimpan progres). */
  id: string;
  slug: string;
  jenjangId: string;
  jalurId: string;
  mapelId: string;
  babId: string;
}

export interface Bab {
  id: string;
  kunci: string; // "sd.awal.membaca.huruf"
  info: InfoBab;
  pelajaran: Pelajaran[];
}

export interface Mapel {
  id: string;
  kunci: string; // "sd.awal.membaca"
  info: InfoMapel;
  bab: Bab[];
}

export interface Jalur {
  id: string;
  kunci: string; // "sd.awal"
  info: InfoJalur;
  mapel: Mapel[];
  permainan: Permainan[];
  bank?: BankSoal;
}

export interface Jenjang {
  id: string;
  info: InfoJenjang;
  jalur: Jalur[];
}
