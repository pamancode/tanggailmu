// Tata letak area belajar satu jalur.
//   - HP     : seperti aplikasi anak (satu kolom, tombol besar).
//   - Laptop : seperti situs dokumentasi — menu samping berisi semua bab & pelajaran.
import { NavLink, Navigate, Outlet, useParams } from 'react-router';
import { alamatPelajaran, cariJalur, cariJenjang } from '@/features/katalog/konten';
import { useProfilAktif } from '@/features/profil/ProfilContext';
import { useProgres } from '@/features/hadiah/progres';
import { Bintang } from '@/shared/components/Bintang';

export function TataLetakBelajar() {
  const { jenjang: idJenjang, jalur: idJalur } = useParams();
  const jenjang = cariJenjang(idJenjang);
  const jalur = cariJalur(idJenjang, idJalur);
  const profil = useProfilAktif();
  const progres = useProgres(profil.id);

  if (!jenjang || !jalur || jalur.info.status !== 'aktif') return <Navigate to="/jenjang" replace />;

  const dasar = `/belajar/${jenjang.id}/${jalur.id}`;
  const kelasTautan = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-[0.95rem] transition ${
      isActive ? 'bg-ilmu-100 font-bold text-ilmu-800' : 'text-stone-700 hover:bg-stone-100'
    }`;

  return (
    <div className="mx-auto flex w-full max-w-7xl">
      {/* Menu samping (hanya layar lebar) */}
      <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-72 shrink-0 overflow-y-auto border-r border-stone-200 px-3 py-5 lg:block" aria-label="Daftar materi">
        <NavLink to={dasar} end className={kelasTautan}>
          <span aria-hidden>{jalur.info.ikon ?? jenjang.info.ikon}</span>
          <span>
            {jenjang.info.nama} · {jalur.info.nama}
          </span>
        </NavLink>
        {jalur.mapel.map((m) => (
          <div key={m.id} className="mt-5">
            <NavLink to={`${dasar}/${m.id}`} end className={({ isActive }) => `${kelasTautan({ isActive })} text-xs font-extrabold tracking-wider uppercase`}>
              <span aria-hidden>{m.info.ikon}</span> {m.info.nama}
            </NavLink>
            {m.bab.map((b) => (
              <div key={b.id} className="mt-2 ml-2 border-l-2 border-stone-200 pl-2">
                <p className="px-3 py-1 text-sm font-semibold text-stone-500">{b.info.nama}</p>
                <ul>
                  {b.pelajaran.map((p) => {
                    const pr = progres?.get(p.id);
                    return (
                      <li key={p.id}>
                        <NavLink to={alamatPelajaran(p)} className={kelasTautan}>
                          <span className="min-w-0 flex-1 truncate">{p.judul}</span>
                          {pr ? <Bintang jumlah={pr.bintang} ukuran="text-[0.6rem]" /> : null}
                        </NavLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        ))}
        {jalur.permainan.length > 0 && (
          <div className="mt-5">
            <NavLink to={`${dasar}/main`} className={({ isActive }) => `${kelasTautan({ isActive })} text-xs font-extrabold tracking-wider uppercase`}>
              <span aria-hidden>🎮</span> Taman Bermain
            </NavLink>
          </div>
        )}
      </aside>

      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  );
}
