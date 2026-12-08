# Ikut Berkontribusi di Tangga Ilmu 🪜

Terima kasih sudah mau membantu! Tangga Ilmu dibuat agar siapa pun bisa belajar gratis.
**Kamu tidak perlu bisa ngoding** untuk menambah materi, karena semua pelajaran berupa file JSON.

## Cara paling mudah: menambah atau memperbaiki materi

1. Buka folder `web/src/content/` dan cari jenjang/mapel yang ingin ditambah
   (misalnya `03-sd/01-kelas-1/01-bahasa-indonesia/`).
2. Salin salah satu file pelajaran yang sudah ada sebagai contoh, lalu ubah isinya.
   Angka di depan nama file (`01-`, `02-`) menentukan urutan tampil.
3. Ikuti format di README bagian **6. Menambah materi**: jenis langkah, jenis soal,
   dan cara menulis `"jawaban"` (dihitung mulai dari 0).
4. Kirim lewat **Pull Request**. Kalau belum terbiasa dengan Git, kamu bisa mengedit file
   langsung di GitHub (tombol ✏️), lalu pilih *Propose changes*.

Setiap Pull Request otomatis diperiksa: JSON yang rusak atau jawaban di luar pilihan akan ketahuan.

## Menemukan kesalahan?

Buka **Issues** → *New issue*. Tuliskan halaman/pelajaran mana, apa yang salah,
dan seharusnya bagaimana. Screenshot sangat membantu.

## Panduan isi materi

- Bahasa Indonesia yang baku tapi ramah, sesuai usia jenjangnya.
- Tanpa iklan, tautan promosi, atau data pribadi (nama asli, nomor HP, alamat).
- Soal dan penjelasan harus benar. Sertakan sumber jika materi bersifat faktual.
- Gambar memakai emoji agar ringan. Jika memakai file gambar/audio, pastikan kamu berhak
  membagikannya.

## Mengembangkan kode

Jalankan `make dev` (butuh Docker), lalu buka http://localhost:9080. Detailnya ada di README.
Usahakan perubahan kecil dan fokus, serta jelaskan alasannya di Pull Request.

Dengan berkontribusi, kamu setuju materi yang kamu kirim dilisensikan CC BY 4.0
dan kode yang kamu kirim dilisensikan MIT.
