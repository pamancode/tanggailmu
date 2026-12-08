// Halaman satu permainan + layar hasilnya.
import { useEffect, useState } from 'react';
import { Navigate, useParams } from 'react-router';
import { cariJalur } from '@/features/katalog/konten';
import type { Permainan } from '@/features/katalog/tipe';
import { useProfilAktif } from '@/features/profil/ProfilContext';
import { simpanHasil, type HasilSimpan } from '@/features/hadiah/progres';
import { LayarHasil } from '@/features/latihan/LayarHasil';
import { SusunKata } from '@/features/membaca/SusunKata';
import { pujian } from '@/features/latihan/umpanBalik';
import { Layar } from '@/shared/components/Layar';
import { Tombol, TombolLink } from '@/shared/components/Tombol';
import { hentikanSuara, useSuara } from '@/shared/lib/suara';
import { CocokkanPasangan } from './CocokkanPasangan';
import { PecahkanBalon } from './PecahkanBalon';
import { KuisKilat } from './KuisKilat';
import { HujanJawaban } from './HujanJawaban';
import { LabKimia } from './lab/LabKimia';
import { LariPintar } from './arena/LariPintar';
import { TerbangPintar } from './arena/TerbangPintar';
import type { BankSoal } from '@/features/katalog/tipe';
import { kunciPermainan } from './DaftarPermainanPage';

export function MainPage() {
  const { jenjang: j, jalur: jl, permainan: idPermainan } = useParams();
  const jalur = cariJalur(j, jl);
  const permainan = jalur?.permainan.find((p) => p.id === idPermainan);
  const profil = useProfilAktif();
  const [putaran, setPutaran] = useState(0); // naikkan untuk mengulang permainan
  const [skor, setSkor] = useState<{ benar: number; total: number } | null>(null);
  const [hasil, setHasil] = useState<HasilSimpan | null>(null);

  useEffect(() => hentikanSuara, []);

  if (!jalur || !permainan) return <Navigate to={`/belajar/${j}/${jl}/main`} replace />;

  async function selesai(benar: number, total: number) {
    setSkor({ benar, total });
    setHasil(await simpanHasil(profil.id, kunciPermainan(jalur!.kunci, permainan!.id), 'permainan', benar, total));
  }

  function ulangi() {
    setSkor(null);
    setHasil(null);
    setPutaran((n) => n + 1);
  }

  return (
    <Layar judul={`${permainan.ikon} ${permainan.judul}`} subjudul={permainan.keterangan} kembaliKe={`/belajar/${j}/${jl}/main`}>
      {skor ? (
        <LayarHasil hasil={hasil} benar={skor.benar} total={skor.total}>
          <Tombol varian="kedua" ukuran="besar" onClick={ulangi}>
            🔁 Main lagi
          </Tombol>
          <TombolLink to={`/belajar/${j}/${jl}/main`} ukuran="besar">
            Permainan lain 🎮
          </TombolLink>
        </LayarHasil>
      ) : (
        <div key={putaran} className="rounded-3xl bg-white p-4 shadow-md sm:p-6">
          <IsiPermainan permainan={permainan} bank={jalur.bank} idRekor={kunciPermainan(jalur.kunci, permainan.id)} onSelesai={selesai} />
        </div>
      )}
    </Layar>
  );
}

function IsiPermainan({ permainan, bank, idRekor, onSelesai }: { permainan: Permainan; bank?: BankSoal; idRekor: string; onSelesai: (benar: number, total: number) => void }) {
  switch (permainan.jenis) {
    case 'cocokkan':
      return <CocokkanPasangan pasangan={permainan.pasangan} onSelesai={onSelesai} />;
    case 'balon':
      return <PecahkanBalon ronde={permainan.ronde} onSelesai={onSelesai} />;
    case 'susun-kata':
      return <RangkaianSusunKata kata={permainan.kata} onSelesai={onSelesai} />;
    case 'kilat':
      return <KuisKilat idRekor={idRekor} resep={permainan.resep} bank={bank} detik={permainan.detik} onSelesai={onSelesai} />;
    case 'hujan':
      return <HujanJawaban idRekor={idRekor} resep={permainan.resep} bank={bank} onSelesai={onSelesai} />;
    case 'lab-kimia':
      return <LabKimia onSelesai={onSelesai} />;
    case 'lari':
      return <LariPintar idRekor={idRekor} resep={permainan.resep} bank={bank} tema={permainan.tema} onSelesai={onSelesai} />;
    case 'terbang':
      return <TerbangPintar idRekor={idRekor} resep={permainan.resep} bank={bank} tema={permainan.tema} onSelesai={onSelesai} />;
    default:
      return <p>Permainan belum didukung.</p>;
  }
}

/** Beberapa soal Susun Kata berturut-turut. */
function RangkaianSusunKata({ kata, onSelesai }: { kata: { gambar: string; suku: string[]; pemisah?: string }[]; onSelesai: (benar: number, total: number) => void }) {
  const [nomor, setNomor] = useState(0);
  const [benar, setBenar] = useState(0);
  const { ucapkan } = useSuara();
  const k = kata[nomor];

  return (
    <div className="flex flex-col gap-3">
      <p className="text-center font-bold text-stone-500">
        Kata {nomor + 1} dari {kata.length}
      </p>
      <SusunKata
        key={nomor}
        gambar={k.gambar}
        suku={k.suku}
        pemisah={k.pemisah}
        onBenar={(pertama) => {
          const total = benar + (pertama ? 1 : 0);
          setBenar(total);
          setTimeout(() => {
            ucapkan(pujian());
            if (nomor + 1 >= kata.length) onSelesai(total, kata.length);
            else setNomor(nomor + 1);
          }, 1200);
        }}
      />
    </div>
  );
}
