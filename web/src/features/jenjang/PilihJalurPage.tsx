// Pilih jalur dalam satu jenjang: tingkat (SD Awal/Lanjut), jurusan (SMK), atau bidang (Kuliah).
import { Link, Navigate, useParams } from 'react-router';
import { Layar } from '@/shared/components/Layar';
import { cariJenjang } from '@/features/katalog/konten';

export function PilihJalurPage() {
  const { jenjang: idJenjang } = useParams();
  const jenjang = cariJenjang(idJenjang);
  if (!jenjang || jenjang.info.status !== 'aktif') return <Navigate to="/jenjang" replace />;

  return (
    <Layar judul={`${jenjang.info.ikon} ${jenjang.info.nama}`} subjudul={jenjang.info.labelJalur ?? 'Pilih jalur'} kembaliKe="/jenjang">
      <ul className="flex flex-col gap-4">
        {jenjang.jalur.map((j) => {
          const aktif = j.info.status === 'aktif';
          const isi = (
            <>
              <span className="text-5xl" aria-hidden>
                {j.info.ikon ?? jenjang.info.ikon}
              </span>
              <span className="flex min-w-0 flex-col text-left">
                <span className="text-xl font-extrabold">{j.info.nama}</span>
                {j.info.keterangan && <span className="text-stone-600">{j.info.keterangan}</span>}
              </span>
              <span className="ml-auto shrink-0 text-2xl" aria-hidden>
                {aktif ? '➜' : '🔒'}
              </span>
            </>
          );
          return (
            <li key={j.id}>
              {aktif ? (
                <Link
                  to={`/belajar/${jenjang.id}/${j.id}`}
                  className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-md ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-4 focus-visible:outline-amber-400"
                >
                  {isi}
                </Link>
              ) : (
                <div className="flex items-center gap-4 rounded-3xl bg-stone-100 p-5 text-stone-500" aria-disabled="true">
                  {isi}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </Layar>
  );
}
