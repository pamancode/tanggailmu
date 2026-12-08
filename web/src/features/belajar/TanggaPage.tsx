// "Tangga" pelajaran satu mapel: bab demi bab, pelajaran demi pelajaran.
import { nomoriBab } from './nomorBab';
import { Link, Navigate, useParams } from 'react-router';
import { Layar } from '@/shared/components/Layar';
import { Bintang } from '@/shared/components/Bintang';
import { alamatPelajaran, cariJalur, cariJenjang, cariMapel, pelajaranDi } from '@/features/katalog/konten';
import { useProfilAktif } from '@/features/profil/ProfilContext';
import { useProgres } from '@/features/hadiah/progres';
import { kunciTantangan } from '@/features/latihan/TantanganPage';
import { Remah } from './Remah';

export function TanggaPage() {
  const { jenjang: idJenjang, jalur: idJalur, mapel: idMapel } = useParams();
  const jenjang = cariJenjang(idJenjang)!;
  const jalur = cariJalur(idJenjang, idJalur)!;
  const mapel = cariMapel(idJenjang, idJalur, idMapel);
  const profil = useProfilAktif();
  const progres = useProgres(profil.id);

  if (!mapel) return <Navigate to={`/belajar/${idJenjang}/${idJalur}`} replace />;

  // Pelajaran yang disarankan berikutnya = yang pertama belum selesai.
  const saranId = pelajaranDi(mapel.kunci).find((p) => !progres?.has(p.id))?.id;
  const warna = mapel.info.warna ?? '#0b63e5';

  return (
    <Layar judul={`${mapel.info.ikon} ${mapel.info.nama}`} subjudul={mapel.info.keterangan} kembaliKe={`/belajar/${jenjang.id}/${jalur.id}`}>
      <Remah
        jejak={[
          { label: jenjang.info.nama, ke: `/belajar/${jenjang.id}` },
          { label: jalur.info.nama, ke: `/belajar/${jenjang.id}/${jalur.id}` },
          { label: mapel.info.nama },
        ]}
      />
      {/* Tantangan Acak: 10 soal acak dari seluruh bank soal mapel ini */}
      {pelajaranDi(mapel.kunci).some((p) => p.bank?.length) && (
        <Link
          to="tantangan"
          className="mb-6 flex items-center gap-3 rounded-3xl bg-gradient-to-r from-violet-500 to-fuchsia-500 p-4 text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-4 focus-visible:outline-amber-400"
        >
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white/25 text-3xl" aria-hidden>
            🎲
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-lg font-extrabold sm:text-xl">Tantangan Acak</span>
            <span className="text-sm text-white/90">10 soal acak, selalu berbeda setiap main!</span>
          </span>
          {progres?.get(kunciTantangan(mapel.kunci)) ? (
            <Bintang jumlah={progres.get(kunciTantangan(mapel.kunci))!.bintang} ukuran="text-base" />
          ) : (
            <span className="text-2xl" aria-hidden>➜</span>
          )}
        </Link>
      )}

      <div className="flex flex-col gap-8">
        {nomoriBab(mapel.bab).map(({ bab, nomor, judulSemester }) => (
          <section key={bab.id} aria-labelledby={`bab-${bab.id}`}>
            {judulSemester && (
              <p className="mb-4 rounded-2xl px-4 py-2 text-center text-lg font-black tracking-wide text-white uppercase shadow" style={{ backgroundColor: warna }}>
                📘 {judulSemester}
              </p>
            )}
            <h2 id={`bab-${bab.id}`} className="mb-3 flex items-center gap-2 text-xl font-extrabold text-stone-800">
              <span className="grid size-9 shrink-0 place-items-center rounded-full text-base text-white" style={{ backgroundColor: warna }}>
                {nomor ?? '📝'}
              </span>
              {nomor ? `${bab.info.ikon ?? ''} ` : ''}{bab.info.nama}
            </h2>
            <ol className="relative flex flex-col gap-3 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[1.05rem] before:w-1 before:rounded-full before:bg-stone-200">
              {bab.pelajaran.map((p) => {
                const pr = progres?.get(p.id);
                const saran = p.id === saranId;
                return (
                  <li key={p.id} className="relative">
                    <span
                      className={`absolute top-1/2 -left-[0.95rem] size-5 -translate-y-1/2 rounded-full ring-4 ring-white ${pr ? 'bg-emerald-500' : saran ? 'animate-pulse' : 'bg-stone-300'}`}
                      style={saran && !pr ? { backgroundColor: warna } : undefined}
                      aria-hidden
                    />
                    <Link
                      to={alamatPelajaran(p)}
                      className={`ml-3 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-2 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-4 focus-visible:outline-amber-400 active:scale-[0.98] sm:p-4 ${saran ? '' : 'ring-stone-100'}`}
                      style={saran ? { ['--tw-ring-color' as string]: warna } : undefined}
                    >
                      <span
                        className="grid size-12 shrink-0 place-items-center rounded-xl text-2xl sm:size-14 sm:text-3xl"
                        style={{ backgroundColor: `color-mix(in oklab, ${warna} 12%, white)` }}
                        aria-hidden
                      >
                        {p.ikon ?? mapel.info.ikon}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="text-base leading-snug font-bold text-stone-800 sm:text-lg">{p.judul}</span>
                        {p.ringkasan && <span className="line-clamp-2 text-sm text-stone-500">{p.ringkasan}</span>}
                        {(pr || p.menit) && (
                          <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-400">
                            {pr && <Bintang jumlah={pr.bintang} ukuran="text-sm" />}
                            {p.menit && <span>⏱️ {p.menit} menit</span>}
                          </span>
                        )}
                      </span>
                      {saran && !pr ? (
                        <span className="shrink-0 rounded-full px-3 py-1.5 text-sm font-bold text-white shadow-sm" style={{ backgroundColor: warna }}>
                          Mulai
                        </span>
                      ) : (
                        <span className="shrink-0 text-2xl text-stone-300" aria-hidden>
                          ›
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </Layar>
  );
}
