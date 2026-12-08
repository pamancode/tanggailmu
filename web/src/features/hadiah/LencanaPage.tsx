// Koleksi lencana milik profil aktif.
import { Layar } from '@/shared/components/Layar';
import { useProfilAktif } from '@/features/profil/ProfilContext';
import { SEMUA_LENCANA } from './lencana';
import { useLencanaDimiliki, useTotalBintang } from './progres';

export function LencanaPage() {
  const profil = useProfilAktif();
  const dimiliki = useLencanaDimiliki(profil.id);
  const totalBintang = useTotalBintang(profil.id);
  const punya = new Map(dimiliki.map((l) => [l.lencanaId, l]));

  return (
    <Layar judul="Lencanaku" subjudul={`${punya.size} dari ${SEMUA_LENCANA.length} lencana · ⭐ ${totalBintang} bintang`}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {SEMUA_LENCANA.map((l) => {
          const ada = punya.has(l.id);
          return (
            <li
              key={l.id}
              className={`flex flex-col items-center gap-1 rounded-3xl p-4 text-center ring-1 ${ada ? 'bg-white shadow-md ring-amber-200' : 'bg-stone-100 ring-stone-200'}`}
            >
              <span className={`text-5xl ${ada ? '' : 'opacity-30 grayscale'}`} aria-hidden>
                {ada ? l.ikon : '🔒'}
              </span>
              <span className={`font-bold ${ada ? 'text-stone-800' : 'text-stone-500'}`}>{l.nama}</span>
              <span className="text-sm text-stone-500">{l.keterangan}</span>
            </li>
          );
        })}
      </ul>
    </Layar>
  );
}
