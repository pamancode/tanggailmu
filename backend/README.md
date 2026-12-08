# Backend: akun & sinkron progres

Server Rust (axum + PostgreSQL) bersusun **modular monolith**:

```
src/
├─ main.rs, app.rs, config.rs   # bootstrap, migrasi database, komposisi router
├─ shared/                      # error, pembatas percobaan, waktu, healthcheck, shutdown
└─ modules/
   ├─ akun/                     # daftar, masuk, keluar, hapus akun, login Google
   ├─ sinkron/                  # POST /api/v1/sinkron (gabung progres antar perangkat)
   └─ system/                   # /health, /info
migrations/                     # struktur tabel (dijalankan otomatis saat server mulai)
```

Aplikasi web tetap bisa dipakai penuh tanpa server ini (mode offline). Server hanya dipakai
saat pengguna masuk ke akun, untuk menyimpan dan menyinkronkan progres.

Data yang disimpan: email, hash kata sandi (argon2), profil (nama panggilan + avatar), bintang, dan lencana.

Catatan: folder `src/modules/catalog/` dan `content-draf/` adalah sisa versi lama. Keduanya
tidak dipakai lagi dan aman dihapus.
