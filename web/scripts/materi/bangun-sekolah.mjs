// Membangun materi SEKOLAH per kelas & semester (SD/SMP/SMA) dari file data di ./sekolah/.
//
// Satu file data = satu kelas, misalnya sekolah/sd-kelas-1.mjs. Isinya:
//   { dir, info, bank, permainan?, mapel: [{ id, nama, ikon, warna, ket, bab: [{ s, id, nama, ikon, pelajaran: [...] }] }] }
// Satu pelajaran:
//   { id, judul, ikon, ringkasan, bisa: [tujuan…], langkah: [...], soal: [[tanya, benar, salah…] | objek soal], resep?: [...], jumlah? }
//
// Otomatis dibuat:
//   - nomor bab berurutan, dengan penanda semester (1/2) di _info.json bab;
//   - di akhir setiap semester per mapel: bab "Ulangan" berisi soal campuran semua bab semester itu;
//   - bank soal fakta dari semua soal pilihan ganda (untuk ulangan).
import fs from 'node:fs';
import path from 'node:path';

const SINI = path.dirname(new URL(import.meta.url).pathname);
const AKAR = process.argv[2] ?? path.join(SINI, '..', '..', 'src', 'content');
const n2 = (i) => String(i + 1).padStart(2, '0');
const tulis = (rel, data) => {
  const p = path.join(AKAR, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n');
};

// Nama penilaian di akhir setiap semester. Sekolah: PAS (semester 1) & PAT (semester 2). Kuliah: UAS tiap semester.
const namaUlangan = (kelas, s) => (kelas.kuliah ? `Ujian Akhir Semester ${s}` : s === 1 ? 'Penilaian Akhir Semester 1' : s === 2 ? 'Penilaian Akhir Tahun' : `Penilaian Akhir Semester ${s}`);
// Nama bab di data boleh diawali "Bab 3 · " — nomor dibuat otomatis oleh aplikasi, jadi dibuang.
const tanpaNomorBab = (n) => n.replace(/^Bab \d+\s*·\s*/, '');

const berkas = fs.readdirSync(path.join(SINI, 'sekolah')).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort();
let jumlahPelajaran = 0;

for (const f of berkas) {
  const { default: kelas } = await import(path.join(SINI, 'sekolah', f));
  // Hapus hasil lama kelas ini agar bab yang dihapus/diganti tidak tertinggal.
  fs.rmSync(path.join(AKAR, kelas.dir), { recursive: true, force: true });
  tulis(`${kelas.dir}/_info.json`, { jenis: 'jalur', status: 'aktif', ...kelas.info });
  const fakta = [...(kelas.bank?.fakta ?? [])];

  kelas.mapel.forEach((m, im) => {
    const md = `${kelas.dir}/${n2(im)}-${m.id}`;
    tulis(`${md}/_info.json`, {
      jenis: 'mapel', nama: m.nama, ikon: m.ikon, warna: m.warna, keterangan: m.ket,
      lencana: { nama: `Lulus ${m.nama} ${kelas.info.nama}`, ikon: m.ikon },
    });

    // Susun bab per semester, lalu sisipkan bab ulangan di akhir tiap semester.
    const urutan = [];
    const daftarSemester = [...new Set(m.bab.map((b) => b.s))].sort((a, b) => a - b);
    for (const s of daftarSemester) {
      const NAMA = namaUlangan(kelas, s);
      const babS = m.bab.filter((b) => b.s === s);
      if (!babS.length) continue;
      urutan.push(...babS);
      const resepCampur = babS.flatMap((b) => b.pelajaran.flatMap((p) => p.resep ?? []));
      urutan.push({
        s, id: `ulangan-semester-${s}`, nama: NAMA, ikon: '📝', ulangan: true,
        pelajaran: [{
          id: `ulangan-${s}`, judul: NAMA, ikon: '📝',
          ringkasan: `Soal campuran dari semua bab ${m.nama} semester ${s}. Kerjakan dengan tenang ya!`,
          bisa: [`Mengerjakan soal campuran ${m.nama} semester ${s}`, 'Mengetahui bab mana yang perlu diulang'],
          langkah: [
            { jenis: 'teks', judul: 'Siap ulangan?', isi: `Ulangan ini berisi soal dari semua bab ${m.nama} semester ${s}: ${babS.map((b) => tanpaNomorBab(b.nama)).join(', ')}.` },
            { jenis: 'tips', isi: 'Baca soal pelan-pelan. Kalau ragu, buka lagi bab yang berhubungan, lalu coba ulangi ulangan ini.' },
          ],
          soal: [],
          resep: [{ jenis: 'fakta', kelompok: `${m.id}-s${s}` }, ...resepCampur],
          jumlah: 15,
        }],
      });
    }

    urutan.forEach((b, ib) => {
      const bd = `${md}/${n2(ib)}-${b.id}`;
      tulis(`${bd}/_info.json`, { jenis: 'bab', nama: tanpaNomorBab(b.nama), ikon: b.ikon, semester: b.s, ...(b.ulangan ? { ulangan: true } : {}) });
      b.pelajaran.forEach((p, ip) => {
        const latihan = (p.soal ?? []).map((q) => {
          if (!Array.isArray(q)) return q;
          const [tanya, benar, ...salah] = q;
          fakta.push({ kelompok: `${m.id}-s${b.s}`, tanya, jawab: benar, salah, penjelasan: p.ringkasan });
          return { jenis: 'pilihan-ganda', tanya, pilihan: [benar, ...salah], jawaban: 0, penjelasan: p.ringkasan };
        });
        const bank = p.resep ?? [];
        tulis(`${bd}/${n2(ip)}-${p.id}.json`, {
          judul: p.judul, ikon: p.ikon, menit: p.menit ?? Math.max(5, 3 + p.langkah.length), ringkasan: p.ringkasan,
          tujuan: p.bisa, langkah: p.langkah, latihan,
          ...(bank.length ? { bank, jumlahSoal: p.jumlah ?? Math.max(6, latihan.length) } : {}),
        });
        jumlahPelajaran++;
      });
    });
  });

  tulis(`${kelas.dir}/_bank.json`, { ...kelas.bank, fakta });
  if (kelas.permainan) tulis(`${kelas.dir}/_permainan.json`, { permainan: kelas.permainan });
}
console.log(`Sekolah selesai: ${berkas.length} kelas, ${jumlahPelajaran} pelajaran.`);
