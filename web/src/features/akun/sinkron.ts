// Sinkron progres antara perangkat ini dan akun di server.
//
// Prinsip "offline dulu":
//   - Semua progres selalu disimpan di perangkat lebih dulu (Dexie).
//   - Jika sudah masuk akun dan ada internet, seluruh data dikirim ke server.
//   - Server menggabungkan (yang terbaik menang) lalu mengembalikan keadaan lengkap akun.
//   - Hasil itu digabungkan lagi ke perangkat, jadi tidak ada progres yang hilang.
import { db, type LencanaDidapat, type Profil, type Progres } from '@/shared/db/db';
import { api, KUNCI_TOKEN } from '@/shared/lib/api';

interface ProfilServer { id: string; nama: string; avatar: string; warna: string; dibuat: number; diubah: number }
interface ProgresServer extends Omit<Progres, 'profilId'> { profilId: string }
interface LencanaServer extends Omit<LencanaDidapat, 'profilId'> { profilId: string }
interface DataSinkron { profil: ProfilServer[]; hapus: string[]; progres: ProgresServer[]; lencana: LencanaServer[] }

export const adaSesi = () => !!localStorage.getItem(KUNCI_TOKEN);

/** Minta sinkron (dipanggil setelah menyimpan progres). Dijalankan oleh AkunProvider dengan jeda singkat. */
export const mintaSinkron = () => {
  if (adaSesi()) window.dispatchEvent(new Event('tangga:sinkron'));
};

export async function sinkronkan(): Promise<void> {
  const [profil, progres, lencana, hapus] = await Promise.all([db.profil.toArray(), db.progres.toArray(), db.lencana.toArray(), db.hapusTertunda.toArray()]);
  const uuidDari = new Map(profil.map((p) => [p.id, p.uuid]));
  const kirim: DataSinkron = {
    profil: profil.map((p) => ({ id: p.uuid, nama: p.nama, avatar: p.avatar, warna: p.warna, dibuat: p.dibuat, diubah: p.diubah })),
    hapus: hapus.map((h) => h.uuid),
    progres: progres.filter((p) => uuidDari.has(p.profilId)).map((p) => ({ ...p, profilId: uuidDari.get(p.profilId)! })),
    lencana: lencana.filter((l) => uuidDari.has(l.profilId)).map((l) => ({ ...l, profilId: uuidDari.get(l.profilId)! })),
  };
  const hasil = await api<DataSinkron>('/sinkron', { data: kirim });
  await gabungkan(hasil, kirim.hapus);
}

async function gabungkan(d: DataSinkron, sudahDihapus: string[]) {
  await db.transaction('rw', [db.profil, db.progres, db.lencana, db.hapusTertunda], async () => {
    await db.hapusTertunda.bulkDelete(sudahDihapus);
    const idDari = new Map<string, number>();
    for (const p of d.profil) {
      const lokal = await db.profil.where('uuid').equals(p.id).first();
      if (!lokal) {
        const id = await db.profil.add({ uuid: p.id, nama: p.nama, avatar: p.avatar, warna: p.warna, dibuat: p.dibuat, diubah: p.diubah } as Profil);
        idDari.set(p.id, id as number);
      } else {
        if (p.diubah > lokal.diubah) await db.profil.update(lokal.id, { nama: p.nama, avatar: p.avatar, warna: p.warna, diubah: p.diubah });
        idDari.set(p.id, lokal.id);
      }
    }
    for (const p of d.progres) {
      const profilId = idDari.get(p.profilId);
      if (!profilId) continue;
      const lama = await db.progres.get([profilId, p.kunci]);
      await db.progres.put({
        profilId,
        kunci: p.kunci,
        jenis: p.jenis,
        bintang: Math.max(p.bintang, lama?.bintang ?? 0),
        skor: Math.max(p.skor, lama?.skor ?? 0),
        total: !lama || p.terakhir >= lama.terakhir ? p.total : lama.total,
        jumlahMain: Math.max(p.jumlahMain, lama?.jumlahMain ?? 0),
        terakhir: Math.max(p.terakhir, lama?.terakhir ?? 0),
      });
    }
    for (const l of d.lencana) {
      const profilId = idDari.get(l.profilId);
      if (!profilId) continue;
      const lama = await db.lencana.get([profilId, l.lencanaId]);
      if (!lama || l.didapat < lama.didapat) await db.lencana.put({ profilId, lencanaId: l.lencanaId, didapat: l.didapat });
    }
  });
}

/** Menghapus semua data belajar dari perangkat ini (dipakai saat keluar di HP bersama). */
export async function hapusDataPerangkat() {
  await db.transaction('rw', [db.profil, db.progres, db.lencana, db.hapusTertunda], async () => {
    await Promise.all([db.profil.clear(), db.progres.clear(), db.lencana.clear(), db.hapusTertunda.clear()]);
  });
}
