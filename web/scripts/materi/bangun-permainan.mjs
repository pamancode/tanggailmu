// Membuat permainan otomatis untuk setiap jalur dari bank soal pelajarannya:
//   - ⚡ Kuis Kilat per mata pelajaran (soal acak tak terbatas)
//   - 🌧️ Hujan Jawaban campuran semua mapel
//   - 🧪 Lab Kimia untuk jalur yang punya mapel IPA/Kimia
// Permainan buatan tangan (id tidak diawali "auto-") tetap dipertahankan.
// Jalankan SETELAH semua pembangun materi lain.
import fs from 'node:fs';
import path from 'node:path';

const AKAR = process.argv[2] ?? path.join(path.dirname(new URL(import.meta.url).pathname), '..', '..', 'src', 'content');
const LEWATI = ['01-paud', '02-tk']; // anak belum lancar membaca: pakai permainan buatan tangan saja
const dirs = (p) => fs.readdirSync(p).filter((f) => fs.statSync(path.join(p, f)).isDirectory()).sort();
const baca = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const tanpaNomor = (s) => s.replace(/^\d+-/, '');
let jumlah = 0;

for (const j of dirs(AKAR)) {
  if (LEWATI.includes(j)) continue;
  for (const jl of dirs(path.join(AKAR, j))) {
    const dJalur = path.join(AKAR, j, jl);
    const semua = new Map();
    const perMapel = [];
    let adaKimia = false;
    for (const m of dirs(dJalur)) {
      const info = baca(path.join(dJalur, m, '_info.json'));
      if (/kimia|ipa\b|^ipa|ipas/.test(tanpaNomor(m))) adaKimia = adaKimia || /kimia|ipa$/.test(tanpaNomor(m));
      const resep = new Map();
      for (const b of dirs(path.join(dJalur, m)))
        for (const f of fs.readdirSync(path.join(dJalur, m, b)).filter((x) => !x.startsWith('_')))
          for (const r of baca(path.join(dJalur, m, b, f)).bank ?? []) {
            if (r.jenis === 'susun-kata') continue; // bukan soal pilihan
            const k = JSON.stringify(r);
            resep.set(k, r); semua.set(k, r);
          }
      if (resep.size) perMapel.push({ id: tanpaNomor(m), info, resep: [...resep.values()] });
    }
    if (!semua.size) continue;
    const pf = path.join(dJalur, '_permainan.json');
    const lama = fs.existsSync(pf) ? baca(pf).permainan.filter((g) => !g.id.startsWith('auto-')) : [];
    const auto = [
      ...(adaKimia ? [{ id: 'auto-lab-kimia', jenis: 'lab-kimia', judul: 'Lab Kimia', ikon: '🧪', keterangan: 'Rakit molekul, uji pH, dan reaksi seru' }] : []),
      { id: 'auto-hujan', jenis: 'hujan', judul: 'Hujan Jawaban', ikon: '🌧️', keterangan: 'Tangkap jawaban yang benar sebelum jatuh!', resep: [...semua.values()] },
      ...perMapel.map((m) => ({ id: `auto-kilat-${m.id}`, jenis: 'kilat', judul: `Kuis Kilat ${m.info.nama}`, ikon: '⚡', keterangan: '60 detik · combo · rekor', resep: m.resep })),
    ];
    fs.writeFileSync(pf, JSON.stringify({ permainan: [...auto, ...lama] }, null, 2) + '\n');
    jumlah += auto.length;
  }
}
console.log(`Permainan otomatis: ${jumlah} dibuat.`);
