// Halaman latihan di akhir pelajaran: soal tetap + soal acak dari bank soal.
import { Navigate, useParams } from 'react-router';
import { alamatPelajaran, cariJalur, cariPelajaran, pelajaranBerikutnya } from '@/features/katalog/konten';
import { susunLatihan } from '@/features/bank-soal/susunLatihan';
import { Layar } from '@/shared/components/Layar';
import { TombolLink } from '@/shared/components/Tombol';
import { SesiLatihan } from './SesiLatihan';

export function LatihanPage() {
  const { jenjang: j, jalur: jl, mapel: m, bab: b, pelajaran: slug } = useParams();
  const pelajaran = cariPelajaran(`${j}.${jl}.${m}.${b}.${slug}`);
  if (!pelajaran) return <Navigate to={`/belajar/${j}/${jl}`} replace />;

  const bank = cariJalur(j, jl)?.bank;
  const berikutnya = pelajaranBerikutnya(pelajaran);

  return (
    <Layar kembaliKe={alamatPelajaran(pelajaran)} judul={`✏️ ${pelajaran.judul}`} subjudul="Latihan" lebar="sempit">
      <SesiLatihan
        key={pelajaran.id}
        buatSoal={() => susunLatihan(pelajaran, bank)}
        kunciSimpan={pelajaran.id}
        jenisSimpan="pelajaran"
        tombolSelesai={
          berikutnya ? (
            <TombolLink to={alamatPelajaran(berikutnya)} ukuran="besar">
              Berikutnya ▶
            </TombolLink>
          ) : (
            <TombolLink to={`/belajar/${j}/${jl}/${m}`} ukuran="besar">
              Kembali ke daftar ▶
            </TombolLink>
          )
        }
      />
    </Layar>
  );
}
