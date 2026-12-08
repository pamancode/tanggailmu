// Halaman akun: daftar / masuk (email atau Google) dan pengelolaan akun.
// Akun itu pilihan. Tanpa akun, semua fitur belajar tetap bisa dipakai.
import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { Layar } from '@/shared/components/Layar';
import { Tombol, TombolLink } from '@/shared/components/Tombol';
import { Capacitor } from '@capacitor/core';
import { akunTersedia, alamatServer, api, GalatApi } from '@/shared/lib/api';
import { bukaGoogleDiChrome } from './kembaliKeApk';
import { useAkun, waktuLalu, type InfoAkun } from './AkunContext';
import { LogoGoogle } from './LogoGoogle';

const GALAT_GOOGLE: Record<string, string> = {
  'google-batal': 'Masuk dengan Google dibatalkan. Tidak apa-apa, kamu bisa coba lagi kapan saja.',
  'google-gagal': 'Masuk dengan Google belum berhasil. Coba lagi sebentar lagi ya.',
  'google-email': 'Email akun Google itu belum terverifikasi. Coba pakai akun Google lain atau daftar dengan email.',
  'google-belum-diatur': 'Masuk dengan Google belum diaktifkan oleh pengelola. Silakan daftar dengan email dulu.',
};

export function AkunPage() {
  const { akun } = useAkun();
  // Tetap tampilkan layar "Berhasil" walaupun status akun sudah berubah menjadi "masuk".
  const [baruMasuk, setBaruMasuk] = useState(false);
  return (
    <main className="min-h-dvh bg-gradient-to-b from-white via-ilmu-50 to-ilmu-100">
      <Layar judul={akun ? '☁️ Akun saya' : '☁️ Simpan progresmu'} kembaliKe="/" lebar="sempit">
        {!akunTersedia ? (
          <div className="rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-stone-200">
            <p className="text-5xl">📱</p>
            <p className="mt-3 text-xl font-extrabold text-stone-800">Akun belum tersedia di aplikasi Android</p>
            <p className="mt-2 text-stone-600">Tenang, semua pelajaran, bintang, dan lencana tetap tersimpan di HP ini dan bisa dipakai tanpa internet.</p>
          </div>
        ) : baruMasuk ? <Berhasil /> : akun ? <KelolaAkun akun={akun} /> : <FormAkun onBerhasil={() => setBaruMasuk(true)} />}
      </Layar>
    </main>
  );
}

