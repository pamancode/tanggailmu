// Membuat profil baru: nama panggilan + avatar.
import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { buatUuid, db } from '@/shared/db/db';
import { mintaSinkron } from '@/features/akun/sinkron';
import { Layar } from '@/shared/components/Layar';
import { Tombol } from '@/shared/components/Tombol';
import { pilihAcak } from '@/shared/lib/angka';
import { DAFTAR_AVATAR, DAFTAR_WARNA } from './avatar';
import { useProfil } from './ProfilContext';
import { AvatarBulat } from './AvatarBulat';

export function BuatProfilPage() {
  const [nama, setNama] = useState('');
  const [avatar, setAvatar] = useState(() => pilihAcak(DAFTAR_AVATAR));
  const [warna] = useState(() => pilihAcak(DAFTAR_WARNA));
  const { pilihProfil } = useProfil();
  const navigasi = useNavigate();
  const namaBersih = nama.trim();

  async function simpan(e: FormEvent) {
    e.preventDefault();
    if (!namaBersih) return;
    const kini = Date.now();
    const id = await db.profil.add({ nama: namaBersih, avatar, warna, dibuat: kini, diubah: kini, uuid: buatUuid() });
    mintaSinkron();
    pilihProfil(id as number);
    navigasi('/jenjang');
  }

  return (
    <main className="min-h-dvh bg-ilmu-50">
      <Layar judul="Profil baru" kembaliKe="/" lebar="sempit">
        <form onSubmit={simpan} className="flex flex-col gap-6 rounded-3xl bg-white p-5 shadow-md">
          <div className="flex justify-center">
            <AvatarBulat profil={{ avatar, warna }} ukuran="besar" />
          </div>

          <label className="flex flex-col gap-2">
            <span className="text-lg font-bold text-stone-800">Nama panggilan</span>
            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              maxLength={20}
              autoFocus
              placeholder="mis. Adik, Kakak, Ibu"
              className="min-h-14 rounded-2xl border-2 border-stone-300 px-4 text-xl focus:border-ilmu-500 focus:outline-none"
            />
            <span className="text-sm text-stone-500">Cukup nama panggilan saja. Tidak perlu nama lengkap.</span>
          </label>

          <fieldset>
            <legend className="mb-2 text-lg font-bold text-stone-800">Pilih gambar</legend>
            <div className="grid grid-cols-6 gap-2">
              {DAFTAR_AVATAR.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAvatar(a)}
                  aria-label={`Pilih ${a}`}
                  aria-pressed={a === avatar}
                  className={`grid aspect-square place-items-center rounded-2xl text-3xl transition focus-visible:outline-4 focus-visible:outline-amber-400
                    ${a === avatar ? 'scale-110 bg-ilmu-100 ring-4 ring-ilmu-500' : 'bg-stone-50 hover:bg-stone-100'}`}
                >
                  {a}
                </button>
              ))}
            </div>
          </fieldset>

          <Tombol type="submit" ukuran="besar" disabled={!namaBersih}>
            Simpan & mulai ✨
          </Tombol>
        </form>
      </Layar>
    </main>
  );
}
