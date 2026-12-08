// Database lokal di browser (IndexedDB) memakai Dexie.
// Semua data disimpan di perangkat ini. Data hanya dikirim ke server jika pengguna
// MEMILIH masuk ke akun (lihat features/akun/sinkron.ts).

import Dexie, { type EntityTable, type Table } from 'dexie';

export interface Profil {
  id: number;
  nama: string;
  avatar: string; // emoji
  warna: string;
  dibuat: number;
  /** ID unik lintas perangkat (dipakai saat sinkron ke akun). */
  uuid: string;
  /** Waktu terakhir nama/avatar diubah. */
  diubah: number;
}

/** Profil yang dihapus saat sudah masuk akun; ikut dihapus di server pada sinkron berikutnya. */
export interface HapusTertunda {
  uuid: string;
}

/** ID unik acak. crypto.randomUUID hanya ada di https/localhost, jadi sediakan cadangan. */
export function buatUuid(): string {
  if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export interface Progres {
  profilId: number;
  /** ID pelajaran ("sd.awal.membaca.huruf.huruf-vokal") atau permainan ("main:sd.awal.balon-huruf"). */
  kunci: string;
  jenis: 'pelajaran' | 'permainan';
  bintang: number; // bintang terbaik (1–3)
  skor: number; // jawaban benar pada percobaan pertama (terbaik)
  total: number;
  jumlahMain: number;
  terakhir: number; // waktu terakhir (ms)
}

export interface LencanaDidapat {
  profilId: number;
  lencanaId: string;
  didapat: number;
}

class TanggaIlmuDB extends Dexie {
  profil!: EntityTable<Profil, 'id'>;
  progres!: Table<Progres, [number, string]>;
  lencana!: Table<LencanaDidapat, [number, string]>;
  hapusTertunda!: Table<HapusTertunda, string>;

  constructor() {
    super('tangga-ilmu');
    // Versi skema. Jika nanti ada perubahan, tambahkan this.version(2)... (jangan ubah versi 1).
    this.version(1).stores({
      profil: '++id',
      progres: '[profilId+kunci], profilId',
      lencana: '[profilId+lencanaId], profilId',
    });
    // Versi 2: profil mendapat uuid (untuk sinkron akun) + tabel hapusTertunda.
    this.version(2)
      .stores({ profil: '++id, &uuid', hapusTertunda: 'uuid' })
      .upgrade((tx) =>
        tx
          .table('profil')
          .toCollection()
          .modify((p: Profil) => {
            p.uuid ??= buatUuid();
            p.diubah ??= p.dibuat;
          }),
      );
    // Versi 3: bintang dari skala 1–3 menjadi 1–5 (3 → 5, 2 → 3).
    this.version(3).upgrade((tx) =>
      tx
        .table('progres')
        .toCollection()
        .modify((p: Progres) => {
          p.bintang = p.bintang >= 3 ? 5 : p.bintang === 2 ? 3 : p.bintang;
        }),
    );
  }
}

export const db = new TanggaIlmuDB();