// ---------------------------------------------------------------- Belum masuk
function FormAkun({ onBerhasil }: { onBerhasil: () => void }) {
  const [params] = useSearchParams();
  const [mode, setMode] = useState<'daftar' | 'masuk'>('daftar');
  const [untukAnak, setUntukAnak] = useState(false);
  const [email, setEmail] = useState('');
  const [sandi, setSandi] = useState('');
  const [lihatSandi, setLihatSandi] = useState(false);
  const [galat, setGalat] = useState<string | null>(() => GALAT_GOOGLE[params.get('galat') ?? ''] ?? null);
  const [proses, setProses] = useState(false);
  const [adaGoogle, setAdaGoogle] = useState<boolean | null>(null);
  const { simpanSesi } = useAkun();

  useEffect(() => {
    api<{ google: boolean }>('/akun/konfigurasi')
      .then((k) => setAdaGoogle(k.google))
      .catch(() => setAdaGoogle(false));
  }, []);

  async function kirim(e: FormEvent) {
    e.preventDefault();
    setGalat(null);
    if (mode === 'daftar' && sandi.length < 8) return setGalat('Kata sandi minimal 8 huruf/angka ya.');
    setProses(true);
    try {
      const hasil = await api<{ token: string; akun: InfoAkun }>(`/akun/${mode}`, { data: { email, kataSandi: sandi, untukAnak } });
      onBerhasil();
      await simpanSesi(hasil.token, hasil.akun);
    } catch (err) {
      setGalat(err instanceof GalatApi || err instanceof Error ? err.message : 'Terjadi kesalahan. Coba lagi ya.');
    } finally {
      setProses(false);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Manfaat */}
      <ul className="grid grid-cols-3 gap-2 text-center text-sm font-semibold text-stone-700">
        {[
          ['📱', 'Ganti HP, progres tetap ada'],
          ['⭐', 'Bintang & lencana aman'],
          ['📴', 'Tetap bisa offline'],
        ].map(([ikon, teks]) => (
          <li key={teks} className="flex flex-col items-center gap-1 rounded-2xl bg-white p-3 shadow-sm">
            <span className="text-3xl" aria-hidden>{ikon}</span>
            {teks}
          </li>
        ))}
      </ul>

      <div className="rounded-3xl bg-white p-5 shadow-md">
        {/* Pilih Daftar / Masuk */}
        <div className="mb-5 grid grid-cols-2 rounded-2xl bg-stone-100 p-1" role="tablist">
          {(['daftar', 'masuk'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => {
                setMode(m);
                setGalat(null);
              }}
              className={`min-h-12 rounded-xl text-lg font-bold transition ${mode === m ? 'bg-white text-ilmu-700 shadow' : 'text-stone-500'}`}
            >
              {m === 'daftar' ? 'Daftar baru' : 'Sudah punya akun'}
            </button>
          ))}
        </div>

        {mode === 'daftar' && (
          <fieldset className="mb-5">
            <legend className="mb-2 font-bold text-stone-800">Akun ini untuk siapa?</legend>
            <div className="grid grid-cols-2 gap-3">
              {[
                { nilai: false, ikon: '🙋', judul: 'Diri sendiri', ket: 'Pelajar, mahasiswa, dewasa' },
                { nilai: true, ikon: '👨‍👩‍👧', judul: 'Anak saya', ket: 'Orang tua mendaftarkan anak' },
              ].map((o) => (
                <button
                  key={o.judul}
                  type="button"
                  aria-pressed={untukAnak === o.nilai}
                  onClick={() => setUntukAnak(o.nilai)}
                  className={`flex flex-col items-center gap-1 rounded-2xl p-3 text-center transition focus-visible:outline-4 focus-visible:outline-amber-400 ${
                    untukAnak === o.nilai ? 'bg-ilmu-50 ring-4 ring-ilmu-500' : 'bg-stone-50 ring-1 ring-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <span className="text-4xl" aria-hidden>{o.ikon}</span>
                  <span className="font-extrabold text-stone-800">{o.judul}</span>
                  <span className="text-xs text-stone-500">{o.ket}</span>
                </button>
              ))}
            </div>
            {untukAnak && <p className="mt-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">Pakai email orang tua. Setelah itu, tambahkan profil anak (nama panggilan + gambar) seperti biasa.</p>}
          </fieldset>
        )}

        {adaGoogle && (
          <>
            {Capacitor.isNativePlatform() ? (
              // APK: Google mewajibkan login lewat Chrome, lalu otomatis kembali ke aplikasi.
              <button
                type="button"
                onClick={() => void bukaGoogleDiChrome(`${alamatServer}/api/v1/akun/google?app=1${untukAnak && mode === 'daftar' ? '&anak=1' : ''}`)}
                className="flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-white text-lg font-bold text-stone-700 ring-2 ring-stone-300 transition hover:bg-stone-50 focus-visible:outline-4 focus-visible:outline-amber-400"
              >
                <LogoGoogle /> Lanjut dengan Google
              </button>
            ) : (
              <a
                href={`/api/v1/akun/google${untukAnak && mode === 'daftar' ? '?anak=1' : ''}`}
                className="flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-white text-lg font-bold text-stone-700 ring-2 ring-stone-300 transition hover:bg-stone-50 focus-visible:outline-4 focus-visible:outline-amber-400"
              >
                <LogoGoogle /> Lanjut dengan Google
              </a>
            )}
            <div className="my-4 flex items-center gap-3 text-sm text-stone-400">
              <span className="h-px flex-1 bg-stone-200" /> atau pakai email <span className="h-px flex-1 bg-stone-200" />
            </div>
          </>
        )}

        <form onSubmit={kirim} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-bold text-stone-800">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@gmail.com"
              className="min-h-14 rounded-2xl border-2 border-stone-300 px-4 text-lg focus:border-ilmu-500 focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-bold text-stone-800">Kata sandi</span>
            <span className="relative">
              <input
                type={lihatSandi ? 'text' : 'password'}
                required
                autoComplete={mode === 'daftar' ? 'new-password' : 'current-password'}
                value={sandi}
                onChange={(e) => setSandi(e.target.value)}
                placeholder={mode === 'daftar' ? 'Minimal 8 huruf/angka' : 'Kata sandimu'}
                className="min-h-14 w-full rounded-2xl border-2 border-stone-300 py-2 pr-14 pl-4 text-lg focus:border-ilmu-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setLihatSandi(!lihatSandi)}
                aria-label={lihatSandi ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                className="absolute top-1/2 right-2 grid size-10 -translate-y-1/2 place-items-center rounded-xl text-xl hover:bg-stone-100"
              >
                {lihatSandi ? '🙈' : '👁️'}
              </button>
            </span>
            {mode === 'daftar' && sandi.length > 0 && <KekuatanSandi sandi={sandi} />}
          </label>

          {galat && (
            <p role="alert" className="animate-masuk rounded-2xl bg-amber-50 p-3 text-amber-900 ring-1 ring-amber-200">
              💡 {galat}
            </p>
          )}

          <Tombol type="submit" ukuran="besar" disabled={proses}>
            {proses ? 'Sebentar ya…' : mode === 'daftar' ? '🚀 Daftar' : '🔓 Masuk'}
          </Tombol>
          {mode === 'masuk' && (
            <p className="text-center text-sm text-stone-500">
              Lupa kata sandi? Jika emailnya Gmail, pakai <b>Lanjut dengan Google</b>, nanti akunmu tersambung otomatis.
            </p>
          )}
        </form>
      </div>

      <p className="px-2 text-center text-sm leading-relaxed text-stone-500">
        🔒 Kami hanya menyimpan <b>email</b> dan <b>progres belajar</b>. Tanpa iklan, tanpa pelacak, tidak dijual ke siapa pun.
        Akun bisa dihapus kapan saja. <br />
        Tidak mau pakai akun? <Link to="/" className="font-semibold text-ilmu-700 underline">Belajar tanpa akun</Link> juga bisa.
      </p>
    </div>
  );
}

function KekuatanSandi({ sandi }: { sandi: string }) {
  const skor = (sandi.length >= 8 ? 1 : 0) + (sandi.length >= 12 ? 1 : 0) + (/\d/.test(sandi) && /[a-zA-Z]/.test(sandi) ? 1 : 0) + (/[^a-zA-Z0-9]/.test(sandi) ? 1 : 0);
  const label = ['Terlalu pendek', 'Cukup', 'Bagus', 'Kuat', 'Sangat kuat'][skor];
  const warna = ['bg-rose-400', 'bg-amber-400', 'bg-lime-500', 'bg-emerald-500', 'bg-emerald-600'][skor];
  return (
    <span className="mt-1 flex items-center gap-2 text-sm text-stone-600">
      <span className="flex flex-1 gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-2 flex-1 rounded-full ${i < Math.max(skor, 1) ? warna : 'bg-stone-200'}`} />
        ))}
      </span>
      {label}
    </span>
  );
}

function Berhasil() {
  return (
    <div className="animate-muncul flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center shadow-md">
      <span className="text-7xl" aria-hidden>🎉</span>
      <h2 className="text-2xl font-extrabold text-ilmu-900">Berhasil!</h2>
      <p className="text-lg text-stone-600">Progresmu sekarang tersimpan di akun. Masuk dengan akun yang sama di HP lain, semuanya ikut pindah.</p>
      <TombolLink to="/" ukuran="besar">Mulai belajar ▶</TombolLink>
    </div>
  );
}

// ---------------------------------------------------------------- Sudah masuk
function KelolaAkun({ akun }: { akun: InfoAkun }) {
  const { status, terakhirSinkron, pesanGagal, sinkronSekarang, keluar, hapusAkun } = useAkun();
  const navigasi = useNavigate();
  const [tanyaKeluar, setTanyaKeluar] = useState(false);
  const [galat, setGalat] = useState<string | null>(null);

  async function hapus() {
    if (!confirm('Hapus akun? Semua progres yang tersimpan di server akan hilang. Data di perangkat ini tetap ada.')) return;
    if (!confirm('Yakin? Ini tidak bisa dibatalkan.')) return;
    try {
      await hapusAkun();
      navigasi('/');
    } catch (e) {
      setGalat(e instanceof Error ? e.message : String(e));
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col items-center gap-2 rounded-3xl bg-white p-6 text-center shadow-md">
        <span className="grid size-20 place-items-center rounded-full bg-ilmu-100 text-4xl" aria-hidden>
          {akun.untukAnak ? '👨‍👩‍👧' : '🙋'}
        </span>
        <p className="max-w-full truncate text-xl font-extrabold text-stone-800">{akun.email}</p>
        <p className="text-sm text-stone-500">
          {akun.pakaiGoogle ? 'Masuk dengan Google' : 'Masuk dengan email'} · {akun.untukAnak ? 'Akun orang tua' : 'Akun pribadi'}
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-3xl bg-white p-5 shadow-md">
        <h2 className="text-lg font-extrabold text-stone-800">Sinkron progres</h2>
        <p className="text-stone-600">
          {status === 'menyinkron'
            ? '🔄 Sedang menyimpan…'
            : status === 'offline'
              ? '📴 Sedang offline. Progres disimpan di HP dan akan dikirim otomatis saat online.'
              : status === 'gagal'
                ? `⚠️ ${pesanGagal ?? 'Belum berhasil.'} Akan dicoba lagi otomatis.`
                : `✅ Tersimpan · terakhir ${waktuLalu(terakhirSinkron)}`}
        </p>
        <Tombol varian="kedua" onClick={() => void sinkronSekarang()} disabled={status === 'menyinkron'}>
          🔄 Sinkron sekarang
        </Tombol>
      </div>

      {tanyaKeluar ? (
        <div className="animate-masuk flex flex-col gap-3 rounded-3xl bg-white p-5 shadow-md ring-2 ring-ilmu-200">
          <p className="font-bold text-stone-800">Data di HP ini mau diapakan?</p>
          <Tombol
            onClick={async () => {
              await keluar(false);
              navigasi('/');
            }}
          >
            Simpan di HP ini (HP pribadi)
          </Tombol>
          <Tombol
            varian="kedua"
            onClick={async () => {
              await keluar(true);
              navigasi('/');
            }}
          >
            Hapus dari HP ini (HP bersama)
          </Tombol>
          <p className="text-sm text-stone-500">Tenang, progres tetap aman di akun. Masuk lagi kapan saja untuk memulihkannya.</p>
          <Tombol varian="hantu" onClick={() => setTanyaKeluar(false)}>Batal</Tombol>
        </div>
      ) : (
        <Tombol varian="kedua" onClick={() => setTanyaKeluar(true)}>🚪 Keluar dari akun</Tombol>
      )}

      {galat && <p className="rounded-2xl bg-amber-50 p-3 text-amber-900">💡 {galat}</p>}
      <button type="button" onClick={hapus} className="self-center rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50">
        Hapus akun & semua data di server
      </button>
    </div>
  );
}
