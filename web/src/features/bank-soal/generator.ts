// Generator soal acak.
// Setiap resep (ResepSoal) + bahan bank (BankSoal) → satu soal baru yang berbeda-beda.
// Untuk menambah jenis soal acak: tambah tipenya di katalog/tipe.ts (ResepSoal), lalu satu "case" di sini.
import type { BankSoal, ResepSoal, Soal } from '@/features/katalog/tipe';
import { ALFABET, BAGIAN, VOKAL, terbilang } from '@/shared/lib/teks-suara';
import { acak, pilihAcak } from '@/shared/lib/angka';

type Kata = BankSoal['kata'][number];

const acakAntara = (min: number, maks: number) => min + Math.floor(Math.random() * (maks - min + 1));

/** Pilihan pengecoh angka yang masuk akal (dekat dengan jawaban, tidak kembar, dalam rentang). */
function pengecohAngka(benar: number, min: number, maks: number, jumlah = 2): number[] {
  const calon = acak([benar + 1, benar - 1, benar + 2, benar - 2, benar + 10, benar - 10, benar + 3]).filter(
    (n) => n !== benar && n >= min && n <= maks,
  );
  const hasil = [...new Set(calon)].slice(0, jumlah);
  for (let n = min; hasil.length < jumlah && n <= maks; n++) if (n !== benar && !hasil.includes(n)) hasil.push(n);
  return hasil;
}

/** Bungkus jawaban + pengecoh menjadi pilihan; urutan diacak lagi nanti oleh acakPilihan(). */
const denganPengecoh = <T,>(benar: T, pengecoh: T[]) => {
  // Buang pengecoh yang kembar atau sama dengan jawaban benar.
  const lihat = new Set([JSON.stringify(benar)]);
  const unik = pengecoh.filter((x) => !lihat.has(JSON.stringify(x)) && !!lihat.add(JSON.stringify(x)));
  return { pilihan: [benar, ...unik], jawaban: 0 };
};

const filterSuku = (kata: Kata[], suku?: number) => (suku ? kata.filter((k) => k.suku.length === suku) : kata);

/** Ambil n kata lain (gambar berbeda) sebagai pengecoh. */
const kataLain = (semua: Kata[], kecuali: Kata, n: number) => acak(semua.filter((k) => k.gambar !== kecuali.gambar)).slice(0, n);

const hurufAwal = (k: Kata) => k.kata.charAt(0).toUpperCase();

