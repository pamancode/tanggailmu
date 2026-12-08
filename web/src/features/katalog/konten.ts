// Pembaca konten otomatis.
//
// Semua file JSON di src/content dibaca saat build (import.meta.glob), lalu disusun
// menjadi pohon jenjang → jalur → mapel → bab → pelajaran berdasarkan NAMA FOLDER.
// Karena itu, menambah materi cukup dengan menambah file/folder — tanpa mengubah kode.
//
// Aturan nama:
//   - Angka di depan (mis. "01-") hanya untuk urutan dan dibuang dari ID.
//   - "_info.json"      = keterangan folder (nama, ikon, status, dll.)
//   - "_permainan.json" = daftar permainan untuk satu jalur
//   - "_bank.json"      = bahan bank soal acak untuk satu jalur
//   - file lain         = satu pelajaran (harus berada di tingkat bab)

import type {
  Bab,
  BankSoal,
  DataPelajaran,
  InfoBab,
  InfoJalur,
  InfoJenjang,
  InfoMapel,
  Jalur,
  Jenjang,
  Mapel,
  Pelajaran,
  Permainan,
} from './tipe';

const berkas = import.meta.glob('../../content/**/*.json', { eager: true, import: 'default' }) as Record<
  string,
  unknown
>;

interface Folder {
  segmen: string;
  info?: unknown;
  permainan?: { permainan: Permainan[] };
  bank?: BankSoal;
  folder: Map<string, Folder>;
  file: Map<string, unknown>;
}

const folderBaru = (segmen: string): Folder => ({ segmen, folder: new Map(), file: new Map() });

/** "01-huruf-vokal.json" → "huruf-vokal" */
const keSlug = (nama: string) => nama.replace(/\.json$/, '').replace(/^\d+[-_]/, '');
const urutNama = (a: string, b: string) => a.localeCompare(b, undefined, { numeric: true });

// 1. Susun semua berkas menjadi pohon folder.
const akar = folderBaru('');
for (const [jalurBerkas, isi] of Object.entries(berkas)) {
  const relatif = jalurBerkas.split('/content/')[1];
  const segmen = relatif.split('/');
  const nama = segmen.pop()!;
  let f = akar;
  for (const s of segmen) {
    if (!f.folder.has(s)) f.folder.set(s, folderBaru(s));
    f = f.folder.get(s)!;
  }
  if (nama === '_info.json') f.info = isi;
  else if (nama === '_permainan.json') f.permainan = isi as Folder['permainan'];
  else if (nama === '_bank.json') f.bank = isi as BankSoal;
  else f.file.set(nama, isi);
}

const anak = (f: Folder) => [...f.folder.values()].sort((a, b) => urutNama(a.segmen, b.segmen));

// 2. Ubah pohon folder menjadi struktur bertipe.
const indeksPelajaran = new Map<string, Pelajaran>();

function bangunBab(f: Folder, jenjangId: string, jalurId: string, mapelId: string): Bab {
  const id = keSlug(f.segmen);
  const kunci = `${jenjangId}.${jalurId}.${mapelId}.${id}`;
  const pelajaran = [...f.file.entries()]
    .sort(([a], [b]) => urutNama(a, b))
    .map(([nama, data]) => {
      const slug = keSlug(nama);
      const p: Pelajaran = { ...(data as DataPelajaran), id: `${kunci}.${slug}`, slug, jenjangId, jalurId, mapelId, babId: id };
      indeksPelajaran.set(p.id, p);
      return p;
    });
  return { id, kunci, info: (f.info as InfoBab) ?? { jenis: 'bab', nama: id }, pelajaran };
}

function bangunMapel(f: Folder, jenjangId: string, jalurId: string): Mapel {
  const id = keSlug(f.segmen);
  return {
    id,
    kunci: `${jenjangId}.${jalurId}.${id}`,
    info: (f.info as InfoMapel) ?? { jenis: 'mapel', nama: id, ikon: '📚' },
    bab: anak(f).map((b) => bangunBab(b, jenjangId, jalurId, id)),
  };
}

function bangunJalur(f: Folder, jenjangId: string): Jalur {
  const id = keSlug(f.segmen);
  return {
    id,
    kunci: `${jenjangId}.${id}`,
    info: (f.info as InfoJalur) ?? { jenis: 'jalur', nama: id, status: 'segera' },
    mapel: anak(f).map((m) => bangunMapel(m, jenjangId, id)),
    permainan: f.permainan?.permainan ?? [],
    bank: f.bank,
  };
}

