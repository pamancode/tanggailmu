// Tujuan kembali setelah masuk dengan Google: /akun/selesai#token=…
// Token dibaca dari bagian "#" (tidak terkirim ke server mana pun / tidak tercatat di log).
import { useEffect, useRef, useState } from 'react';
import { Navigate } from 'react-router';
import { Memuat } from '@/shared/components/Layar';
import { TombolLink } from '@/shared/components/Tombol';
import { useAkun } from './AkunContext';

export function SelesaiGooglePage() {
  const { simpanSesi } = useAkun();
  const [hasil, setHasil] = useState<'proses' | 'berhasil' | 'gagal'>('proses');
  const sudah = useRef(false);

  useEffect(() => {
    if (sudah.current) return;
    sudah.current = true;
    const token = new URLSearchParams(window.location.hash.slice(1)).get('token');
    history.replaceState(null, '', '/akun/selesai'); // hapus token dari alamat
    if (!token) return setHasil('gagal');
    simpanSesi(token)
      .then(() => setHasil('berhasil'))
      .catch(() => setHasil('gagal'));
  }, [simpanSesi]);

  if (hasil === 'proses') return <Memuat />;
  if (hasil === 'gagal') return <Navigate to="/akun?galat=google-gagal" replace />;
  return (
    <main className="grid min-h-dvh place-items-center bg-gradient-to-b from-white to-ilmu-100 p-4">
      <div className="animate-muncul flex max-w-md flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center shadow-md">
        <span className="text-7xl" aria-hidden>🎉</span>
        <h1 className="text-2xl font-extrabold text-ilmu-900">Berhasil masuk!</h1>
        <p className="text-lg text-stone-600">Progresmu sekarang tersimpan di akun dan ikut pindah ke HP mana pun.</p>
        <TombolLink to="/" ukuran="besar">Mulai belajar ▶</TombolLink>
      </div>
    </main>
  );
}
