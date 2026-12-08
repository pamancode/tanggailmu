// Tombol pengucapan bahasa asing (memakai suara perangkat sesuai bahasanya).
// Menampilkan status (memutar / gagal + alasan) agar tidak diam saja jika suara tidak keluar.
import { useEffect, useState } from 'react';
import { suaraDidukung, suaraUntuk, ucapkanAsing, useDaftarSuara, type KabarSuara } from '@/shared/lib/suara';

export function TombolLafal({ teks, lang, label = 'Dengar pengucapan' }: { teks: string; lang: string; label?: string }) {
  useDaftarSuara(lang);
  const [aktif, setAktif] = useState(false);
  const [status, setStatus] = useState<KabarSuara | null>(null);

  useEffect(() => {
    if (!aktif) return;
    const dengar = (e: Event) => {
      const k = (e as CustomEvent<KabarSuara>).detail;
      setStatus(k);
      if (k.status !== 'mulai') setAktif(false);
    };
    window.addEventListener('tanggailmu-suara', dengar);
    return () => window.removeEventListener('tanggailmu-suara', dengar);
  }, [aktif]);

  if (typeof window === 'undefined' || !suaraDidukung()) return null;
  // Perangkat tanpa suara untuk bahasa ini: beri tahu, jangan diam saja.
  if (!suaraUntuk(lang))
    return <p className="text-sm text-stone-500">🔇 Suara bahasa ini belum terpasang di perangkat. Lihat Halaman Orang Tua → Suara untuk Belajar Bahasa.</p>;

  const putar = () => {
    setStatus(null);
    setAktif(true);
    ucapkanAsing(teks, lang);
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        type="button"
        onClick={putar}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-sky-100 px-5 font-bold text-sky-800 ring-2 ring-sky-200 transition hover:bg-sky-200 active:translate-y-0.5 focus-visible:outline-4 focus-visible:outline-amber-400"
      >
        <span aria-hidden>{status?.status === 'mulai' ? '🔉' : '🔊'}</span> {status?.status === 'mulai' ? 'Sedang memutar…' : label}
      </button>
      <p aria-live="polite" className="min-h-5 text-sm">
        {status?.status === 'mulai' && <span className="text-sky-700">Suara: {status.info ?? 'bawaan'} — tidak terdengar? cek volume perangkat 🔈</span>}
        {status?.status === 'gagal' && <span className="text-rose-600">⚠️ Suara gagal diputar ({status.info}). Coba lagi, atau lihat Halaman Orang Tua → 🔧 Periksa suara.</span>}
      </p>
    </div>
  );
}
