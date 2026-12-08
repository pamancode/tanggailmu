// Menyimpan hasil belajar/bermain dan memberi bintang & lencana.
import { mintaSinkron } from '@/features/akun/sinkron';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Progres } from '@/shared/db/db';
import { SEMUA_LENCANA, buatKonteks, type Lencana } from './lencana';

/**
 * Aturan bintang 1–5 (tanpa hukuman — menyelesaikan selalu dapat minimal 1 bintang),
 * dihitung dari jawaban benar pada percobaan pertama:
 *   100% → 5 · ≥ 80% → 4 · ≥ 60% → 3 · ≥ 40% → 2 · lainnya → 1
 */
export const BINTANG_MAKS = 5;
export function hitungBintang(benar: number, total: number) {
  const nilai = total > 0 ? benar / total : 1;
  if (nilai >= 1) return 5;
  if (nilai >= 0.8) return 4;
  if (nilai >= 0.6) return 3;
  if (nilai >= 0.4) return 2;
  return 1;
}

export interface HasilSimpan {
  bintang: number;
  rekorBaru: boolean;
  lencanaBaru: Lencana[];
}

export async function simpanHasil(
  profilId: number,
  kunci: string,
  jenis: Progres['jenis'],
  benar: number,
  total: number,
): Promise<HasilSimpan> {
  const bintang = hitungBintang(benar, total);
  const lama = await db.progres.get([profilId, kunci]);
  await db.progres.put({
    profilId,
    kunci,
    jenis,
    bintang: Math.max(bintang, lama?.bintang ?? 0),
    skor: Math.max(benar, lama?.skor ?? 0),
    total,
    jumlahMain: (lama?.jumlahMain ?? 0) + 1,
    terakhir: Date.now(),
  });
  const lencanaBaru = await periksaLencana(profilId);
  mintaSinkron(); // kirim ke akun (jika masuk & online)
  return { bintang, rekorBaru: !lama || bintang > lama.bintang, lencanaBaru };
}

/** Memberikan lencana yang syaratnya baru terpenuhi. */
async function periksaLencana(profilId: number): Promise<Lencana[]> {
  const [progres, sudah] = await Promise.all([
    db.progres.where('profilId').equals(profilId).toArray(),
    db.lencana.where('profilId').equals(profilId).toArray(),
  ]);
  const konteks = buatKonteks(progres);
  const dimiliki = new Set(sudah.map((l) => l.lencanaId));
  const baru = SEMUA_LENCANA.filter((l) => !dimiliki.has(l.id) && l.syarat(konteks));
  if (baru.length) {
    await db.lencana.bulkPut(baru.map((l) => ({ profilId, lencanaId: l.id, didapat: Date.now() })));
  }
  return baru;
}

// ---------- Hook untuk komponen ----------

/** Peta kunci → progres untuk satu profil (otomatis diperbarui). */
export function useProgres(profilId: number | undefined) {
  return useLiveQuery(async () => {
    if (!profilId) return new Map<string, Progres>();
    const daftar = await db.progres.where('profilId').equals(profilId).toArray();
    return new Map(daftar.map((p) => [p.kunci, p]));
  }, [profilId]);
}

export function useTotalBintang(profilId: number | undefined) {
  return useLiveQuery(
    async () => (profilId ? (await db.progres.where('profilId').equals(profilId).toArray()).reduce((n, p) => n + p.bintang, 0) : 0),
    [profilId],
    0,
  );
}

export function useLencanaDimiliki(profilId: number | undefined) {
  return useLiveQuery(
    async () => (profilId ? await db.lencana.where('profilId').equals(profilId).toArray() : []),
    [profilId],
    [],
  );
}
