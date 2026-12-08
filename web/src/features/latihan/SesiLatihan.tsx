// Satu sesi latihan (dipakai oleh latihan pelajaran & Tantangan Acak).
// Soal dibuat ulang (diacak) setiap kali sesi dimulai atau diulang.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Soal } from '@/features/katalog/tipe';
import type { Progres } from '@/shared/db/db';
import { useProfilAktif } from '@/features/profil/ProfilContext';
import { simpanHasil, type HasilSimpan } from '@/features/hadiah/progres';
import { Tombol } from '@/shared/components/Tombol';
import { hentikanSuara, useSuara } from '@/shared/lib/suara';
import { TampilSoal } from './TampilSoal';
import { LayarHasil } from './LayarHasil';
import { pujian, semangat } from './umpanBalik';

interface Props {
  /** Pembuat daftar soal; dipanggil lagi setiap kali "Ulangi" agar soalnya berbeda. */
  buatSoal: () => Soal[];
  kunciSimpan: string;
  jenisSimpan: Progres['jenis'];
  /** Tombol tambahan di layar hasil (mis. "Pelajaran berikutnya"). */
  tombolSelesai: ReactNode;
}

export function SesiLatihan({ buatSoal, kunciSimpan, jenisSimpan, tombolSelesai }: Props) {
  const profil = useProfilAktif();
  const { ucapkan } = useSuara();

  const [daftar, setDaftar] = useState<Soal[]>(buatSoal);
  const [nomor, setNomor] = useState(0);
  const [benarPertama, setBenarPertama] = useState(0);
  const [pesan, setPesan] = useState<{ jenis: 'benar' | 'salah'; teks: string; penjelasan?: string } | null>(null);
  const [selesai, setSelesai] = useState(false);
  const [hasil, setHasil] = useState<HasilSimpan | null>(null);
  const tersimpan = useRef(false);

  useEffect(() => hentikanSuara, []);

  // Simpan hasil sekali saja ketika latihan selesai.
  useEffect(() => {
    if (!selesai || tersimpan.current) return;
    tersimpan.current = true;
    simpanHasil(profil.id, kunciSimpan, jenisSimpan, benarPertama, daftar.length).then(setHasil);
  }, [selesai, profil.id, kunciSimpan, jenisSimpan, benarPertama, daftar.length]);

  const total = daftar.length;
  const soal = daftar[nomor];

  function ulangi() {
    tersimpan.current = false;
    setDaftar(buatSoal());
    setNomor(0);
    setBenarPertama(0);
    setPesan(null);
    setSelesai(false);
    setHasil(null);
  }

  function lanjut() {
    setPesan(null);
    if (nomor + 1 >= total) setSelesai(true);
    else setNomor(nomor + 1);
  }

  if (selesai)
    return (
      <LayarHasil hasil={hasil} benar={benarPertama} total={total}>
        <Tombol varian="kedua" ukuran="besar" onClick={ulangi}>
          🔁 Ulangi (soal baru)
        </Tombol>
        {tombolSelesai}
      </LayarHasil>
    );

  return (
    <>
      {/* Kemajuan soal */}
      <div className="mb-3 flex items-center gap-3">
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-stone-200" role="progressbar" aria-valuenow={nomor + 1} aria-valuemin={1} aria-valuemax={total} aria-label="Kemajuan latihan">
          <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(nomor / total) * 100}%` }} />
        </div>
        <span className="font-bold text-stone-600">
          {nomor + 1}/{total}
        </span>
      </div>

      <div key={`${nomor}-${soal?.id ?? ''}`} className="animate-masuk rounded-3xl bg-white p-4 shadow-md sm:p-5">
        {soal && (
          <TampilSoal
            soal={soal}
            onBenar={(pertama) => {
              if (pertama) setBenarPertama((n) => n + 1);
              const teks = pujian();
              setPesan({ jenis: 'benar', teks, penjelasan: soal.jenis === 'pilihan-ganda' ? soal.penjelasan : undefined });
              ucapkan(teks);
            }}
            onSalah={() => {
              const teks = semangat();
              setPesan({ jenis: 'salah', teks });
              ucapkan(teks);
            }}
          />
        )}
      </div>

      {/* Bilah umpan balik: menempel di bawah layar HP, biasa di laptop */}
      <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:static lg:mt-5 lg:px-0 lg:pb-0" aria-live="assertive">
        {pesan?.jenis === 'benar' ? (
          <div className="animate-masuk mx-auto flex max-w-xl flex-wrap items-center gap-2 rounded-3xl bg-emerald-100 p-3 shadow-lg ring-2 ring-emerald-300 lg:shadow-none">
            {pesan.penjelasan && <p className="w-full rounded-2xl bg-white/70 p-2 text-sm leading-snug text-emerald-900 sm:text-base">💡 {pesan.penjelasan}</p>}
            <span className="text-3xl" aria-hidden>🎉</span>
            <span className="min-w-0 flex-1 text-lg font-extrabold text-emerald-800 sm:text-xl">{pesan.teks}</span>
            <Tombol varian="sukses" ukuran="besar" onClick={lanjut} autoFocus className="shrink-0">
              {nomor + 1 >= total ? 'Hasil' : 'Lanjut ▶'}
            </Tombol>
          </div>
        ) : pesan?.jenis === 'salah' ? (
          <div className="animate-masuk mx-auto flex max-w-xl items-center gap-2 rounded-3xl bg-amber-100 p-3 shadow-lg ring-2 ring-amber-300 lg:shadow-none">
            <span className="text-3xl" aria-hidden>💪</span>
            <span className="text-lg font-extrabold text-amber-900 sm:text-xl">{pesan.teks}</span>
          </div>
        ) : null}
      </div>
    </>
  );
}
