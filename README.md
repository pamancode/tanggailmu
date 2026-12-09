<div align="center">

<img src="web/public/ikon/ikon-192.png" alt="Logo Tangga Ilmu" width="110">

# 🪜 Tangga Ilmu

**Aplikasi belajar gratis untuk semua kalangan, dari PAUD sampai Dewasa.**
<br>Bisa offline · tanpa iklan · tanpa pelacak · tanpa mengumpulkan data pribadi

[![Coba demo](https://img.shields.io/badge/▶%20Coba-Demo-2ea44f?style=for-the-badge&logo=github)](https://pamancode.github.io/tanggailmu/)
[![Lisensi kode MIT](https://img.shields.io/badge/Kode-MIT-blue?style=for-the-badge)](LICENSE)
[![Lisensi materi CC BY 4.0](https://img.shields.io/badge/Materi-CC%20BY%204.0-lightgrey?style=for-the-badge&logo=creativecommons)](LICENSE-KONTEN.md)
[![Status demo](https://img.shields.io/github/actions/workflow/status/pamancode/tanggailmu/pages.yml?style=for-the-badge&label=Demo)](https://github.com/pamancode/tanggailmu/actions/workflows/pages.yml)

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-000000?logo=rust&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8?logo=pwa&logoColor=white)
![Android](https://img.shields.io/badge/Android-APK-3DDC84?logo=android&logoColor=white)
![Commit terakhir](https://img.shields.io/github/last-commit/pamancode/tanggailmu?label=update%20terakhir)

[**Coba Demo**](https://pamancode.github.io/tanggailmu/) · [Fitur](#-fitur) · [Mulai](#-mulai-cepat) · [Tambah Materi](#-menambah-materi-tanpa-ngoding) · [Kontribusi](CONTRIBUTING.md) · [Lapor Masalah](https://github.com/pamancode/tanggailmu/issues)

</div>

<p>
  <img src="docs/screenshots/beranda-laptop.jpg" alt="Halaman pembuka Tangga Ilmu di laptop" width="49%">
  <img src="docs/screenshots/jenjang-laptop.jpg" alt="Beranda: sapaan dan pilihan jenjang" width="49%">
</p>
<p>
  <img src="docs/screenshots/tampilan-hp.jpg" alt="Tampilan di HP: beranda, daftar pelajaran, dan game Lari di Kebun" width="64%">
  <img src="docs/screenshots/game-roket.jpg" alt="Game Roket Angkasa" width="34%">
</p>

---

## 📖 Daftar isi

- [Sekilas](#-sekilas)
- [Fitur](#-fitur)
- [Mulai cepat](#-mulai-cepat)
- [Struktur proyek](#-struktur-proyek)
- [Menambah materi](#-menambah-materi-tanpa-ngoding)
- [Akun & login Google](#-akun--login-google)
- [Aplikasi Android (APK)](#-aplikasi-android-apk)
- [Online lewat Cloudflare Tunnel](#-online-lewat-cloudflare-tunnel-gratis)
- [Prinsip](#-prinsip)
- [Ikut membantu](#-ikut-membantu)
- [Lisensi](#-lisensi)

## 💡 Sekilas

| | |
| --- | --- |
| 🎒 **9 jalur belajar** | PAUD, TK, SD, SMP, SMA, SMK (6 jurusan), Kuliah, Dewasa, dan Belajar Bahasa |
| 🌍 **8 bahasa asing** | Inggris, Mandarin, Jepang, Korea, Jerman, Arab, Prancis, Spanyol (A1 sampai C2) |
| 🎲 **Puluhan ribu variasi soal** | Soal dirakit ulang setiap kali latihan dibuka |
| 🎮 **Game** | Taman Bermain, Lari Pintar, Pesawat Kertas, dan Roket Angkasa |
| 🔊 **Dibacakan** | Memakai suara bawaan perangkat, bisa tanpa internet |
| 👨‍👩‍👧 **Halaman orang tua** | Dikunci PIN, berisi progres tiap anak dan pengaturan |
| 📴 **Offline** | Setelah dibuka sekali, tetap jalan tanpa internet. Ada juga versi Android |

> Demo online tidak memakai server, jadi fitur akun disembunyikan dan progres tersimpan di perangkat.
> Mau ikut menambah materi? Baca [CONTRIBUTING.md](CONTRIBUTING.md), tidak perlu bisa ngoding.

## ✨ Fitur

- **Profil**: satu perangkat bisa punya banyak profil (nama panggilan + avatar emoji).
- **Jenjang**: PAUD → TK → SD → SMP → SMA → SMK → Kuliah → Dewasa. Semuanya aktif, dan pengguna bebas memilih.
- **🌍 Belajar Bahasa** (terpisah dari jenjang sekolah, untuk semua umur): Inggris, Mandarin, Jepang, Korea, Jerman, Arab, Prancis, Spanyol.
  Setiap bahasa punya 6 tingkat (A1 Pemula → C2 Ahli). Isinya kosakata per tema dengan cara baca dan tombol 🔊, tata bahasa, dan ujian per tingkat.
- **📋 Silabus**: setiap jalur punya halaman silabus berisi mapel → bab → pelajaran, lengkap dengan ringkasan dan tujuan belajarnya.
  Setiap pelajaran juga menampilkan "🎯 Setelah pelajaran ini kamu bisa…" dan letaknya (mapel › bab › pelajaran ke berapa).
- **Suara**: PAUD–SD dibacakan otomatis, sedangkan SMP ke atas dibacakan saat tombol 🔊 ditekan. Semuanya memakai suara perangkat yang paling natural.
- **Membaca**: huruf A–Z → suku kata → kata → kalimat → cerita pendek, dengan gambar dan suara.
- **SMP–Dewasa**: aljabar, statistika, turunan, fisika, subnetting, akuntansi, BEP, literasi keuangan & digital, bahasa Inggris, dan lain-lain.
- **Berhitung**: angka 1–10, puluhan & satuan, papan seratus, penjumlahan & pengurangan dengan benda.
- **Latihan** di akhir setiap pelajaran, dengan umpan balik ramah ("Hebat!", "Ayo coba lagi!") dan tanpa hukuman.
- **Bank soal acak**: soal dirakit ulang setiap kali latihan dibuka, dan urutan pilihan jawabannya juga diacak. Saat ini tersedia ±6.000 variasi soal Membaca dan ±35.000 variasi soal Berhitung, bertema kekinian (robot, roket, dino, gim, piza, dan lainnya).
- **🎲 Tantangan Acak**: 10 soal acak dari seluruh bank soal satu mapel.
- **Taman Bermain**: Cocokkan Pasangan, Pecahkan Balon, Susun Kata, Kuis Kilat, Hujan Jawaban, Lab Kimia.
- **Game arena** (otomatis ada di setiap kelas/jurusan yang punya Kuis Kilat atau Hujan Jawaban, soalnya diambil dari soal acak yang sama; PAUD & TK belum punya):
  - 🏃 **Lari Pintar**: berlari di jalan tiga jalur dan pindah ke gerbang jawaban yang benar.
    Temanya mengikuti jenjang: *Lari di Kebun* (SD), *Lari di Kota* (SMP–SMK & Belajar Bahasa), *Lari Malam* (Kuliah & Dewasa).
  - ✈️ **Pesawat Kertas** (SD) / 🚀 **Roket Angkasa** (SMP ke atas): ketuk untuk terbang lewat celah jawaban yang benar.
  - Makin banyak jawaban benar, makin cepat. Ada nyawa, level, bintang bonus, dan rekor pribadi.
- **Bintang 1–5 & lencana** untuk menambah semangat (100% = 5 bintang, ≥80% = 4, ≥60% = 3, ≥40% = 2, sisanya 1).
- **Akun (opsional)**: daftar dengan email + kata sandi, atau dengan akun Google. Progres tersimpan di server dan tersinkron
  antar perangkat. Tanpa akun pun semua fitur tetap jalan, dan progres tersimpan di perangkat itu saja.
  Yang disimpan hanya email dan progres belajar.
- **Halaman orang tua** (dikunci PIN orang tua 4 angka; sebelum ada PIN, dibuka dengan soal perkalian. Lupa PIN? Jawab soal perkalian yang lebih sulit lalu buat PIN baru): progres tiap anak, saran pelajaran untuk diulang, pengaturan suara & ukuran huruf.
- **Offline**: setelah dibuka sekali, aplikasi tetap jalan tanpa internet.
- **Tampilan**: di HP seperti aplikasi anak, di laptop seperti situs dokumentasi (menu samping, jejak halaman, kolom pencarian).

## 🚀 Mulai cepat

Cukup install **Docker Desktop**. Node.js tidak perlu.

<details>
<summary>📦 Cara install Docker Desktop (Windows, Mac, Linux)</summary>

Kamu **tidak perlu** menginstall Node.js. Cukup Docker.

**Windows**
1. Buka <https://www.docker.com/products/docker-desktop/> → unduh *Docker Desktop for Windows*.
2. Jalankan installer. Jika diminta, centang **Use WSL 2**.
3. Restart komputer, lalu buka **Docker Desktop** dan tunggu sampai tulisan *Engine running*.

**Mac**
1. Unduh *Docker Desktop for Mac* dari alamat yang sama (pilih **Apple Silicon** untuk M1/M2/M3/M4, atau **Intel**).
2. Buka file `.dmg`, seret Docker ke folder *Applications*, lalu jalankan.

**Linux (Ubuntu)** — ikuti <https://docs.docker.com/engine/install/ubuntu/>.

Cek apakah Docker sudah siap. Buka **Terminal** (Mac/Linux) atau **PowerShell** (Windows), ketik:

```bash
docker --version
docker compose version
```

Jika keduanya menampilkan nomor versi, Docker siap dipakai.

</details>

Buka Terminal/PowerShell **di folder proyek ini** (folder yang berisi `docker-compose.yml`).

| Tujuan | Mac / Linux | Windows (PowerShell) |
|---|---|---|
| Mode pengembangan (hot reload) | `make dev` | `.\scripts\jalankan.ps1 dev` |
| Mode produksi (Nginx) | `make prod` | `.\scripts\jalankan.ps1 prod` |
| Lihat log | `make logs` | `.\scripts\jalankan.ps1 logs` |
| Hentikan | `make stop` | `.\scripts\jalankan.ps1 stop` |

Setelah berjalan, buka **http://localhost:9080** di browser.

- **Mode pengembangan:** setiap kali file di `web/src` disimpan, halaman di browser langsung berubah.
- **Mode produksi:** versi yang sudah dioptimalkan, sama seperti yang akan dipakai pengguna.
- Pertama kali dijalankan butuh beberapa menit (mengunduh image). Berikutnya jauh lebih cepat.

> **Windows:** jika muncul *"running scripts is disabled"*, jalankan sekali:
> `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

> **Mac/Linux tanpa `make`:** pakai `bash scripts/jalankan.sh dev` (atau `prod`).

<details>
<summary>📱 Membuka dari HP di WiFi yang sama</summary>

1. Pastikan HP dan laptop tersambung ke **WiFi yang sama**.
2. Script akan menampilkan alamatnya, misalnya `http://192.168.1.30:9080`. Ketik alamat itu di browser HP.
3. Jika tidak bisa terbuka, izinkan Docker di **firewall** laptop.

> Catatan: fitur *install ke layar HP* dan *offline* butuh alamat `localhost` atau `https://`.
> Lewat alamat IP biasa, aplikasi tetap bisa dibuka dan dicoba, tetapi belum bisa di-install.

</details>

<details>
<summary>🔌 Mengganti port</summary>

Port default **9080**. Untuk menggantinya, buka file `.env` (dibuat otomatis saat pertama
kali menjalankan) dan ubah:

```
APP_PORT=9200
```

Lalu jalankan ulang (`make dev` / `make prod`). Tidak perlu mengubah kode.

Jika port yang dipilih sedang dipakai program lain, script otomatis mencari port kosong
berikutnya (9081, 9082, …) dan mencatatnya di `.env`.

</details>

## 📁 Struktur proyek

```
tanggailmu/
├─ docker-compose.yml     # profile "dev" & "prod"
├─ Makefile               # make dev / prod / stop / logs
├─ .env.example           # contoh pengaturan port
├─ scripts/               # jalankan.sh (Mac/Linux), jalankan.ps1 (Windows)
├─ web/                   # aplikasi React + Vite + TypeScript + Tailwind (PWA)
│  ├─ Dockerfile          # stage dev → build → prod (Nginx)
│  ├─ nginx.conf
│  └─ src/
│     ├─ app/             # App, router, layout
│     ├─ shared/          # komponen & fungsi yang dipakai banyak fitur
│     ├─ features/        # satu folder per fitur (profil, jenjang, membaca, …)
│     └─ content/         # MATERI PELAJARAN (file JSON)
└─ backend/               # server Rust (akun & sinkron progres) + database PostgreSQL
```

## 📝 Menambah materi (tanpa ngoding)

Semua materi ada di `web/src/content/`. **Folder menentukan susunan**, dan setiap file `.json` adalah satu pelajaran:

```
web/src/content/
└─ 03-sd/                         ← jenjang      (_info.json: "jenis": "jenjang")
   └─ 01-kelas-1/                 ← jalur        (_info.json: "jenis": "jalur")
      ├─ _permainan.json          ← daftar permainan
      ├─ _bank.json               ← bahan soal acak
      └─ 01-bahasa-indonesia/     ← mapel        (_info.json: "jenis": "mapel")
         └─ 02-huruf-vokal-konsonan/   ← bab     (_info.json: "jenis": "bab")
            ├─ 01-huruf-vokal.json     ← pelajaran
            └─ 02-konsonan-b-h.json
```

- Angka di depan nama (`01-`, `02-`) menentukan **urutan** tampil. Angka ini tidak ikut menjadi ID.
- Setiap folder wajib punya `_info.json`.
- Untuk membuka jenjang atau jalur baru, ubah `"status": "segera"` menjadi `"aktif"`.
- SMK memakai jalur sebagai **jurusan** (`06-smk/02-tkj/...`), Kuliah memakai jalur sebagai **bidang**.
- Tambahkan `"lencana": { "nama": "...", "ikon": "..." }` di `_info.json` mapel atau bab. Lencana itu otomatis didapat saat semua pelajaran di dalamnya selesai.

<details>
<summary>Contoh file pelajaran</summary>

```json
{
  "judul": "Huruf A I U E O",
  "ikon": "🅰️",
  "menit": 5,
  "ringkasan": "Lima huruf vokal dan contoh katanya.",
  "langkah": [
    { "jenis": "kartu-huruf", "huruf": "A", "gambar": "🐔", "kata": "Ayam" },
    { "jenis": "teks", "isi": "Ayo kita latihan!" }
  ],
  "latihan": [
    { "jenis": "dengar-pilih", "suara": "Mana huruf A?", "pilihan": ["A", "I", "U"], "jawaban": 0 }
  ]
}
```

`"jawaban"` adalah **urutan pilihan yang benar, dihitung mulai dari 0** (0 = pilihan pertama).

Tambahkan juga `"tujuan": ["Menyebut …", "Menghitung …"]` agar muncul di kotak "🎯 Setelah pelajaran ini kamu bisa" dan di halaman Silabus.

Langkah `frasa` (untuk Belajar Bahasa) berisi kata/kalimat asing beserta cara bacanya:
`{ "jenis": "frasa", "asing": "こんにちは", "baca": "konnichiwa", "arti": "halo", "lang": "ja-JP" }`.
`lang` menentukan suara perangkat yang dipakai saat tombol 🔊 ditekan.

**Jenis langkah materi:** `teks`, `contoh`, `daftar`, `tips`, `frasa`, `kartu-huruf`, `suku-kata`, `kata`, `kalimat`, `kartu-angka`, `hitung-benda`, `nilai-tempat`, `papan-angka`.

**Jenis soal:** `dengar-pilih`, `pilih-gambar`, `pilihan-ganda`, `hitung-benda`, `susun-kata`.

**Jenis permainan** (di `_permainan.json`): `cocokkan`, `balon`, `susun-kata`, `kilat` (Kuis Kilat), `hujan` (Hujan Jawaban), `lab-kimia`. Game `lari` dan `terbang` tidak perlu ditulis, karena dibuat otomatis dari soal Kuis Kilat/Hujan Jawaban.

Contoh lengkap setiap jenis bisa dilihat di file-file `web/src/content/03-sd/01-kelas-1/` dan `web/src/content/02-tk/01-umum/`.

</details>

<details>
<summary>Bank soal acak</summary>

File `_bank.json` di folder jalur (misalnya `03-sd/01-kelas-1/_bank.json`) berisi **bahan** soal:
- `kata`: kata bergambar beserta suku katanya, contoh `{ "kata": "robot", "suku": ["ro", "bot"], "gambar": "🤖" }`
- `benda`: emoji untuk soal hitung
- `nama`: nama anak untuk soal cerita
- `barang`: barang untuk soal cerita
- `kalimat`: pola kalimat, contoh `"{nama} suka {kata}."`

Di setiap pelajaran, `"bank"` berisi **resep** soal acak dan `"jumlahSoal"` jumlah soal per latihan:

```json
"bank": [ { "jenis": "tambah", "maks": 10, "benda": true }, { "jenis": "cerita", "operasi": "+", "maks": 10 } ],
"jumlahSoal": 6
```

Resep yang tersedia:
- **Membaca**: `dengar-huruf`, `huruf-awal`, `dengar-suku`, `dengar-kata`, `baca-gambar`, `susun-kata`, `suku-hilang`, `jumlah-suku`, `baca-kalimat`
- **Berhitung**: `hitung-benda`, `dengar-angka`, `tambah`, `kurang`, `bandingkan`, `urutan`, `nilai-tempat`, `loncat`, `cerita`, `kali`, `bagi`
- **PAUD/TK**: `dengar-gambar`
- **SMP ke atas**: `bilangan-bulat`, `plsv`, `akar-kuadrat`, `newton`, `ohm`, `statistik`, `turunan`, `persen`
- **Kejuruan & dewasa**: `subnet`, `biner`, `bep`, `akuntansi`, `resep-skala`, `anggaran`
- **Bahasa asing**: `kamus` dengan `level` (a1–c2), `tema` (opsional), `nama`, `lang`. Butuh `kamus` di `_bank.json`:
  `{ "id": "halo", "asing": "Hallo", "baca": "(opsional)", "tema": "salam", "level": "a1" }`
- **Hafalan**: `kosakata` (butuh `kosakata` di `_bank.json`), `fakta` dengan `kelompok` (butuh `fakta`: `{ "kelompok", "tanya", "jawab", "salah": [...] }`)

Semakin banyak bahan di `_bank.json`, semakin banyak variasi soalnya.

</details>

<details>
<summary>Suara</summary>

Aplikasi membacakan materi dengan **suara bawaan perangkat** (HP/laptop), dan otomatis memilih suara yang paling natural:
suara Google di Android, Siri/Enhanced di iPhone, atau suara "Natural" di Windows/Edge. Pilihan ini gratis, tidak ada
urusan lisensi, dan tidak menambah ukuran aplikasi. Saat offline, aplikasi otomatis memakai suara yang terpasang di perangkat.

- Kalimat dibacakan per potongan (dipisah tanda baca) dengan jeda, jadi suku kata seperti `bu, ku. buku` terdengar jelas.
- Di **Halaman Orang Tua** kamu bisa memilih suara, mengatur kecepatan (Pelan/Sedang/Normal), dan mengecek suara Belajar Bahasa.
- Ingin memakai rekaman suara manusia? Tambahkan `"audio": "audio/nama-file.mp3"` pada langkah atau soal, lalu taruh
  filenya di `web/public/audio/`.

</details>

<details>
<summary>Memeriksa materi</summary>

Pada mode dev (`make dev`), perubahan materi langsung terlihat di browser. Setiap kali `make prod` dijalankan,
materi diperiksa otomatis, misalnya mencari JSON yang rusak atau jawaban yang di luar pilihan. Jika ada kesalahan,
build berhenti dan menampilkan file serta letak masalahnya.

</details>

## 🔐 Akun & login Google

Akun memakai server di folder `backend/` dan database PostgreSQL. Keduanya otomatis ikut jalan saat `make prod` / `make dev`.
Kata sandi database (`DB_PASSWORD` di file `.env`) dibuat otomatis secara acak pada saat pertama dijalankan.

Pengaturan di `.env`:
- `PUBLIC_URL`: alamat aplikasi yang dibuka orang, misalnya `https://tanggailmu.id`. Bawaannya `http://localhost:9080`.
- `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET`: kosongkan jika tidak memakai login Google (tombolnya otomatis disembunyikan).

**Cara mengaktifkan login Google:**
1. Buka https://console.cloud.google.com → buat project.
2. Masuk ke **APIs & Services → OAuth consent screen**, isi nama aplikasi, lalu pilih *External*.
3. Masuk ke **Credentials → Create credentials → OAuth client ID → Web application**.
4. Di **Authorized redirect URIs**, isi `{PUBLIC_URL}/api/v1/akun/google/kembali`,
   contohnya `http://localhost:9080/api/v1/akun/google/kembali`.
5. Salin Client ID & Client Secret ke `.env`, lalu jalankan `make prod` lagi.

Lupa kata sandi belum tersedia, karena fitur itu butuh layanan pengirim email (SMTP). Untuk sementara, gunakan login Google.

## 📱 Aplikasi Android (APK)

```bash
make apk
```

Hasilnya: `apk/hasil/TanggaIlmu.apk`. Pertama kali agak lama (10–20 menit) karena mengunduh Android SDK lewat Docker.

- Dibuat dengan **Capacitor** (gratis, lisensi MIT). Folder proyek Android: `web/android/`.
- Semua materi ada di dalam APK → **bisa dipakai tanpa internet**.
- Suara memakai **mesin suara bawaan Android** (plugin `@capacitor-community/text-to-speech`, MIT). Jika bahasa tertentu tidak bersuara, pasang paket suaranya di HP: *Pengaturan → Sistem → Bahasa → Output text-to-speech*.
- Izin yang diminta hanya **internet**. Tanpa iklan, tanpa pelacak.
- Akun & sinkron belum aktif di APK (butuh server online; isi `VITE_API_URL` saat build jika server sudah online).
- APK ini versi *debug* (untuk dicoba/dibagikan langsung). Untuk Play Store nanti perlu versi *release* yang ditandatangani.

**Cara memasang di HP:** kirim file APK ke HP (Google Drive, WhatsApp ke diri sendiri, atau kabel USB) → buka file → izinkan "Instal aplikasi tidak dikenal" jika diminta → Instal.

## 🌐 Online lewat Cloudflare Tunnel (gratis)

Aplikasi bisa dibuka dari internet di alamat yang ada di `PUBLIC_URL` (mis. `https://belajar.contoh.id`) **selama laptop menyala**.

- Isi `.env`: `PUBLIC_URL=https://…` dan `CLOUDFLARE_TUNNEL_TOKEN=…` (dari dasbor Cloudflare → Zero Trust → Tunnels). Token rahasia, jangan dibagikan.
- `make prod` otomatis ikut menyalakan container `tunnel` jika token terisi.
- Tunnel meneruskan semua kunjungan ke `web-prod` (`--url http://web-prod:80`); alamat DNS cukup CNAME ke `<ID-tunnel>.cfargotunnel.com` (Proxied).
- Google Console → Authorized redirect URIs harus berisi `${PUBLIC_URL}/api/v1/akun/google/kembali`.
- `make apk` memakai `PUBLIC_URL` sebagai server akun APK (login email jalan di APK).

## 🧭 Prinsip

- Gratis selamanya, tanpa iklan.
- Tanpa pelacak dan tanpa analitik. Akun bersifat opsional, dan yang disimpan hanya email + progres belajar.
- Ringan dan nyaman di HP murah.

## 🤝 Ikut membantu

- **Tambah atau perbaiki materi**: cukup ubah file JSON. Panduannya ada di [CONTRIBUTING.md](CONTRIBUTING.md).
- **Menemukan kesalahan?** [Buka laporan di sini](https://github.com/pamancode/tanggailmu/issues).
- Kalau aplikasi ini bermanfaat, kasih ⭐ di kanan atas halaman ini supaya lebih banyak orang menemukannya.

## 📄 Lisensi

- **Kode program:** [MIT](LICENSE)
- **Materi pelajaran** (`web/src/content/`): [CC BY 4.0](LICENSE-KONTEN.md). Boleh dipakai dan diubah, asal mencantumkan sumber.

<div align="center">
<br>
<sub>Dibuat dengan ❤️ supaya semua orang bisa belajar · <a href="https://github.com/pamancode">@pamancode</a></sub>
</div>