export function buatSoal(resep: ResepSoal, bank: BankSoal): Soal | null {
  switch (resep.jenis) {
    // ==================== MEMBACA ====================
    case 'dengar-huruf': {
      const kumpulan = resep.huruf.toUpperCase().split('');
      const benar = pilihAcak(kumpulan);
      const sumber = kumpulan.length >= 3 ? kumpulan : ALFABET;
      const pengecoh = acak(sumber.filter((h) => h !== benar)).slice(0, 2);
      return { jenis: 'dengar-pilih', suara: `Mana huruf ${benar}?`, suaraBagian: [BAGIAN.manaHuruf, benar], id: `dh:${benar}`, ...denganPengecoh(benar, pengecoh) };
    }

    case 'huruf-awal': {
      const kumpulan = resep.huruf.toUpperCase().split('');
      const calon = bank.kata.filter((k) => kumpulan.includes(hurufAwal(k)));
      if (!calon.length) return null;
      const k = pilihAcak(calon);
      const benar = hurufAwal(k);
      const pengecoh = acak((kumpulan.length >= 3 ? kumpulan : ALFABET).filter((h) => h !== benar)).slice(0, 2);
      return {
        jenis: 'pilihan-ganda',
        gambar: k.gambar,
        tanya: `${k.kata} — diawali huruf apa?`,
        suaraBagian: [k.kata, BAGIAN.diawaliHuruf],
        id: `ha:${k.kata}`,
        ...denganPengecoh(benar, pengecoh),
      };
    }

    case 'dengar-suku': {
      const konsonan = resep.konsonan.toLowerCase().split('');
      const k = pilihAcak(konsonan);
      const v = pilihAcak(VOKAL);
      const benar = k + v;
      // Pengecoh: konsonan sama vokal beda, dan vokal sama konsonan beda (lebih menantang).
      const vokalLain = acak(VOKAL.filter((x) => x !== v)).map((x) => k + x);
      const konsonanLain = acak(konsonan.filter((x) => x !== k)).map((x) => x + v);
      const pengecoh = [...new Set([vokalLain[0], konsonanLain[0] ?? vokalLain[1], vokalLain[1]])].filter(Boolean).slice(0, 2) as string[];
      return { jenis: 'dengar-pilih', suara: `Mana suku kata ${benar}?`, suaraBagian: [BAGIAN.manaSuku, benar], id: `ds:${benar}`, ...denganPengecoh(benar, pengecoh) };
    }

    case 'dengar-kata': {
      const calon = filterSuku(bank.kata, resep.suku);
      const k = pilihAcak(calon);
      const pengecoh = kataLain(calon, k, 2).map((x) => x.kata);
      return { jenis: 'dengar-pilih', suara: `Mana kata ${k.kata}?`, suaraBagian: [BAGIAN.manaKata, k.kata], id: `dk:${k.kata}`, ...denganPengecoh(k.kata, pengecoh) };
    }

    case 'baca-gambar': {
      const calon = filterSuku(bank.kata, resep.suku);
      const k = pilihAcak(calon);
      const pengecoh = kataLain(bank.kata, k, 2).map((x) => ({ gambar: x.gambar }));
      return { jenis: 'pilih-gambar', tanya: 'Baca kata ini. Mana gambarnya?', kata: k.kata, suaraBagian: [BAGIAN.bacaPilih], id: `bg:${k.kata}`, ...denganPengecoh({ gambar: k.gambar }, pengecoh) };
    }

    case 'susun-kata': {
      const calon = filterSuku(bank.kata, resep.suku).filter((k) => k.suku.length >= 2);
      const k = pilihAcak(calon);
      return { jenis: 'susun-kata', gambar: k.gambar, suku: k.suku, id: `sk:${k.kata}` };
    }

    case 'suku-hilang': {
      const calon = filterSuku(bank.kata, resep.suku).filter((k) => k.suku.length >= 2);
      const k = pilihAcak(calon);
      const posisi = acakAntara(0, k.suku.length - 1);
      const benar = k.suku[posisi];
      const tampil = k.suku.map((s, i) => (i === posisi ? '__' : s)).join(' ');
      // Pengecoh: suku kata lain dari bank yang bentuknya mirip panjangnya.
      const semuaSuku = [...new Set(bank.kata.flatMap((x) => x.suku))].filter((s) => s !== benar && Math.abs(s.length - benar.length) <= 1);
      const pengecoh = acak(semuaSuku).slice(0, 2);
      return { jenis: 'pilihan-ganda', gambar: k.gambar, tanya: `Lengkapi: ${tampil}`, suaraBagian: [BAGIAN.lengkapi], id: `sh:${k.kata}:${posisi}`, ...denganPengecoh(benar, pengecoh) };
    }

    case 'jumlah-suku': {
      const k = pilihAcak(bank.kata);
      const benar = k.suku.length;
      const pengecoh = pengecohAngka(benar, 1, 5);
      return {
        jenis: 'pilihan-ganda',
        gambar: k.gambar,
        tanya: `${k.kata} — ada berapa suku kata?`,
        suaraBagian: [k.kata, BAGIAN.jumlahSuku],
        id: `js:${k.kata}`,
        ...denganPengecoh(String(benar), pengecoh.map(String)),
      };
    }

    case 'baca-kalimat': {
      const k = pilihAcak(bank.kata);
      const pola = pilihAcak(bank.kalimat);
      const kalimat = pola.replace('{kata}', k.kata).replace('{nama}', pilihAcak(bank.nama));
      const pengecoh = kataLain(bank.kata, k, 2).map((x) => ({ gambar: x.gambar }));
      // Tidak dibacakan: ini latihan membaca kalimat sendiri.
      return { jenis: 'pilih-gambar', tanya: 'Baca kalimat ini. Mana gambarnya?', kata: kalimat, id: `bk:${kalimat}`, ...denganPengecoh({ gambar: k.gambar }, pengecoh) };
    }

    // ==================== BERHITUNG ====================
    case 'hitung-benda': {
      const n = acakAntara(resep.min, resep.maks);
      return { jenis: 'hitung-benda', benda: pilihAcak(bank.benda), kiri: n, suaraBagian: [BAGIAN.adaBerapa], id: `hb:${n}`, ...denganPengecoh(n, pengecohAngka(n, 1, resep.maks + 2)) };
    }

    case 'dengar-angka': {
      const n = acakAntara(1, resep.maks);
      // Pengecoh khas: angka terbalik (36 ↔ 63) dan angka di dekatnya.
      const terbalik = n >= 10 && n % 10 !== 0 ? Number(String(n).split('').reverse().join('')) : null;
      const pengecoh = [...new Set([...(terbalik && terbalik !== n ? [terbalik] : []), ...pengecohAngka(n, 1, Math.max(resep.maks, 10))])].slice(0, 2);
      return { jenis: 'dengar-pilih', suara: `Mana angka ${terbilang(n)}?`, suaraBagian: [BAGIAN.manaAngka, terbilang(n)], id: `da:${n}`, ...denganPengecoh(String(n), pengecoh.map(String)) };
    }

    case 'tambah':
    case 'kurang': {
      const tambah = resep.jenis === 'tambah';
      let a: number, b: number;
      if (tambah) {
        a = acakAntara(1, resep.maks - 1);
        b = acakAntara(1, resep.maks - a);
      } else {
        a = acakAntara(2, resep.maks);
        b = acakAntara(1, a - 1);
      }
      const hasil = tambah ? a + b : a - b;
      const op = tambah ? '+' : '-';
      const suaraBagian = [terbilang(a), tambah ? BAGIAN.tambah : BAGIAN.kurang, terbilang(b), BAGIAN.samaDenganBerapa];
      const pengecoh = pengecohAngka(hasil, 0, resep.maks + 5);
      const id = `${op}:${a}:${b}`;
      // Dengan benda (visual) hanya jika jumlah bendanya tidak terlalu banyak.
      if (resep.benda && Math.max(a, tambah ? a + b : a) <= 20)
        return { jenis: 'hitung-benda', benda: pilihAcak(bank.benda), kiri: a, operasi: op, kanan: b, suaraBagian, id, ...denganPengecoh(hasil, pengecoh) };
      return { jenis: 'pilihan-ganda', tanya: `${a} ${tambah ? '+' : '−'} ${b} = …`, suaraBagian, id, ...denganPengecoh(String(hasil), pengecoh.map(String)) };
    }

    case 'bandingkan': {
      const a = acakAntara(1, resep.maks);
      let b = acakAntara(1, resep.maks);
      while (b === a) b = acakAntara(1, resep.maks);
      const besar = Math.random() < 0.5;
      const benar = besar ? Math.max(a, b) : Math.min(a, b);
      const salah = benar === a ? b : a;
      return { jenis: 'pilihan-ganda', tanya: `Mana yang lebih ${besar ? 'besar' : 'kecil'}?`, suaraBagian: [besar ? BAGIAN.lebihBesar : BAGIAN.lebihKecil], id: `bd:${Math.min(a, b)}:${Math.max(a, b)}:${besar}`, ...denganPengecoh(String(benar), [String(salah)]) };
    }

    case 'urutan': {
      const sesudah = Math.random() < 0.5;
      const n = sesudah ? acakAntara(1, resep.maks - 1) : acakAntara(2, resep.maks);
      const benar = sesudah ? n + 1 : n - 1;
      return {
        jenis: 'pilihan-ganda',
        tanya: `Angka ${sesudah ? 'sesudah' : 'sebelum'} ${n} adalah…`,
        suaraBagian: [sesudah ? BAGIAN.sesudah : BAGIAN.sebelum, terbilang(n), BAGIAN.adalahBerapa],
        id: `ur:${n}:${sesudah}`,
        ...denganPengecoh(String(benar), pengecohAngka(benar, 0, resep.maks + 1).map(String)),
      };
    }

    case 'nilai-tempat': {
      const puluh = acakAntara(1, Math.floor(resep.maks / 10) - (resep.maks % 10 === 0 ? 1 : 0) || 1);
      const satu = acakAntara(0, 9);
      const benar = puluh * 10 + satu;
      const terbalik = satu > 0 ? satu * 10 + puluh : puluh;
      const pengecoh = [...new Set([terbalik, puluh + satu, benar + 10].filter((x) => x !== benar && x > 0))].slice(0, 2);
      return {
        jenis: 'pilihan-ganda',
        tanya: `${puluh} puluhan dan ${satu} satuan = …`,
        suaraBagian: [terbilang(puluh), BAGIAN.puluhanDan, terbilang(satu), BAGIAN.satuanJadi],
        id: `nt:${benar}`,
        ...denganPengecoh(String(benar), pengecoh.map(String)),
      };
    }

    case 'loncat': {
      const langkah = pilihAcak(resep.langkah);
      const mulai = langkah * acakAntara(1, Math.max(1, Math.floor(60 / langkah)));
      const deret = [0, 1, 2].map((i) => mulai + i * langkah);
      const benar = mulai + 3 * langkah;
      const pengecoh = [...new Set([benar + 1, benar - 1, benar + langkah].filter((x) => x !== benar))].slice(0, 2);
      return { jenis: 'pilihan-ganda', tanya: `${deret.join(', ')}, …`, suaraBagian: [BAGIAN.lanjutkanPola], id: `lc:${mulai}:${langkah}`, ...denganPengecoh(String(benar), pengecoh.map(String)) };
    }

    case 'cerita': {
      const nama = pilihAcak(bank.nama);
      const barang = pilihAcak(bank.barang);
      const tambah = resep.operasi === '+';
      const a = tambah ? acakAntara(1, resep.maks - 1) : acakAntara(2, resep.maks);
      const b = tambah ? acakAntara(1, resep.maks - a) : acakAntara(1, a - 1);
      const hasil = tambah ? a + b : a - b;
      const teks = tambah
        ? `${nama} punya ${a} ${barang.nama} ${barang.gambar}. Lalu dapat lagi ${b}. Sekarang ada berapa?`
        : `${nama} punya ${a} ${barang.nama} ${barang.gambar}. Lalu memberikan ${b} kepada teman. Sekarang ada berapa?`;
      const suaraBagian = tambah
        ? [nama, BAGIAN.punya, terbilang(a), barang.nama, BAGIAN.dapatLagi, terbilang(b), BAGIAN.sekarangBerapa]
        : [nama, BAGIAN.punya, terbilang(a), barang.nama, BAGIAN.memberikan, terbilang(b), BAGIAN.kepadaTeman, BAGIAN.sekarangBerapa];
      return { jenis: 'pilihan-ganda', tanya: teks, suaraBagian, id: `ct:${resep.operasi}:${a}:${b}:${nama}:${barang.nama}`, ...denganPengecoh(String(hasil), pengecohAngka(hasil, 0, resep.maks + 3).map(String)) };
    }

    case 'dengar-gambar': {
      // Untuk PAUD/TK yang belum bisa membaca: dengar kata, pilih gambarnya.
      const k = pilihAcak(bank.kata);
      const pengecoh = kataLain(bank.kata, k, 2).map((x) => ({ gambar: x.gambar }));
      return { jenis: 'pilih-gambar', tanya: `Mana gambar ${k.kata}?`, suaraBagian: [BAGIAN.manaGambar, k.kata], id: `dg:${k.kata}`, ...denganPengecoh({ gambar: k.gambar }, pengecoh) };
    }

    case 'kali': {
      const a = acakAntara(2, resep.maks), b = acakAntara(2, resep.maks);
      const hasil = a * b;
      const pengecoh = [...new Set([a * (b + 1), (a - 1) * b, a + b, hasil + 10].filter((x) => x !== hasil && x > 0))].slice(0, 2);
      return angka(`${a} × ${b} = …`, hasil, pengecoh, `kl:${a}:${b}`, [terbilang(a), BAGIAN.kali, terbilang(b), BAGIAN.samaDenganBerapa]);
    }

    case 'bagi': {
      const b = acakAntara(2, resep.maks), hasil = acakAntara(1, resep.maks);
      const a = b * hasil;
      return angka(`${a} : ${b} = …`, hasil, pengecohAngka(hasil, 1, resep.maks + 3), `bg:${a}:${b}`, a <= 100 ? [terbilang(a), BAGIAN.dibagi, terbilang(b), BAGIAN.samaDenganBerapa] : undefined);
    }

    case 'bilangan-bulat': {
      const a = acakAntara(-resep.maks, resep.maks), b = acakAntara(-resep.maks, resep.maks);
      const op = pilihAcak(['+', '−', '×'] as const);
      const hasil = op === '+' ? a + b : op === '−' ? a - b : a * b;
      const pengecoh = [...new Set([-hasil, op === '×' ? -hasil + a : hasil + 2 * b, hasil + 1, hasil - 1].filter((x) => x !== hasil))].slice(0, 3);
      return angka(`(${a}) ${op} (${b}) = …`, hasil, pengecoh, `bb:${a}${op}${b}`);
    }

    case 'plsv': {
      let x = 0;
      while (x === 0) x = acakAntara(-resep.maks, resep.maks);
      const a = acakAntara(2, 9), b = acakAntara(-20, 20) || 5;
      const c = a * x + b;
      const pengecoh = [...new Set([-x, x + 1, x - 1, c - b].filter((n) => n !== x))].slice(0, 3);
      return angka(`Jika ${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${c}, maka x = …`, x, pengecoh, `pl:${a}:${b}:${c}`);
    }

    case 'akar-kuadrat': {
      const n = acakAntara(2, resep.maks);
      if (Math.random() < 0.5) return angka(`${n}² = …`, n * n, [...new Set([n * 2, n * n + n, (n + 1) * (n + 1)])].filter((v) => v !== n * n).slice(0, 3), `kd:${n}`);
      return angka(`√${n * n} = …`, n, pengecohAngka(n, 1, resep.maks + 5, 3), `ak:${n}`);
    }

    case 'newton': {
      const m = acakAntara(1, 50), a = acakAntara(1, 10), F = m * a;
      const tanya = pilihAcak(['F', 'm', 'a'] as const);
      if (tanya === 'F') return angka(`Benda bermassa ${m} kg dipercepat ${a} m/s². Gaya yang bekerja = … N (F = m × a)`, F, [m + a, F + m, F - a].filter((v) => v !== F), `nw:F:${m}:${a}`);
      if (tanya === 'm') return angka(`Gaya ${F} N membuat benda dipercepat ${a} m/s². Massa benda = … kg`, m, pengecohAngka(m, 1, 60, 3), `nw:m:${m}:${a}`);
      return angka(`Gaya ${F} N bekerja pada benda ${m} kg. Percepatannya = … m/s²`, a, pengecohAngka(a, 1, 15, 3), `nw:a:${m}:${a}`);
    }

    case 'ohm': {
      const I = acakAntara(1, 10), R = acakAntara(1, 24), V = I * R;
      const tanya = pilihAcak(['V', 'I', 'R'] as const);
      if (tanya === 'V') return angka(`Arus ${I} A mengalir pada hambatan ${R} Ω. Tegangan = … V (V = I × R)`, V, [I + R, V + I, V - R].filter((v) => v !== V && v > 0), `oh:V:${I}:${R}`);
      if (tanya === 'I') return angka(`Tegangan ${V} V pada hambatan ${R} Ω. Arus = … A`, I, pengecohAngka(I, 1, 15, 3), `oh:I:${I}:${R}`);
      return angka(`Tegangan ${V} V menghasilkan arus ${I} A. Hambatan = … Ω`, R, pengecohAngka(R, 1, 30, 3), `oh:R:${I}:${R}`);
    }

    case 'statistik': {
      const n = pilihAcak([5, 6, 7]);
      const data = Array.from({ length: n }, () => acakAntara(1, 20));
      const jenis = pilihAcak(['rata', 'median', 'jangkauan', 'modus'] as const);
      if (jenis === 'rata') {
        // Pastikan rata-ratanya bilangan bulat.
        const sisa = data.reduce((x, y) => x + y, 0) % n;
        data[n - 1] += sisa ? n - sisa : 0;
        const rata = data.reduce((x, y) => x + y, 0) / n;
        return angka(`Rata-rata dari ${data.join(', ')} adalah…`, rata, pengecohAngka(rata, 1, 40, 3), `st:r:${data.join(',')}`);
      }
      if (jenis === 'modus') {
        const m = data[0];
        data[1] = m;
        data[2] = m;
        const urut = acak(data);
        const lain = [...new Set(urut.filter((x) => x !== m))].slice(0, 3);
        if (lain.length < 2) lain.push(m + 1, m + 2);
        return angka(`Modus dari ${urut.join(', ')} adalah…`, m, lain.slice(0, 3), `st:mo:${urut.join(',')}`);
      }
      const urut = [...data].sort((x, y) => x - y);
      if (jenis === 'jangkauan') {
        const j = urut[n - 1] - urut[0];
        return angka(`Jangkauan dari ${data.join(', ')} adalah…`, j, [urut[n - 1], urut[0], j + 1].filter((v) => v !== j), `st:j:${data.join(',')}`);
      }
      const med = n % 2 ? urut[(n - 1) / 2] : (urut[n / 2 - 1] + urut[n / 2]) / 2;
      const pengecoh = [...new Set([urut[0], urut[n - 1], data[Math.floor(n / 2)], med + 1].filter((v) => v !== med))].slice(0, 3);
      return angka(`Median dari ${data.join(', ')} adalah…`, med, pengecoh, `st:me:${data.join(',')}`);
    }

    case 'turunan': {
      const a = acakAntara(1, 9), p = acakAntara(2, 5), b = acakAntara(-9, 9), c = acakAntara(-9, 9);
      const f = `${suku(a, p)} ${tanda(b)} ${Math.abs(b)}x ${tanda(c)} ${Math.abs(c)}`;
      const benar = `${suku(a * p, p - 1)} ${tanda(b)} ${Math.abs(b)}`;
      const pengecoh = [`${suku(a * p, p)} ${tanda(b)} ${Math.abs(b)}`, `${suku(a, p - 1)} ${tanda(b)} ${Math.abs(b)}`, `${suku(a * p, p - 1)} ${tanda(b)} ${Math.abs(b)}x`];
      return { jenis: 'pilihan-ganda', tanya: `Turunan dari f(x) = ${f} adalah f'(x) = …`, id: `td:${a}:${p}:${b}:${c}`, penjelasan: 'Aturan pangkat: turunan axⁿ adalah n·a·xⁿ⁻¹, dan turunan konstanta adalah 0.', ...denganPengecoh(benar, pengecoh) };
    }

    case 'subnet': {
      const p = acakAntara(24, 30);
      const jenis = pilihAcak(['host', 'mask', 'network'] as const);
      const blok = 2 ** (32 - p);
      if (jenis === 'host') return angka(`Berapa jumlah host yang bisa dipakai pada prefix /${p}?`, blok - 2, [blok, blok - 1, blok / 2 - 2].filter((v) => v !== blok - 2 && v >= 0), `sn:h:${p}`);
      const mask = `255.255.255.${256 - blok}`;
      if (jenis === 'mask')
        return { jenis: 'pilihan-ganda', tanya: `Subnet mask untuk prefix /${p} adalah…`, id: `sn:m:${p}`, ...denganPengecoh(mask, acak([24, 25, 26, 27, 28, 29, 30].filter((x) => x !== p)).slice(0, 3).map((x) => `255.255.255.${256 - 2 ** (32 - x)}`)) };
      const oktet3 = acakAntara(0, 255), host = acakAntara(1, 254);
      const net = Math.floor(host / blok) * blok;
      const benar = `192.168.${oktet3}.${net}`;
      const pengecoh = [...new Set([`192.168.${oktet3}.${host}`, `192.168.${oktet3}.${net + blok - 1}`, `192.168.${oktet3}.0`, `192.168.${oktet3}.${(net + blok) % 256}`])].filter((x) => x !== benar).slice(0, 3);
      return { jenis: 'pilihan-ganda', tanya: `Alamat network dari 192.168.${oktet3}.${host}/${p} adalah…`, id: `sn:n:${oktet3}:${host}:${p}`, ...denganPengecoh(benar, pengecoh) };
    }

    case 'biner': {
      const n = acakAntara(1, 255), b = n.toString(2);
      if (Math.random() < 0.5) {
        const pengecoh = [...new Set([(n + 1).toString(2), (n ^ 1 ? n ^ 2 : n + 2).toString(2), b.split('').reverse().join('')])].filter((x) => x !== b).slice(0, 3);
        return { jenis: 'pilihan-ganda', tanya: `Bilangan desimal ${n} dalam biner adalah…`, id: `bn:d:${n}`, ...denganPengecoh(b, pengecoh) };
      }
      return angka(`Bilangan biner ${b} dalam desimal adalah…`, n, [...new Set([parseInt(b.split('').reverse().join(''), 2), n + 1, n * 2])].filter((x) => x !== n).slice(0, 3), `bn:b:${n}`);
    }

    case 'resep-skala': {
      const bahan = pilihAcak([['tepung terigu', 'gram', 50], ['gula pasir', 'gram', 25], ['santan', 'ml', 50], ['telur', 'butir', 1], ['mentega', 'gram', 20]] as const);
      const perPorsi = bahan[2] * acakAntara(1, 4);
      const awal = pilihAcak([2, 4, 5]), tujuan = pilihAcak([6, 8, 10, 12, 15, 20].filter((x) => x !== awal));
      const hasil = perPorsi * tujuan;
      return angka(`Resep untuk ${awal} porsi butuh ${perPorsi * awal} ${bahan[1]} ${bahan[0]}. Untuk ${tujuan} porsi butuh … ${bahan[1]}`, hasil, [perPorsi * awal * tujuan, hasil + perPorsi, perPorsi * (tujuan - awal)].filter((v) => v !== hasil && v > 0).slice(0, 3), `rs:${bahan[0]}:${perPorsi}:${awal}:${tujuan}`);
    }

    case 'bep': {
      const unit = acakAntara(2, 40) * 10, margin = acakAntara(1, 20) * 1000;
      const varCost = acakAntara(2, 30) * 1000, harga = varCost + margin, tetap = unit * margin;
      return angka(`Biaya tetap ${rp(tetap)}, harga jual ${rp(harga)}/unit, biaya variabel ${rp(varCost)}/unit. Titik impas (BEP) = … unit`, unit, [Math.round(tetap / harga), unit + 10, unit * 2].filter((v) => v !== unit && v > 0), `bp:${tetap}:${harga}:${varCost}`);
    }

    case 'akuntansi': {
      const kewajiban = acakAntara(1, 90) * 1_000_000, modal = acakAntara(1, 90) * 1_000_000, aset = kewajiban + modal;
      const cari = pilihAcak(['aset', 'kewajiban', 'modal'] as const);
      const nilai = { aset, kewajiban, modal };
      const benar = nilai[cari];
      const diketahui = (['aset', 'kewajiban', 'modal'] as const).filter((k) => k !== cari).map((k) => `${k} ${rp(nilai[k])}`).join(', ');
      const pengecoh = [...new Set([aset + (cari === 'aset' ? modal : 0), Math.abs(kewajiban - modal), benar + 1_000_000, benar * 2])].filter((v) => v !== benar && v > 0).slice(0, 3);
      return { jenis: 'pilihan-ganda', tanya: `Diketahui ${diketahui}. Berapa ${cari}? (Aset = Kewajiban + Modal)`, id: `ak:${cari}:${kewajiban}:${modal}`, ...denganPengecoh(rp(benar), pengecoh.map(rp)) };
    }

    case 'persen': {
      const jenis = pilihAcak(['diskon', 'dari', 'naik'] as const);
      const p = pilihAcak([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]);
      const harga = acakAntara(2, 100) * 10_000;
      if (jenis === 'dari') {
        const h = (harga * p) / 100;
        return { jenis: 'pilihan-ganda', tanya: `${p}% dari ${rp(harga)} adalah…`, id: `ps:d:${p}:${harga}`, ...denganPengecoh(rp(h), [rp(harga - h), rp(h * 2), rp(h / 10)].filter((x) => x !== rp(h))) };
      }
      const h = jenis === 'diskon' ? harga - (harga * p) / 100 : harga + (harga * p) / 100;
      const salah = [rp((harga * p) / 100), rp(jenis === 'diskon' ? harga + (harga * p) / 100 : harga - (harga * p) / 100), rp(h + 10_000), rp(h - 5_000)];
      const tanya = jenis === 'diskon' ? `Harga ${rp(harga)} didiskon ${p}%. Harga yang dibayar adalah…` : `Harga ${rp(harga)} naik ${p}%. Harga barunya adalah…`;
      return { jenis: 'pilihan-ganda', tanya, id: `ps:${jenis}:${p}:${harga}`, ...denganPengecoh(rp(h), salah) };
    }

    case 'anggaran': {
      const jenis = pilihAcak(['bunga', 'cicilan', '50-30-20', 'tabung'] as const);
      if (jenis === 'bunga') {
        const pokok = acakAntara(1, 50) * 1_000_000, r = pilihAcak([2, 3, 4, 5, 6, 10]), t = acakAntara(1, 5);
        const b = (pokok * r * t) / 100;
        return { jenis: 'pilihan-ganda', tanya: `Tabungan ${rp(pokok)} dengan bunga ${r}% per tahun (bunga tunggal). Bunga setelah ${t} tahun adalah…`, id: `ag:b:${pokok}:${r}:${t}`, ...denganPengecoh(rp(b), [rp((pokok * r) / 100), rp(pokok + b), rp(b * 2)].filter((x) => x !== rp(b))) };
      }
      if (jenis === 'cicilan') {
        const bulan = pilihAcak([3, 6, 10, 12, 24]), per = acakAntara(1, 50) * 50_000, total = per * bulan;
        return { jenis: 'pilihan-ganda', tanya: `Barang seharga ${rp(total)} dicicil ${bulan} bulan tanpa bunga. Cicilan per bulan adalah…`, id: `ag:c:${total}:${bulan}`, ...denganPengecoh(rp(per), [rp(per * 2), rp(Math.round(per / 2)), rp(per + 50_000)]) };
      }
      if (jenis === 'tabung') {
        const target = acakAntara(1, 30) * 600_000, bulan = pilihAcak([6, 10, 12, 20, 24]), per = Math.ceil(target / bulan / 1000) * 1000;
        return { jenis: 'pilihan-ganda', tanya: `Ingin mengumpulkan ${rp(target)} dalam ${bulan} bulan. Minimal menabung per bulan…`, id: `ag:t:${target}:${bulan}`, ...denganPengecoh(rp(per), [rp(per * 2), rp(Math.round(per / 2 / 1000) * 1000), rp(per + 100_000)]) };
      }
      const gaji = acakAntara(20, 150) * 100_000;
      const pos = pilihAcak([['kebutuhan pokok', 50], ['keinginan', 30], ['tabungan & dana darurat', 20]] as const);
      const h = (gaji * pos[1]) / 100;
      return { jenis: 'pilihan-ganda', tanya: `Aturan 50/30/20: penghasilan ${rp(gaji)}. Jatah untuk ${pos[0]} adalah…`, id: `ag:5:${gaji}:${pos[1]}`, ...denganPengecoh(rp(h), [50, 30, 20, 10].filter((x) => x !== pos[1]).slice(0, 3).map((x) => rp((gaji * x) / 100))) };
    }

    case 'kosakata': {
      if (!bank.kosakata?.length) return null;
      const k = pilihAcak(bank.kosakata);
      const lain = acak(bank.kosakata.filter((x) => x.en !== k.en)).slice(0, 3);
      const arah = resep.arah ?? pilihAcak(['id-en', 'en-id'] as const);
      if (arah === 'id-en') return { jenis: 'pilihan-ganda', tanya: `Bahasa Inggris dari "${k.id}" adalah…`, tanpaSuara: true, id: `ks:ie:${k.en}`, ...denganPengecoh(k.en, lain.map((x) => x.en)) };
      return { jenis: 'pilihan-ganda', tanya: `"${k.en}" artinya…`, tanpaSuara: true, id: `ks:ei:${k.en}`, ...denganPengecoh(k.id, lain.map((x) => x.id)) };
    }

    case 'fakta': {
      const calon = (bank.fakta ?? []).filter((f) => !resep.kelompok || f.kelompok === resep.kelompok);
      if (!calon.length) return null;
      const f = pilihAcak(calon);
      // tanpaSuara: soal berbahasa asing (mis. tata bahasa) tidak dibacakan dengan suara Indonesia.
      return { jenis: 'pilihan-ganda', tanya: f.tanya, gambar: f.gambar, penjelasan: f.penjelasan, ...(f.tanpaSuara ? { tanpaSuara: true } : { suaraBagian: [f.tanya] }), id: `fk:${f.tanya}`, ...denganPengecoh(f.jawab, acak(f.salah).slice(0, 3)) };
    }

    case 'nilai-angka': {
      // Bilangan dengan angka berbeda semua agar pertanyaannya tidak ambigu.
      let n = 0;
      for (let i = 0; i < 50; i++) { n = acakAntara(10, resep.maks); if (new Set(String(n)).size === String(n).length) break; }
      const d = String(n).split('');
      const pos = acakAntara(0, d.length - 1);
      const nilai = Number(d[pos]) * 10 ** (d.length - 1 - pos);
      const namaTempat = ['satuan', 'puluhan', 'ratusan', 'ribuan', 'puluh ribuan', 'ratus ribuan'][d.length - 1 - pos];
      if (Math.random() < 0.5) {
        const pengecoh = [Number(d[pos]), nilai * 10, nilai / 10].filter((x) => Number.isInteger(x) && x !== nilai && x >= 0);
        return angka(`Nilai angka ${d[pos]} pada bilangan ${n.toLocaleString('id-ID')} adalah…`, nilai, pengecoh, `na:${n}:${pos}`);
      }
      const tempat = ['satuan', 'puluhan', 'ratusan', 'ribuan', 'puluh ribuan', 'ratus ribuan'];
      const salah = acak(tempat.slice(0, d.length).filter((x) => x !== namaTempat)).slice(0, 3);
      const tanya = `Angka ${d[pos]} pada bilangan ${n.toLocaleString('id-ID')} menempati tempat…`;
      return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `nt2:${n}:${pos}`, ...denganPengecoh(namaTempat, salah.length ? salah : ['satuan', 'puluhan'].filter((x) => x !== namaTempat)) };
    }

    case 'uang': {
      const PECAHAN = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000].filter((x) => x <= resep.maks / 2 || x <= 1000);
      const ambil = acakAntara(2, 3);
      const daftar = Array.from({ length: ambil }, () => pilihAcak(PECAHAN)).sort((a, b) => b - a);
      const total = daftar.reduce((a, b) => a + b, 0);
      const kecil = Math.min(...daftar);
      const pengecoh = [total + kecil, total - kecil, total + 1000, total * 10].filter((x) => x > 0 && x !== total);
      const tanya = `${daftar.map(rp).join(' + ')} = …`;
      return { jenis: 'pilihan-ganda', tanya, gambar: '💰', suaraBagian: [tanya], id: `ua:${daftar.join('+')}`, ...denganPengecoh(rp(total), [...new Set(pengecoh)].slice(0, 3).map(rp)) };
    }

    case 'jam': {
      const j = acakAntara(1, 12);
      const pilihanMenit = resep.menit === 60 ? [0] : resep.menit === 30 ? [0, 30] : resep.menit === 15 ? [0, 15, 30, 45] : Array.from({ length: 12 }, (_, i) => i * 5);
      const m = pilihAcak(pilihanMenit);
      const berikut = j === 12 ? 1 : j + 1;
      const jarumPanjang = m === 0 ? 12 : m / 5;
      const jarumPendek = m === 0 ? `tepat di angka ${j}` : m < 30 ? `lewat sedikit dari angka ${j}` : m === 30 ? `tepat di tengah antara angka ${j} dan ${berikut}` : `di antara angka ${j} dan ${berikut}, mendekati ${berikut}`;
      const tulis = (jj: number, mm: number) => `pukul ${jj}.${String(mm).padStart(2, '0')}`;
      const tanya = `Jarum pendek ${jarumPendek}, jarum panjang di angka ${jarumPanjang}. Jam menunjukkan…`;
      const salah = [tulis(berikut, m), tulis(jarumPanjang, (j * 5) % 60), tulis(j, (m + 30) % 60)];
      return { jenis: 'pilihan-ganda', tanya, gambar: '🕰️', suaraBagian: [tanya], id: `jm:${j}:${m}`, ...denganPengecoh(tulis(j, m), salah) };
    }

    case 'konversi': {
      const [besar, kecil, kali] = pilihAcak(resep.satuan);
      const n = acakAntara(1, resep.maks);
      const benar = n * kali;
      const kebalik = Math.random() < 0.4;
      const tanya = kebalik ? `${benar.toLocaleString('id-ID')} ${kecil} = … ${besar}` : `${n} ${besar} = … ${kecil}`;
      const jawab = kebalik ? n : benar;
      const pengecoh = kebalik ? [n * 10, n * 100, n + 1].filter((x) => x !== n) : [n * kali * 10, n * kali / 10, n + kali].filter((x) => Number.isInteger(x) && x !== benar);
      return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `kv:${tanya}`, ...denganPengecoh(jawab.toLocaleString('id-ID'), [...new Set(pengecoh)].slice(0, 3).map((x) => x.toLocaleString('id-ID'))) };
    }

    case 'data': {
      // Piktogram: 3–4 jenis benda dengan jumlah berbeda-beda (tidak kembar agar "terbanyak" jelas).
      const jenis = acak(bank.barang ?? []).slice(0, acakAntara(3, 4));
      if (jenis.length < 3) return null;
      const jumlah = acak(Array.from({ length: resep.maks }, (_, i) => i + 1)).slice(0, jenis.length);
      const tabel = jenis.map((b, i) => `${b.nama}: ${b.gambar.repeat(jumlah[i])}`).join('\n');
      const mode = pilihAcak(['banyak', 'terbanyak', 'tersedikit', 'selisih'] as const);
      const iMaks = jumlah.indexOf(Math.max(...jumlah)), iMin = jumlah.indexOf(Math.min(...jumlah));
      const nama = jenis.map((b) => b.nama);
      if (mode === 'terbanyak' || mode === 'tersedikit') {
        const i = mode === 'terbanyak' ? iMaks : iMin;
        return { jenis: 'pilihan-ganda', tanya: `${tabel}\nBenda yang paling ${mode === 'terbanyak' ? 'banyak' : 'sedikit'} adalah…`, id: `dt:${tabel}:${mode}`, ...denganPengecoh(nama[i], nama.filter((_, k) => k !== i)) };
      }
      if (mode === 'selisih') {
        const s = jumlah[iMaks] - jumlah[iMin];
        return angka(`${tabel}\nSelisih ${nama[iMaks]} dan ${nama[iMin]} adalah…`, s, pengecohAngka(s, 0, resep.maks), `dt:${tabel}:sl`);
      }
      const i = acakAntara(0, jenis.length - 1);
      return angka(`${tabel}\nBanyak ${nama[i]} adalah…`, jumlah[i], pengecohAngka(jumlah[i], 1, resep.maks), `dt:${tabel}:${i}`);
    }

    case 'faktor-kelipatan': {
      const mode = pilihAcak(resep.mode ?? ['faktor', 'kelipatan', 'kpk', 'fpb', 'prima']);
      const faktorDari = (n: number) => Array.from({ length: n }, (_, i) => i + 1).filter((x) => n % x === 0);
      const fpb = (a: number, b: number): number => (b ? fpb(b, a % b) : a);
      if (mode === 'faktor') {
        let n = 0;
        for (let i = 0; i < 50; i++) { n = acakAntara(6, Math.max(12, resep.maks)); if (faktorDari(n).length >= 4) break; }
        const f = faktorDari(n);
        const benar = pilihAcak(f.filter((x) => x > 1 && x < n).length ? f.filter((x) => x > 1 && x < n) : f);
        const bukan = acak(Array.from({ length: n - 1 }, (_, i) => i + 2).filter((x) => n % x !== 0)).slice(0, 3);
        const tanya = `Bilangan berikut yang merupakan faktor dari ${n} adalah…`;
        return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `fk1:${n}:${benar}`, ...denganPengecoh(String(benar), bukan.map(String)) };
      }
      if (mode === 'kelipatan') {
        const k = acakAntara(2, 9), m = acakAntara(2, 12);
        const benar = k * m;
        const bukan = acak([benar + 1, benar - 1, benar + 2, benar + k + 1, benar - k + 1].filter((x) => x > 0 && x % k !== 0)).slice(0, 3);
        const tanya = `Bilangan berikut yang merupakan kelipatan ${k} adalah…`;
        return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `kl1:${k}:${benar}`, ...denganPengecoh(String(benar), bukan.map(String)) };
      }
      if (mode === 'prima') {
        const PRIMA = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
        const benar = pilihAcak(PRIMA);
        const bukan = acak([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 25, 27, 33, 35, 39, 45, 49]).slice(0, 3);
        const tanya = 'Bilangan berikut yang merupakan bilangan prima adalah…';
        return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `pr:${benar}:${bukan.join()}`, ...denganPengecoh(String(benar), bukan.map(String)) };
      }
      let a = acakAntara(2, 15), b = acakAntara(2, 15);
      while (b === a) b = acakAntara(2, 15);
      if (mode === 'fpb') { const k = acakAntara(2, 6); a *= k; b *= k; }
      const hasil = mode === 'kpk' ? (a * b) / fpb(a, b) : fpb(a, b);
      const pengecoh = mode === 'kpk' ? [a * b, hasil * 2, hasil + Math.min(a, b)] : [fpb(a, b) * 2, Math.min(a, b), 1];
      return angka(`${mode.toUpperCase()} dari ${a} dan ${b} adalah…`, hasil, pengecoh.filter((x) => x !== hasil && x > 0), `${mode}:${a}:${b}`);
    }

    case 'keliling-luas': {
      const bentuk = pilihAcak(resep.segitiga ? ['persegi', 'persegi panjang', 'segitiga siku-siku'] : ['persegi', 'persegi panjang']);
      const ukuranMaks = Math.max(3, resep.maks);
      if (bentuk === 'segitiga siku-siku') {
        const a = acakAntara(2, ukuranMaks), t = acakAntara(2, ukuranMaks) * 2; // tinggi genap agar luas bulat
        const luas = (a * t) / 2;
        return angka(`Segitiga siku-siku dengan alas ${a} cm dan tinggi ${t} cm. Luasnya … cm²`, luas, [a * t, a + t, luas + a], `kls:${a}:${t}`);
      }
      const p = acakAntara(2, ukuranMaks);
      const l = bentuk === 'persegi' ? p : (() => { let x = acakAntara(1, ukuranMaks); while (x === p) x = acakAntara(1, ukuranMaks); return x; })();
      const keliling = Math.random() < 0.5;
      const hasil = keliling ? 2 * (p + l) : p * l;
      const salah = keliling ? [p * l, p + l, 4 * p + l] : [2 * (p + l), p + l, p * l + p];
      const ket = bentuk === 'persegi' ? `Persegi dengan sisi ${p} cm` : `Persegi panjang dengan panjang ${Math.max(p, l)} cm dan lebar ${Math.min(p, l)} cm`;
      return angka(`${ket}. ${keliling ? 'Kelilingnya … cm' : 'Luasnya … cm²'}`, hasil, salah, `kl:${bentuk}:${p}:${l}:${keliling}`);
    }

    case 'pecahan': {
      const mode = pilihAcak(resep.mode ?? ['senilai', 'sederhana', 'desimal', 'banding']);
      const fpb = (a: number, b: number): number => (b ? fpb(b, a % b) : a);
      if (mode === 'senilai') {
        const b = acakAntara(2, 9), a = acakAntara(1, b - 1), k = acakAntara(2, 5);
        return angka(`${a}/${b} = …/${b * k}`, a * k, [a + k, a * k + 1, b * k - a], `ps:${a}:${b}:${k}`);
      }
      if (mode === 'sederhana') {
        let b = acakAntara(2, 9), a = acakAntara(1, b - 1);
        const g = fpb(a, b); a /= g; b /= g;
        const k = acakAntara(2, 5);
        const benar = `${a}/${b}`;
        const salah = [`${a * k}/${b}`, `${a}/${b * k}`, `${a + 1}/${b + 1}`, `${b}/${a}`].filter((x) => { const [p, q] = x.split('/').map(Number); return p * b !== q * a; });
        const tanya = `Bentuk paling sederhana dari ${a * k}/${b * k} adalah…`;
        return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `pd:${a}:${b}:${k}`, ...denganPengecoh(benar, [...new Set(salah)].slice(0, 3)) };
      }
      if (mode === 'desimal') {
        const per = pilihAcak([10, 100]);
        const a = acakAntara(1, per - 1);
        const desimal = (a / per).toFixed(per === 10 ? 1 : 2).replace('.', ',');
        const salah = [(a / (per * 10)).toFixed(per === 10 ? 2 : 3), String(a), ((a + 1) / per).toFixed(per === 10 ? 1 : 2)].map((x) => x.replace('.', ','));
        const tanya = `Pecahan ${a}/${per} dalam bentuk desimal adalah…`;
        return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `dc:${a}:${per}`, ...denganPengecoh(desimal, [...new Set(salah)].filter((x) => x !== desimal)) };
      }
      if (mode === 'tambah') {
        const b = acakAntara(3, 12), a = acakAntara(1, b - 2), c = acakAntara(1, b - a - 1);
        const benar = `${a + c}/${b}`;
        const salah = [`${a + c}/${b * 2}`, `${a * c}/${b}`, `${a + c + 1}/${b}`];
        const tanya = `${a}/${b} + ${c}/${b} = …`;
        return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `pt:${a}:${c}:${b}`, ...denganPengecoh(benar, salah.filter((x) => x !== benar)) };
      }
      const sederhanakan = (p: number, q: number) => { const g = fpb(Math.abs(p), q) || 1; return [p / g, q / g] as const; };
      const tulis = (p: number, q: number) => { const [x, y] = sederhanakan(p, q); return y === 1 ? String(x) : `${x}/${y}`; };
      const nilaiStr = (x: string) => { const [p, q] = x.split('/').map(Number); return q ? p / q : p; };
      const pgBeda = (tanya: string, benar: string, calon: string[], id: string) => {
        const salah = [...new Set(calon.map((x) => x.replace(/^(\d+)\/1$/, '$1')))].filter((x) => Math.abs(nilaiStr(x) - nilaiStr(benar)) > 1e-9 && !x.startsWith('-') && !x.startsWith('0'));
        return { jenis: 'pilihan-ganda' as const, tanya, suaraBagian: [tanya], id, ...denganPengecoh(benar, salah.slice(0, 3)) };
      };
      if (mode === 'tambah-beda' || mode === 'kurang-beda') {
        let b1 = 2, b2 = 2;
        while (b1 === b2) { b1 = acakAntara(2, 8); b2 = acakAntara(2, 8); }
        const a1 = acakAntara(1, b1 - 1), a2 = acakAntara(1, b2 - 1);
        const tambah = mode === 'tambah-beda' || a1 * b2 === a2 * b1;
        const [x1, y1, x2, y2] = !tambah && a1 * b2 < a2 * b1 ? [a2, b2, a1, b1] : [a1, b1, a2, b2];
        const pembilang = tambah ? x1 * y2 + x2 * y1 : x1 * y2 - x2 * y1;
        const benar = tulis(pembilang, y1 * y2);
        const salah = [tambah ? `${x1 + x2}/${y1 + y2}` : `${Math.abs(x1 - x2)}/${Math.abs(y1 - y2) || 1}`, tulis(pembilang + 1, y1 * y2), tulis(pembilang, y1 * y2 * 2), tulis(tambah ? x1 * x2 : x1 * y2 + x2 * y1, y1 * y2), tulis(Math.max(1, pembilang - 1), y1 * y2)];
        return pgBeda(`${x1}/${y1} ${tambah ? '+' : '−'} ${x2}/${y2} = … (bentuk paling sederhana)`, benar, salah, `pb2:${x1}/${y1}${tambah}${x2}/${y2}`);
      }
      if (mode === 'kali') {
        const b1 = acakAntara(2, 9), b2 = acakAntara(2, 9), a1 = acakAntara(1, b1 - 1), a2 = acakAntara(1, b2 - 1);
        const benar = tulis(a1 * a2, b1 * b2);
        const salah = [tulis(a1 * a2, b1 + b2), tulis(a1 + a2, b1 * b2), tulis(a1 * b2, a2 * b1), tulis(a1 * a2 + 1, b1 * b2)];
        return pgBeda(`${a1}/${b1} × ${a2}/${b2} = … (bentuk paling sederhana)`, benar, salah, `pk:${a1}/${b1}x${a2}/${b2}`);
      }
      if (mode === 'campuran') {
        const q = acakAntara(2, 9), utuh = acakAntara(1, 5), sisa = acakAntara(1, q - 1);
        const p = utuh * q + sisa;
        if (Math.random() < 0.5) {
          const benarC = `${utuh} ${sisa}/${q}`;
          const salah = [`${utuh + 1} ${sisa}/${q}`, `${utuh} ${sisa}/${q + 1}`, `${sisa} ${utuh}/${q}`, `${Math.max(1, utuh - 1) === utuh ? utuh + 2 : utuh - 1} ${sisa}/${q}`, `${utuh} ${q}/${sisa}`].filter((x) => {
            const m = x.match(/^(\d+) (\d+)\/(\d+)$/)!; const [u, a2, b2] = [+m[1], +m[2], +m[3]];
            return x !== benarC && a2 < b2 && Math.abs(u + a2 / b2 - p / q) > 1e-9;
          });
          const tanya = `Pecahan ${p}/${q} jika diubah menjadi pecahan campuran adalah…`;
          return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `pc1:${p}/${q}`, ...denganPengecoh(benarC, [...new Set(salah)].slice(0, 3)) };
        }
        return angka(`${utuh} ${sisa}/${q} = …/${q}`, p, [utuh + sisa, utuh * sisa + q, p + q], `pc2:${utuh}:${sisa}:${q}`);
      }
      if (mode === 'persen') {
        const [p, q] = pilihAcak([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [1, 25], [1, 50], [3, 20]] as const);
        const persen = (p * 100) / q;
        if (Math.random() < 0.5) return angka(`Pecahan ${p}/${q} sama dengan … %`, persen, [p * 10, q, persen + 5, persen * 2].filter((x) => x <= 100), `pp:${p}/${q}`);
        const tanya = `${persen}% dalam bentuk pecahan paling sederhana adalah…`;
        return pgBeda(tanya, `${p}/${q}`, [`${persen}/10`, `${q}/${p}`, `${p}/${q * 2}`, `${p + 1}/${q}`, `1/${persen}`], `pp2:${persen}`);
      }
      // banding: dua pecahan berbeda nilai
      let p1 = [0, 0], p2 = [0, 0];
      do { const b1 = acakAntara(2, 10), b2 = acakAntara(2, 10); p1 = [acakAntara(1, b1 - 1), b1]; p2 = [acakAntara(1, b2 - 1), b2]; } while (p1[0] * p2[1] === p2[0] * p1[1]);
      const besar = p1[0] * p2[1] > p2[0] * p1[1] ? p1 : p2, kecil = besar === p1 ? p2 : p1;
      const tanya = `Mana yang lebih besar: ${p1[0]}/${p1[1]} atau ${p2[0]}/${p2[1]}?`;
      return { jenis: 'pilihan-ganda', tanya, suaraBagian: [tanya], id: `pb:${p1}:${p2}`, ...denganPengecoh(`${besar[0]}/${besar[1]}`, [`${kecil[0]}/${kecil[1]}`]) };
    }

    case 'terapan': {
      const mode = pilihAcak(resep.mode ?? ['volume', 'kecepatan', 'skala', 'debit']);
      if (mode === 'volume') {
        if (Math.random() < 0.4) {
          const s = acakAntara(2, 12);
          return angka(`Kubus dengan panjang rusuk ${s} cm. Volumenya … cm³`, s ** 3, [s * s, 6 * s * s, 12 * s, s ** 3 + s], `vk:${s}`);
        }
        const p = acakAntara(3, 15), l = acakAntara(2, 10), t = acakAntara(2, 10);
        return angka(`Balok dengan panjang ${p} cm, lebar ${l} cm, dan tinggi ${t} cm. Volumenya … cm³`, p * l * t, [p + l + t, 2 * (p * l + p * t + l * t), p * l, p * l * t + p], `vb:${p}:${l}:${t}`);
      }
      if (mode === 'lingkaran') {
        const pakai722 = Math.random() < 0.6;
        const r = pakai722 ? 7 * acakAntara(1, 4) : 10 * acakAntara(1, 5);
        const piTeks = pakai722 ? 'π = 22/7' : 'π = 3,14';
        const piNilai = pakai722 ? 22 / 7 : 3.14;
        const fmt = (x: number) => (Number.isInteger(x) ? x : Number(x.toFixed(2)));
        const pakaiD = Math.random() < 0.3;
        const ket = pakaiD ? `diameter ${2 * r} cm` : `jari-jari ${r} cm`;
        if (Math.random() < 0.5) {
          const kel = fmt(2 * piNilai * r);
          return angkaDesimal(`Lingkaran dengan ${ket} (${piTeks}). Kelilingnya … cm`, kel, [fmt(piNilai * r * r), fmt(piNilai * r), fmt(kel + 2 * r)], `lk:${r}:${pakai722}:${pakaiD}`);
        }
        const luas = fmt(piNilai * r * r);
        return angkaDesimal(`Lingkaran dengan ${ket} (${piTeks}). Luasnya … cm²`, luas, [fmt(2 * piNilai * r), fmt(piNilai * 4 * r * r), fmt(piNilai * r)], `ll:${r}:${pakai722}:${pakaiD}`);
      }
      if (mode === 'tabung') {
        const r = 7 * acakAntara(1, 3), t = acakAntara(2, 20);
        const v = Math.round((22 / 7) * r * r * t);
        return angka(`Tabung dengan jari-jari alas ${r} cm dan tinggi ${t} cm (π = 22/7). Volumenya … cm³`, v, [22 * r * r / 7, 44 * r * t / 7, v + 22 * r * r / 7].map(Math.round), `tb:${r}:${t}`);
      }
      if (mode === 'prisma') {
        const a = acakAntara(2, 12), ts = acakAntara(1, 6) * 2, T = acakAntara(3, 20);
        const v = (a * ts / 2) * T;
        return angka(`Prisma segitiga: alas segitiga ${a} cm, tinggi segitiga ${ts} cm, tinggi prisma ${T} cm. Volumenya … cm³`, v, [a * ts * T, a * ts / 2, v + T], `pr2:${a}:${ts}:${T}`);
      }
      if (mode === 'luas-permukaan') {
        if (Math.random() < 0.5) {
          const sisi = acakAntara(2, 12);
          return angka(`Luas permukaan kubus dengan rusuk ${sisi} cm adalah … cm²`, 6 * sisi * sisi, [sisi ** 3, 4 * sisi * sisi, 12 * sisi], `lpk:${sisi}`);
        }
        const p = acakAntara(3, 12), l = acakAntara(2, 10), t = acakAntara(2, 10);
        const lp = 2 * (p * l + p * t + l * t);
        return angka(`Luas permukaan balok dengan p = ${p} cm, l = ${l} cm, t = ${t} cm adalah … cm²`, lp, [p * l * t, p * l + p * t + l * t, 2 * (p + l + t)], `lpb:${p}:${l}:${t}`);
      }
      if (mode === 'kecepatan') {
        const v = acakAntara(2, 20) * 5, w = acakAntara(2, 6), j = v * w;
        const tanya = pilihAcak(['jarak', 'waktu', 'kecepatan'] as const);
        if (tanya === 'jarak') return angka(`Sebuah mobil melaju dengan kecepatan ${v} km/jam selama ${w} jam. Jarak yang ditempuh … km`, j, [v + w, j + v, j - v, v * (w + 1) + 10], `kc1:${v}:${w}`);
        if (tanya === 'waktu') return angka(`Jarak ${j} km ditempuh dengan kecepatan ${v} km/jam. Waktu yang diperlukan … jam`, w, [w + 1, w + 2, w - 1].filter((x) => x > 0), `kc2:${v}:${w}`);
        return angka(`Sebuah bus menempuh jarak ${j} km dalam ${w} jam. Kecepatan rata-ratanya … km/jam`, v, [v + 10, v - 10, j - w, j * w].filter((x) => x > 0), `kc3:${v}:${w}`);
      }
      if (mode === 'skala') {
        const skala = pilihAcak([100000, 200000, 250000, 500000, 1000000, 1500000, 2000000]);
        const cm = acakAntara(2, 15);
        const km = (cm * skala) / 100000;
        if (Number.isInteger(km) && Math.random() < 0.35) return angka(`Skala peta 1 : ${skala.toLocaleString('id-ID')}. Jarak sebenarnya ${km} km. Jarak pada peta … cm`, cm, [cm * 10, km, cm + 1, cm * 2].filter((x) => x !== cm), `sk3:${skala}:${cm}`);
        if (!Number.isInteger(km)) return angka(`Skala 1 : ${skala.toLocaleString('id-ID')}. Jarak pada peta ${cm} cm. Jarak sebenarnya … m`, (cm * skala) / 100, [(cm * skala) / 1000, (cm * skala) / 10, cm * 100], `sk2:${skala}:${cm}`);
        return angka(`Skala peta 1 : ${skala.toLocaleString('id-ID')}. Jarak pada peta ${cm} cm. Jarak sebenarnya … km`, km, [km * 10, km / 10, km + cm, cm * skala / 1000].filter((x) => Number.isInteger(x) && x > 0), `sk:${skala}:${cm}`);
      }
      const debit = pilihAcak([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), menit = acakAntara(2, 12), vol = debit * menit;
      if (Math.random() < 0.5) return angka(`Kran mengalirkan air ${debit} liter per menit. Dalam ${menit} menit, air yang keluar … liter`, vol, [debit + menit, vol + debit, vol - debit], `db1:${debit}:${menit}`);
      return angka(`Bak berisi ${vol} liter air terisi penuh dalam ${menit} menit. Debit airnya … liter/menit`, debit, [debit + 1, debit + 2, debit - 1, vol - menit].filter((x) => x > 0), `db2:${debit}:${menit}`);
    }

    case 'pernyataan': {
      // Mode "benar": 1 pernyataan benar + 3 salah. Mode "salah": 1 salah + 3 benar.
      const modeBenar = resep.salah.length < 3 || (resep.benar.length >= 3 && Math.random() < 0.6);
      const [jawaban, pengecoh] = modeBenar ? [resep.benar, resep.salah] : [resep.salah, resep.benar];
      const benar = pilihAcak(jawaban);
      const lain = acak(pengecoh).slice(0, 3);
      const tanya = modeBenar ? `Pernyataan yang BENAR tentang ${resep.topik} adalah…` : `Pernyataan yang SALAH tentang ${resep.topik} adalah…`;
      return { jenis: 'pilihan-ganda', tanya, ...(resep.tanpaSuara ? { tanpaSuara: true } : { suaraBagian: [tanya] }), id: `pn:${modeBenar ? 'b' : 's'}:${benar}`, ...denganPengecoh(benar, lain) };
    }

    case 'tabel': {
      // Pilih satu baris; tanyakan b dari a (atau a dari b jika ada template tanyaA).
      const [a, b] = pilihAcak(resep.baris);
      // Mode "TIDAK termasuk": 1 pilihan dari kelompok lain + 3 pilihan dari kelompok b (hanya satu jawaban benar).
      const sekelompok = resep.baris.filter((r) => r[1] === b).map((r) => r[0]);
      const lainKelompok = resep.baris.filter((r) => r[1] !== b && !sekelompok.includes(r[0])).map((r) => r[0]);
      if (resep.tanyaA?.length && sekelompok.length >= 4 && lainKelompok.length && Math.random() < 0.3) {
        const benarT = pilihAcak(lainKelompok);
        const tanyaT = `Manakah yang TIDAK termasuk "${b}"?`;
        return { jenis: 'pilihan-ganda', tanya: tanyaT, ...(resep.tanpaSuara ? { tanpaSuara: true } : { suaraBagian: [tanyaT] }), id: `tbn:${b}:${benarT}`, ...denganPengecoh(benarT, acak(sekelompok).slice(0, 3)) };
      }
      const balik = !!resep.tanyaA?.length && Math.random() < 0.4;
      const tanya = pilihAcak(balik ? resep.tanyaA! : resep.tanyaB).replace('{a}', a).replace('{b}', b);
      const benar = balik ? a : b;
      // Anti-ambigu: buang pengecoh yang juga benar (baris lain dengan kunci yang sama).
      const jugaBenar = new Set(resep.baris.filter((r) => (balik ? r[1] === b : r[0] === a)).map((r) => (balik ? r[0] : r[1])));
      const lain = acak([...new Set(resep.baris.map((r) => (balik ? r[0] : r[1])))].filter((x) => !jugaBenar.has(x))).slice(0, 3);
      return { jenis: 'pilihan-ganda', tanya, ...(resep.tanpaSuara ? { tanpaSuara: true } : { suaraBagian: [tanya] }), id: `tb:${tanya}`, ...denganPengecoh(benar, lain) };
    }

    case 'kamus': {
      // Kosakata/frasa bahasa asing per tingkat (A1–C2). Pengecoh diambil dari tema yang sama dulu.
      const semua = (bank.kamus ?? []).filter((k) => k.level === resep.level);
      const calon = resep.tema ? semua.filter((k) => k.tema === resep.tema) : semua;
      if (calon.length < 3) return null;
      const k = pilihAcak(calon);
      const lain = [...acak(calon.filter((x) => x.asing !== k.asing && x.id !== k.id)), ...acak(semua.filter((x) => x.tema !== k.tema))].slice(0, 3);
      // \u2068…\u2069 = "isolasi arah": tulisan kanan-ke-kiri (Arab) dan cara baca Latin
      // ditata terpisah, jadi tanda kurung/tanya tidak loncat posisinya.
      const tulis = (x: typeof k) => (x.baca ? `\u2068${x.asing}\u2069 \u2066(${x.baca})\u2069` : x.asing);
      const lafal = { teks: k.asing, lang: resep.lang };
      if (Math.random() < 0.5)
        return { jenis: 'pilihan-ganda', tanya: `"${k.id}" dalam bahasa ${resep.nama} adalah…`, tanpaSuara: true, lafal, id: `km:ia:${k.asing}`, ...denganPengecoh(tulis(k), lain.map(tulis)) };
      return { jenis: 'pilihan-ganda', tanya: `${tulis(k)} artinya…`, tanpaSuara: true, lafal, id: `km:ai:${k.asing}`, ...denganPengecoh(k.id, lain.map((x) => x.id)) };
    }

    default:
      return null;
  }
}

