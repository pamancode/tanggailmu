// Taman Bermain: daftar permainan untuk satu jalur (diambil dari _permainan.json).
import { Link, useParams } from 'react-router';
import { cariJalur, cariJenjang } from '@/features/katalog/konten';
import { useProfilAktif } from '@/features/profil/ProfilContext';
import { useProgres } from '@/features/hadiah/progres';
import { Layar } from '@/shared/components/Layar';
import { Bintang } from '@/shared/components/Bintang';
import { Remah } from '@/features/belajar/Remah';

export const kunciPermainan = (jalurKunci: string, id: string) => `main:${jalurKunci}.${id}`;

const WARNA = ['from-pink-400 to-rose-500', 'from-sky-400 to-blue-500', 'from-amber-400 to-orange-500', 'from-emerald-400 to-teal-500', 'from-violet-400 to-purple-500'];

export function DaftarPermainanPage() {
  const { jenjang: j, jalur: jl } = useParams();
  const jenjang = cariJenjang(j)!;
  const jalur = cariJalur(j, jl)!;
  const profil = useProfilAktif();
  const progres = useProgres(profil.id);

  return (
    <Layar judul="🎮 Taman Bermain" subjudul="Belajar sambil bermain. Kumpulkan bintangnya!" kembaliKe={`/belajar/${j}/${jl}`}>
      <Remah jejak={[{ label: jenjang.info.nama, ke: `/belajar/${j}` }, { label: jalur.info.nama, ke: `/belajar/${j}/${jl}` }, { label: 'Taman Bermain' }]} />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {jalur.permainan.map((p, i) => {
          const pr = progres?.get(kunciPermainan(jalur.kunci, p.id));
          return (
            <li key={p.id}>
              <Link
                to={p.id}
                className={`flex h-full min-h-48 flex-col items-center justify-center gap-2 rounded-3xl bg-gradient-to-br p-4 text-center text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-amber-400 ${WARNA[i % WARNA.length]}`}
              >
                <span className="text-6xl drop-shadow" aria-hidden>
                  {p.ikon}
                </span>
                <span className="text-xl font-extrabold">{p.judul}</span>
                {p.keterangan && <span className="text-sm text-white/90">{p.keterangan}</span>}
                {pr && <Bintang jumlah={pr.bintang} ukuran="text-base" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </Layar>
  );
}
