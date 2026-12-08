# Skrip pembuat materi

Materi di `web/src/content/` dibuat oleh skrip-skrip di folder ini. Jalankan dari folder proyek:

```bash
make materi
```

| File | Isi |
|---|---|
| `bangun-konten.mjs` | Materi jenjang PAUD → Dewasa (mapel, bab, pelajaran, bank soal) |
| `tujuan.mjs` | Tujuan belajar ("Setelah pelajaran ini kamu bisa…") setiap pelajaran |
| `bahasa-data.mjs` | Belajar Bahasa: tema, kosakata, dan tata bahasa per bahasa & tingkat |
| `bahasa-tambahan.mjs` | Kosakata tambahan berbentuk tabel (satu baris = satu arti dalam 8 bahasa) |
| `bangun-bahasa.mjs` | Mengubah data bahasa menjadi folder `09-bahasa/` |

**Penting:** `make materi` menimpa file pelajaran yang dibuat skrip ini. Kalau ingin mengubah materi
tersebut, ubah datanya di skrip ini, bukan langsung di file JSON-nya. Pelajaran yang kamu tulis
sendiri dengan nama file baru tidak akan tersentuh.
