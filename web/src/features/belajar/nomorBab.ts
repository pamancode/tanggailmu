// Penomoran bab & judul semester untuk daftar bab (Tangga dan Silabus).
import type { Bab } from '@/features/katalog/tipe';

export interface BabBernomor { bab: Bab; nomor: number | null; judulSemester: string | null }

/** Bab ulangan tidak diberi nomor; judul semester muncul setiap kali semesternya berganti. */
export function nomoriBab(daftar: Bab[]): BabBernomor[] {
  let nomor = 0;
  let semesterLalu: number | undefined;
  return daftar.map((bab) => {
    const s = bab.info.semester;
    const judulSemester = s && s !== semesterLalu ? `Semester ${s}` : null;
    semesterLalu = s;
    return { bab, nomor: bab.info.ulangan ? null : ++nomor, judulSemester };
  });
}
