// Tantangan Acak: 10 soal acak dari seluruh bank soal satu mapel. Selalu berbeda setiap main.
import { Navigate, useParams } from 'react-router';
import { cariJalur, cariMapel, pelajaranDi } from '@/features/katalog/konten';
import { susunTantangan } from '@/features/bank-soal/susunLatihan';
import { Layar } from '@/shared/components/Layar';
import { TombolLink } from '@/shared/components/Tombol';
import { SesiLatihan } from './SesiLatihan';

export const kunciTantangan = (mapelKunci: string) => `tantangan:${mapelKunci}`;

export function TantanganPage() {
  const { jenjang: j, jalur: jl, mapel: m } = useParams();
  const mapel = cariMapel(j, jl, m);
  if (!mapel) return <Navigate to={`/belajar/${j}/${jl}`} replace />;
  const bank = cariJalur(j, jl)?.bank;
  const daftar = pelajaranDi(mapel.kunci);

  return (
    <Layar kembaliKe={`/belajar/${j}/${jl}/${m}`} judul={`🎲 Tantangan ${mapel.info.nama}`} subjudul="10 soal acak — selalu berbeda!" lebar="sempit">
      <SesiLatihan
        key={mapel.kunci}
        buatSoal={() => susunTantangan(daftar, bank, 10)}
        kunciSimpan={kunciTantangan(mapel.kunci)}
        jenisSimpan="permainan"
        tombolSelesai={
          <TombolLink to={`/belajar/${j}/${jl}/${m}`} ukuran="besar">
            Kembali ▶
          </TombolLink>
        }
      />
    </Layar>
  );
}
