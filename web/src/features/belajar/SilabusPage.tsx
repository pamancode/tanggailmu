// Silabus satu jalur: semua mata pelajaran → bab → pelajaran, lengkap dengan
// ringkasan dan tujuan belajar. Supaya jelas "pelajaran apa, bab apa, belajar apa".
import { nomoriBab } from './nomorBab';
import { Link, useParams } from 'react-router';
import { Layar } from '@/shared/components/Layar';
import { alamatPelajaran, cariJalur, cariJenjang } from '@/features/katalog/konten';
import { useProfilAktif } from '@/features/profil/ProfilContext';
import { useProgres } from '@/features/hadiah/progres';
import { Remah } from './Remah';

export function SilabusPage() {
  const { jenjang: idJenjang, jalur: idJalur } = useParams();
  const jenjang = cariJenjang(idJenjang)!;
  const jalur = cariJalur(idJenjang, idJalur)!;
  const profil = useProfilAktif();
  const progres = useProgres(profil.id);
  const dasar = `/belajar/${jenjang.id}/${jalur.id}`;
  const totalPelajaran = jalur.mapel.reduce((n, m) => n + m.bab.reduce((x, b) => x + b.pelajaran.length, 0), 0);

  return (
    <Layar judul={`📋 Silabus ${jalur.info.nama}`} subjudul={`${jalur.mapel.length} mata pelajaran · ${totalPelajaran} pelajaran`} kembaliKe={dasar}>
      <Remah jejak={[{ label: jenjang.info.nama, ke: `/belajar/${jenjang.id}` }, { label: jalur.info.nama, ke: dasar }, { label: 'Silabus' }]} />

      {/* Daftar isi cepat */}
      <nav aria-label="Daftar mata pelajaran" className="mb-6 flex flex-wrap gap-2">
        {jalur.mapel.map((m) => (
          <a key={m.id} href={`#mapel-${m.id}`} className="rounded-full bg-white px-4 py-2 font-bold text-stone-700 shadow-sm ring-1 ring-stone-200 hover:bg-ilmu-50">
            {m.info.ikon} {m.info.nama}
          </a>
        ))}
      </nav>

      <div className="flex flex-col gap-8">
        {jalur.mapel.map((m, im) => (
          <section key={m.id} id={`mapel-${m.id}`} className="scroll-mt-4 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-200">
            <header className="flex items-center gap-3 p-4 text-white sm:p-5" style={{ backgroundColor: m.info.warna ?? '#0b63e5' }}>
              <span className="text-4xl" aria-hidden>{m.info.ikon}</span>
              <div className="min-w-0">
                <h2 className="text-xl font-extrabold sm:text-2xl">
                  {im + 1}. {m.info.nama}
                </h2>
                {m.info.keterangan && <p className="text-white/90">{m.info.keterangan}</p>}
              </div>
            </header>
            <ol className="flex flex-col divide-y divide-stone-100">
              {nomoriBab(m.bab).map(({ bab: b, nomor, judulSemester }) => (
                <li key={b.id} className="p-4 sm:p-5">
                  {judulSemester && <p className="mb-3 rounded-xl bg-ilmu-50 px-3 py-1 text-sm font-black tracking-wide text-ilmu-700 uppercase">📘 {judulSemester}</p>}
                  <h3 className="text-lg font-extrabold text-stone-800">
                    {nomor ? `Bab ${nomor} · ` : ''}{b.info.ikon} {b.info.nama}
                  </h3>
                  <ol className="mt-3 flex flex-col gap-3">
                    {b.pelajaran.map((p, ip) => {
                      const bintang = progres?.get(p.id)?.bintang;
                      return (
                        <li key={p.id}>
                          <Link to={alamatPelajaran(p)} className="block rounded-2xl bg-stone-50 p-3 ring-1 ring-stone-200 transition hover:bg-ilmu-50 hover:ring-ilmu-300">
                            <span className="flex items-start gap-2">
                              <span className="font-bold text-ilmu-700">
                                {nomor ? `${nomor}.${ip + 1}` : '📝'}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block font-bold text-stone-800">
                                  {p.ikon} {p.judul}
                                </span>
                                {p.ringkasan && <span className="block text-sm text-stone-600">{p.ringkasan}</span>}
                                {p.tujuan?.length ? (
                                  <span className="mt-1 block text-sm text-stone-700">
                                    🎯 {p.tujuan.join(' · ')}
                                  </span>
                                ) : null}
                              </span>
                              <span className="shrink-0 text-sm font-bold" aria-label={bintang ? `${bintang} bintang` : 'Belum dikerjakan'}>
                                {bintang ? `⭐ ${bintang}` : '○'}
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </Layar>
  );
}