/** Seperti angka(), tetapi menampilkan desimal dengan koma (gaya Indonesia). */
function angkaDesimal(tanya: string, benar: number, pengecoh: number[], id: string): Soal {
  const f = (x: number) => x.toLocaleString('id-ID', { maximumFractionDigits: 2 });
  const unik = [...new Set(pengecoh.filter((x) => Math.abs(x - benar) > 1e-9))];
  for (let d = 1; unik.length < 2; d++) if (!unik.includes(benar + d)) unik.push(benar + d);
  return { jenis: 'pilihan-ganda', tanya, id, suaraBagian: [tanya], ...denganPengecoh(f(benar), unik.slice(0, 3).map(f)) };
}

/** Soal pilihan ganda berjawaban angka. */
function angka(tanya: string, benar: number, pengecoh: number[], id: string, suaraBagian?: string[]): Soal {
  const unik = [...new Set(pengecoh.filter((x) => x !== benar))];
  for (let d = 1; unik.length < 2; d++) if (!unik.includes(benar + d)) unik.push(benar + d);
  return { jenis: 'pilihan-ganda', tanya, id, suaraBagian, ...denganPengecoh(String(benar), unik.slice(0, 3).map(String)) };
}

const rp = (n: number) => `Rp${Math.round(n).toLocaleString('id-ID')}`;
const tanda = (n: number) => (n < 0 ? '−' : '+');
const PANGKAT = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'];
const suku = (a: number, p: number) => (p === 0 ? `${a}` : `${a === 1 ? '' : a}x${p === 1 ? '' : PANGKAT[p]}`);
