// Beranda satu jalur: pilih mata pelajaran + Taman Bermain.
import { Link, useParams } from 'react-router';
import { Layar } from '@/shared/components/Layar';
import { cariJalur, cariJenjang, pelajaranDi } from '@/features/katalog/konten';
import { useProfilAktif } from '@/features/profil/ProfilContext';
import { useProgres } from '@/features/hadiah/progres';
import { Remah } from './Remah';

export function PilihMapelPage() {
  const { jenjang: idJenjang, jalur: idJalur } = useParams();
  const jenjang = cariJenjang(idJenjang)!;
  const jalur = cariJalur(idJenjang, idJalur)!;
  const profil = useProfilAktif();
  const progres = useProgres(profil.id);
  const dasar = `/belajar/${jenjang.id}/${jalur.id}`;

  return (
    <Layar
      judul={`${jalur.info.ikon ?? ''} ${jalur.info.nama}`}
      subjudul={jalur.info.keterangan}
      kembaliKe={`/belajar/${jenjang.id}`}
    >
      <Remah jejak={[{ label: 'Jenjang', ke: '/jenjang' }, { label: jenjang.info.nama, ke: `/belajar/${jenjang.id}` }, { label: jalur.info.nama }]} />
      <Link
        to={`${dasar}/silabus`}
        className="mb-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 transition hover:bg-ilmu-50"
      >
        <span className="text-3xl" aria-hidden>📋</span>
        <span className="flex min-w-0 flex-col">
          <span className="font-extrabold text-stone-800">Lihat silabus lengkap</span>
          <span className="text-sm text-stone-600">Semua mata pelajaran, bab, dan isi tiap pelajaran</span>
        </span>
        <span className="ml-auto text-2xl text-stone-400" aria-hidden>›</span>
      </Link>
      <ul className="grid gap-4 sm:grid-cols-2">
        {jalur.mapel.map((m) => {
          const daftar = pelajaranDi(m.kunci);
          const selesai = daftar.filter((p) => progres?.has(p.id)).length;
          const bintang = daftar.reduce((n, p) => n + (progres?.get(p.id)?.bintang ?? 0), 0);
          const persen = daftar.length ? Math.round((selesai / daftar.length) * 100) : 0;
          return (
            <li key={m.id}>
              <Link
                to={`${dasar}/${m.id}`}
                className="flex flex-col gap-3 rounded-3xl p-5 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-amber-400"
                style={{ backgroundColor: m.info.warna ?? '#0b63e5' }}
              >
                <span className="flex items-center gap-3">
                  <span className="grid size-16 place-items-center rounded-2xl bg-white/25 text-4xl" aria-hidden>
                    {m.info.ikon}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-2xl font-extrabold">{m.info.nama}</span>
                    {m.info.keterangan && <span className="text-white/90">{m.info.keterangan}</span>}
                  </span>
                </span>
                <span className="h-3 overflow-hidden rounded-full bg-white/30" role="progressbar" aria-valuenow={persen} aria-valuemin={0} aria-valuemax={100} aria-label={`Kemajuan ${m.info.nama}`}>
                  <span className="block h-full rounded-full bg-white" style={{ width: `${persen}%` }} />
                </span>
                <span className="flex justify-between text-sm font-semibold">
                  <span>
                    {selesai}/{daftar.length} pelajaran
                  </span>
                  <span>⭐ {bintang}</span>
                </span>
              </Link>
            </li>
          );
        })}
        {jalur.permainan.length > 0 && (
          <li className="sm:col-span-2">
            <Link
              to={`${dasar}/main`}
              className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-violet-500 to-fuchsia-500 p-5 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-amber-400"
            >
              <span className="grid size-16 place-items-center rounded-2xl bg-white/25 text-4xl" aria-hidden>
                🎮
              </span>
              <span className="flex flex-col">
                <span className="text-2xl font-extrabold">Taman Bermain</span>
                <span className="text-white/90">{jalur.permainan.length} permainan seru untuk berlatih</span>
              </span>
              <span className="ml-auto text-3xl" aria-hidden>
                ➜
              </span>
            </Link>
          </li>
        )}
      </ul>
    </Layar>
  );
}