export const daftarJenjang: Jenjang[] = anak(akar).map((f) => {
  const id = keSlug(f.segmen);
  return {
    id,
    info: (f.info as InfoJenjang) ?? { jenis: 'jenjang', nama: id, ikon: '📚', status: 'segera', gaya: 'anak' },
    jalur: anak(f).map((j) => bangunJalur(j, id)),
  };
});

// ---------- Fungsi pencarian ----------

export const cariJenjang = (id?: string) => daftarJenjang.find((j) => j.id === id);
export const cariJalur = (jenjangId?: string, jalurId?: string) =>
  cariJenjang(jenjangId)?.jalur.find((j) => j.id === jalurId);
export const cariMapel = (jenjangId?: string, jalurId?: string, mapelId?: string) =>
  cariJalur(jenjangId, jalurId)?.mapel.find((m) => m.id === mapelId);
export const cariPelajaran = (id?: string) => (id ? indeksPelajaran.get(id) : undefined);

/** Semua pelajaran di bawah sebuah kunci (jalur/mapel/bab), mis. "sd.awal.membaca". */
export const pelajaranDi = (kunci: string) =>
  [...indeksPelajaran.values()].filter((p) => p.id.startsWith(kunci + '.'));

export const semuaPelajaran = () => [...indeksPelajaran.values()];

/** Pelajaran sesudahnya dalam mapel yang sama (untuk tombol "Pelajaran berikutnya"). */
export function pelajaranBerikutnya(p: Pelajaran): Pelajaran | undefined {
  const daftar = pelajaranDi(`${p.jenjangId}.${p.jalurId}.${p.mapelId}`);
  const i = daftar.findIndex((x) => x.id === p.id);
  return i >= 0 ? daftar[i + 1] : undefined;
}

/** Alamat halaman sebuah pelajaran. */
export const alamatPelajaran = (p: Pelajaran) => `/belajar/${p.jenjangId}/${p.jalurId}/${p.mapelId}/${p.babId}/${p.slug}`;

/** Jalur aktif pertama (dipakai tombol "Belajar" & "Main" di menu bawah). */
export const jalurAktifPertama = () => {
  for (const j of daftarJenjang) {
    if (j.info.status !== 'aktif') continue;
    const jalur = j.jalur.find((x) => x.info.status === 'aktif');
    if (jalur) return { jenjang: j, jalur };
  }
  return undefined;
};

/** Pencarian sederhana (offline) di judul, ringkasan, dan nama bab/mapel. */
export function cariMateri(kata: string, batas = 12) {
  const q = kata.trim().toLowerCase();
  if (q.length < 2) return [];
  const hasil: { pelajaran: Pelajaran; mapel: Mapel; bab: Bab }[] = [];
  for (const jenjang of daftarJenjang) {
    if (jenjang.info.status !== 'aktif') continue;
    for (const jalur of jenjang.jalur) {
      if (jalur.info.status !== 'aktif') continue;
      for (const mapel of jalur.mapel)
        for (const bab of mapel.bab)
          for (const p of bab.pelajaran) {
            const teks = `${p.judul} ${p.ringkasan ?? ''} ${bab.info.nama} ${mapel.info.nama}`.toLowerCase();
            if (teks.includes(q)) hasil.push({ pelajaran: p, mapel, bab });
            if (hasil.length >= batas) return hasil;
          }
    }
  }
  return hasil;
}

/** Daftar lencana yang ditulis di _info.json (mapel/bab yang punya field "lencana"). */
export function lencanaDariKonten() {
  const daftar: { id: string; nama: string; ikon: string; keterangan: string; kunci: string }[] = [];
  for (const jenjang of daftarJenjang)
    for (const jalur of jenjang.jalur)
      for (const mapel of jalur.mapel) {
        if (mapel.info.lencana)
          daftar.push({
            id: `tamat:${mapel.kunci}`,
            ...mapel.info.lencana,
            keterangan: `Menyelesaikan semua pelajaran ${mapel.info.nama}`,
            kunci: mapel.kunci,
          });
        for (const bab of mapel.bab)
          if (bab.info.lencana)
            daftar.push({
              id: `tamat:${bab.kunci}`,
              ...bab.info.lencana,
              keterangan: `Menyelesaikan bab ${bab.info.nama}`,
              kunci: bab.kunci,
            });
      }
  return daftar;
}
