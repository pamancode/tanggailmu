// Halaman orang tua: dikunci PIN orang tua (atau soal hitungan bila belum ada PIN), berisi progres tiap profil & pengaturan.
import { useMemo, useState, type FormEvent } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Profil, type Progres } from '@/shared/db/db';
import { Layar } from '@/shared/components/Layar';
import { Tombol } from '@/shared/components/Tombol';
import { Bintang } from '@/shared/components/Bintang';
import { usePengaturan } from '@/shared/lib/pengaturan';
import { periksaSuara, suaraUntuk, ucapkanAsing, useDaftarSuara, useSuara } from '@/shared/lib/suara';
import { daftarJenjang, pelajaranDi, cariPelajaran } from '@/features/katalog/konten';
import { SEMUA_LENCANA } from '@/features/hadiah/lencana';
import { AvatarBulat } from '@/features/profil/AvatarBulat';
import { useProfil } from '@/features/profil/ProfilContext';
import { adaSesi, mintaSinkron } from '@/features/akun/sinkron';
import { KartuAkun } from '@/features/akun/KartuAkun';
import { adaPin, cocokPin, hapusPin, PIN_SAH, simpanPin } from './kunci';

const KUNCI_SESI = 'tanggailmu.orangTua';

export function OrangTuaPage() {
  // Sekali lolos, tidak ditanya lagi sampai tab browser ditutup.
  const [lolos, setLolos] = useState(() => sessionStorage.getItem(KUNCI_SESI) === '1');
  const { profil } = useProfil();
  const kembali = profil ? '/jenjang' : '/';

  return (
    <div className="min-h-dvh bg-stone-50">
      <Layar judul="👪 Halaman Orang Tua" kembaliKe={kembali}>
        {lolos ? (
          <DasborOrangTua />
        ) : (
          <Gerbang
            onLolos={() => {
              sessionStorage.setItem(KUNCI_SESI, '1');
              setLolos(true);
            }}
          />
        )}
      </Layar>
    </div>
  );
}

type Tahap = 'pin' | 'hitung' | 'lupa' | 'buat';

/**
 * Kunci anak agar anak tidak masuk tanpa sengaja.
 * - Sudah ada PIN orang tua → tanya PIN (lupa PIN → soal hitungan sulit, lalu buat PIN baru).
 * - Belum ada PIN → soal hitungan, lalu ditawari membuat PIN.
 */
function Gerbang({ onLolos }: { onLolos: () => void }) {
  const [tahap, setTahap] = useState<Tahap>(() => (adaPin() ? 'pin' : 'hitung'));

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl bg-white p-6 text-center shadow-md">
      <span className="text-5xl" aria-hidden>🔐</span>
      {tahap === 'pin' && <MasukPin onLolos={onLolos} onLupa={() => setTahap('lupa')} />}
      {tahap === 'hitung' && (
        <SoalHitung
          sulit={false}
          pesan="Kunci anak: halaman ini untuk orang tua/pendamping, supaya anak tidak mengubah pengaturan atau menghapus profil tanpa sengaja. Jawab soal ini dulu:"
          onLolos={() => setTahap('buat')}
        />
      )}
      {tahap === 'lupa' && (
        <SoalHitung
          sulit
          pesan="Lupa PIN? Jawab soal ini untuk membuat PIN baru:"
          onLolos={() => {
            hapusPin();
            setTahap('buat');
          }}
          onBatal={() => setTahap('pin')}
        />
      )}
      {tahap === 'buat' && <BuatPin onSelesai={onLolos} bolehLewati />}
    </div>
  );
}

function MasukPin({ onLolos, onLupa }: { onLolos: () => void; onLupa: () => void }) {
  const [pin, setPin] = useState('');
  const [salah, setSalah] = useState(false);

  function periksa(e: FormEvent) {
    e.preventDefault();
    if (cocokPin(pin)) onLolos();
    else {
      setSalah(true);
      setPin('');
    }
  }

  return (
    <form onSubmit={periksa} className="flex w-full flex-col items-center gap-4">
      <p className="text-lg text-stone-700">Masukkan PIN orang tua</p>
      <InputPin nilai={pin} onUbah={(v) => { setPin(v); setSalah(false); }} label="PIN orang tua" />
      {salah && <p className="font-semibold text-rose-600">PIN salah, coba lagi.</p>}
      <Tombol type="submit" ukuran="besar" disabled={!PIN_SAH.test(pin)}>
        Masuk
      </Tombol>
      <button type="button" onClick={onLupa} className="text-sm font-semibold text-ilmu-700 underline">
        Lupa PIN?
      </button>
    </form>
  );
}

function SoalHitung({ sulit, pesan, onLolos, onBatal }: { sulit: boolean; pesan: string; onLolos: () => void; onBatal?: () => void }) {
  const soal = useMemo(() => {
    const a = sulit ? 13 + Math.floor(Math.random() * 17) : 11 + Math.floor(Math.random() * 9); // 13–29 : 11–19
    const b = sulit ? 12 + Math.floor(Math.random() * 8) : 3 + Math.floor(Math.random() * 6); // 12–19 : 3–8
    return { a, b, hasil: a * b };
  }, [sulit]);
  const [jawaban, setJawaban] = useState('');
  const [salah, setSalah] = useState(false);

  function periksa(e: FormEvent) {
    e.preventDefault();
    if (Number(jawaban) === soal.hasil) onLolos();
    else {
      setSalah(true);
      setJawaban('');
    }
  }

  return (
    <form onSubmit={periksa} className="flex w-full flex-col items-center gap-4">
      <p className="text-lg text-stone-700">{pesan}</p>
      <label className="flex flex-col items-center gap-3">
        <span className="text-4xl font-extrabold text-stone-800">
          {soal.a} × {soal.b} = ?
        </span>
        <input
          inputMode="numeric"
          pattern="[0-9]*"
          value={jawaban}
          onChange={(e) => {
            setJawaban(e.target.value.replace(/\D/g, ''));
            setSalah(false);
          }}
          autoFocus
          aria-invalid={salah}
          className="min-h-14 w-40 rounded-2xl border-2 border-stone-300 text-center text-3xl focus:border-ilmu-500 focus:outline-none"
        />
      </label>
      {salah && <p className="font-semibold text-rose-600">Belum tepat, coba lagi.</p>}
      <Tombol type="submit" ukuran="besar" disabled={!jawaban}>
        Lanjut
      </Tombol>
      {onBatal && (
        <button type="button" onClick={onBatal} className="text-sm font-semibold text-stone-500 underline">
          Kembali ke PIN
        </button>
      )}
    </form>
  );
}

/** Membuat PIN orang tua 4 angka (diketik dua kali). */
function BuatPin({ onSelesai, bolehLewati, onBatal }: { onSelesai: () => void; bolehLewati?: boolean; onBatal?: () => void }) {
  const [pin, setPin] = useState('');
  const [ulang, setUlang] = useState('');
  const [beda, setBeda] = useState(false);

  function simpan(e: FormEvent) {
    e.preventDefault();
    if (pin !== ulang) {
      setBeda(true);
      setUlang('');
      return;
    }
    simpanPin(pin);
    onSelesai();
  }

  return (
    <form onSubmit={simpan} className="flex w-full flex-col items-center gap-4">
      <p className="text-lg font-bold text-stone-800">Buat PIN orang tua</p>
      <p className="text-sm text-stone-600">
        4 angka yang hanya diketahui orang tua. Berikutnya cukup ketik PIN ini, tanpa soal hitungan. PIN hanya tersimpan di perangkat ini.
      </p>
      <InputPin nilai={pin} onUbah={(v) => { setPin(v); setBeda(false); }} label="PIN baru" fokus />
      <InputPin nilai={ulang} onUbah={(v) => { setUlang(v); setBeda(false); }} label="Ketik ulang PIN" />
      {beda && <p className="font-semibold text-rose-600">PIN tidak sama, ketik ulang.</p>}
      <Tombol type="submit" ukuran="besar" disabled={!PIN_SAH.test(pin) || !PIN_SAH.test(ulang)}>
        Simpan PIN
      </Tombol>
      {bolehLewati && (
        <button type="button" onClick={onSelesai} className="text-sm font-semibold text-stone-500 underline">
          Nanti saja
        </button>
      )}
      {onBatal && (
        <button type="button" onClick={onBatal} className="text-sm font-semibold text-stone-500 underline">
          Batal
        </button>
      )}
    </form>
  );
}

function InputPin({ nilai, onUbah, label, fokus = true }: { nilai: string; onUbah: (v: string) => void; label: string; fokus?: boolean }) {
  return (
    <label className="flex flex-col items-center gap-1 text-sm font-bold text-stone-600">
      {label}
      <input
        type="password"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="off"
        maxLength={4}
        value={nilai}
        onChange={(e) => onUbah(e.target.value.replace(/\D/g, '').slice(0, 4))}
        autoFocus={fokus}
        aria-label={label}
        className="min-h-14 w-40 rounded-2xl border-2 border-stone-300 text-center text-3xl tracking-[0.5em] focus:border-ilmu-500 focus:outline-none"
      />
    </label>
  );
}

/** Pengaturan PIN di dasbor: buat, ganti, atau hapus. */
function PengaturanPin() {
  const [punya, setPunya] = useState(adaPin);
  const [ubahPin, setUbahPin] = useState(false);

  return (
    <section>
      <h2 className="mb-3 text-xl font-extrabold text-stone-800">🔐 Kunci halaman orang tua</h2>
      <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
        {ubahPin ? (
          <BuatPin
            onSelesai={() => {
              setPunya(true);
              setUbahPin(false);
            }}
            onBatal={() => setUbahPin(false)}
          />
        ) : (
          <>
            <p className="text-stone-600">
              {punya
                ? 'PIN orang tua aktif. Halaman ini hanya terbuka dengan PIN.'
                : 'Belum ada PIN. Halaman ini dibuka dengan soal hitungan. Buat PIN supaya anak yang sudah pandai berhitung pun tidak bisa masuk.'}
            </p>
            <div className="flex flex-wrap gap-2">
              <Tombol varian="kedua" onClick={() => setUbahPin(true)}>
                {punya ? 'Ganti PIN' : 'Buat PIN'}
              </Tombol>
              {punya && (
                <Tombol
                  varian="kedua"
                  onClick={() => {
                    hapusPin();
                    setPunya(false);
                  }}
                >
                  Hapus PIN
                </Tombol>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function DasborOrangTua() {
  const daftarProfil = useLiveQuery(() => db.profil.toArray(), []);
  const semuaProgres = useLiveQuery(() => db.progres.toArray(), []);
  const semuaLencana = useLiveQuery(() => db.lencana.toArray(), []);

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h2 className="mb-3 text-xl font-extrabold text-stone-800">Progres belajar</h2>
        {daftarProfil?.length === 0 && <p className="text-stone-500">Belum ada profil.</p>}
        <div className="flex flex-col gap-4">
          {daftarProfil?.map((p) => (
            <KartuProgres
              key={p.id}
              profil={p}
              progres={semuaProgres?.filter((x) => x.profilId === p.id) ?? []}
              jumlahLencana={semuaLencana?.filter((x) => x.profilId === p.id).length ?? 0}
            />
          ))}
        </div>
      </section>
      <Pengaturan />
      <PengaturanPin />
      <KartuAkun />

      <section className="rounded-3xl bg-ilmu-50 p-5 text-stone-700 ring-1 ring-ilmu-100">
        <h2 className="mb-2 text-lg font-extrabold text-ilmu-900">🔒 Privasi</h2>
        <p>
          Tangga Ilmu tidak memakai iklan dan pelacak. Tanpa akun, semua profil dan progres hanya tersimpan di perangkat ini.
          Akun bersifat pilihan: jika orang tua masuk akun, progres (nama panggilan, avatar, bintang, lencana) ikut disimpan di
          server Tangga Ilmu agar tidak hilang saat ganti HP, dan tidak dibagikan ke pihak lain.
        </p>
      </section>
    </div>
  );
}

function KartuProgres({ profil, progres, jumlahLencana }: { profil: Profil; progres: Progres[]; jumlahLencana: number }) {
  const { profil: aktif, keluar } = useProfil();
  const pelajaranSelesai = progres.filter((p) => p.jenis === 'pelajaran' && cariPelajaran(p.kunci));
  const totalBintang = progres.reduce((n, p) => n + p.bintang, 0);
  const terakhir = progres.reduce((t, p) => Math.max(t, p.terakhir), 0);
  const selesai = new Set(pelajaranSelesai.map((p) => p.kunci));
  const [lihatSemua, setLihatSemua] = useState(false);

  // Ringkasan per mapel di semua jalur aktif.
  const ringkasan = daftarJenjang.flatMap((j) =>
    j.jalur
      .filter((jl) => jl.info.status === 'aktif')
      .flatMap((jl) =>
        jl.mapel.map((m) => {
          const daftar = pelajaranDi(m.kunci);
          return { kunci: m.kunci, nama: `${m.info.ikon} ${m.info.nama}`, jalur: `${jl.info.nama} · ${j.info.nama}`, total: daftar.length, selesai: daftar.filter((x) => selesai.has(x.id)).length, warna: m.info.warna };
        }),
      ),
  );

  // Agar tidak panjang: tampilkan hanya mapel yang sudah dikerjakan (kecuali "Lihat semua").
  const dikerjakan = ringkasan.filter((r) => r.selesai > 0);
  const tampil = lihatSemua ? ringkasan : dikerjakan;

  // Pelajaran yang perlu diulang (bintang 1).
  const perluLatihan = pelajaranSelesai.filter((p) => p.bintang === 1).map((p) => cariPelajaran(p.kunci)!);

  async function hapus() {
    if (!confirm(`Hapus profil "${profil.nama}" beserta semua progresnya? Tindakan ini tidak bisa dibatalkan.`)) return;
    await db.transaction('rw', [db.profil, db.progres, db.lencana, db.hapusTertunda], async () => {
      if (adaSesi()) await db.hapusTertunda.put({ uuid: profil.uuid });
      await db.progres.where('profilId').equals(profil.id).delete();
      await db.lencana.where('profilId').equals(profil.id).delete();
      await db.profil.delete(profil.id);
    });
    mintaSinkron();
    if (aktif?.id === profil.id) keluar();
  }

  return (
    <article className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <header className="mb-4 flex items-center gap-3">
        <AvatarBulat profil={profil} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-xl font-extrabold text-stone-800">{profil.nama}</h3>
          <p className="text-sm text-stone-500">
            {terakhir ? `Terakhir belajar: ${new Date(terakhir).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}` : 'Belum mulai belajar'}
          </p>
        </div>
      </header>

      <dl className="mb-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-amber-50 p-3">
          <dt className="text-sm text-stone-500">Bintang</dt>
          <dd className="text-2xl font-extrabold text-amber-600">⭐ {totalBintang}</dd>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-3">
          <dt className="text-sm text-stone-500">Pelajaran</dt>
          <dd className="text-2xl font-extrabold text-emerald-600">{pelajaranSelesai.length}</dd>
        </div>
        <div className="rounded-2xl bg-violet-50 p-3">
          <dt className="text-sm text-stone-500">Lencana</dt>
          <dd className="text-2xl font-extrabold text-violet-600">
            {jumlahLencana}/{SEMUA_LENCANA.length}
          </dd>
        </div>
      </dl>

      {dikerjakan.length === 0 && !lihatSemua && (
        <p className="rounded-2xl bg-stone-50 p-3 text-center text-stone-600">Belum ada pelajaran yang dikerjakan. Ayo mulai belajar! 🚀</p>
      )}
      <ul className="flex flex-col gap-3">
        {tampil.map((r) => (
          <li key={r.kunci}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="font-semibold text-stone-700">
                {r.nama} <span className="font-normal text-stone-400">· {r.jalur}</span>
              </span>
              <span className="text-stone-500">
                {r.selesai}/{r.total}
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full rounded-full" style={{ width: `${r.total ? (r.selesai / r.total) * 100 : 0}%`, backgroundColor: r.warna ?? '#0b63e5' }} />
            </div>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setLihatSemua((v) => !v)} className="mt-3 w-full rounded-2xl py-2 font-bold text-ilmu-700 hover:bg-ilmu-50">
        {lihatSemua ? '▲ Tampilkan yang sudah dikerjakan saja' : `▼ Lihat semua mata pelajaran (${ringkasan.length})`}
      </button>

      {perluLatihan.length > 0 && (
        <div className="mt-4 rounded-2xl bg-amber-50 p-3 text-sm">
          <p className="mb-1 font-bold text-amber-900">Saran: ulangi pelajaran ini bersama anak</p>
          <ul className="flex flex-wrap gap-2">
            {perluLatihan.map((p) => (
              <li key={p.id} className="flex items-center gap-1 rounded-full bg-white px-3 py-1 ring-1 ring-amber-200">
                {p.judul} <Bintang jumlah={1} ukuran="text-xs" />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 text-right">
        <button type="button" onClick={hapus} className="rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50">
          🗑️ Hapus profil
        </button>
      </div>
    </article>
  );
}

function Pengaturan() {
  const { pengaturan, ubah } = usePengaturan();
  const { ucapkan } = useSuara();
  const suaraId = useDaftarSuara('id-ID');
  const adaSuara = suaraId.length > 0;
  const dipakai = suaraUntuk('id-ID');

  return (
    <section>
      <h2 className="mb-3 text-xl font-extrabold text-stone-800">Pengaturan perangkat</h2>
      <div className="flex flex-col divide-y divide-stone-100 rounded-3xl bg-white shadow-sm ring-1 ring-stone-200">
        <Sakelar label="🔊 Suara" keterangan="Membacakan materi dan soal" nyala={pengaturan.suara} onUbah={(v) => ubah({ suara: v })} />
        <Sakelar label="🔠 Huruf besar" keterangan="Memperbesar semua tulisan" nyala={pengaturan.hurufBesar} onUbah={(v) => ubah({ hurufBesar: v })} />
        <div className="flex flex-col gap-3 p-4">
          <div>
            <p className="font-bold text-stone-800">🗣️ Suara bahasa Indonesia</p>
            <p className="text-sm text-stone-500">
              {adaSuara
                ? `Sedang dipakai: ${dipakai?.name ?? '-'}`
                : 'Belum ada suara bahasa Indonesia di perangkat ini. Di Android: Setelan → Sistem → Bahasa → Output teks-ke-ucapan → pilih "Google" → pasang data suara Bahasa Indonesia.'}
            </p>
          </div>
          {adaSuara && (
            <>
              <label className="flex flex-col gap-1 text-sm font-bold text-stone-700">
                Pilih suara
                <select
                  value={pengaturan.suaraPilihan ?? ''}
                  onChange={(e) => ubah({ suaraPilihan: e.target.value || undefined })}
                  className="min-h-12 rounded-2xl border-2 border-stone-200 bg-white px-3 text-base font-normal"
                >
                  <option value="">✨ Otomatis (paling natural)</option>
                  {suaraId.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name}
                      {v.localService ? '' : ' (butuh internet)'}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex flex-col gap-1 text-sm font-bold text-stone-700">
                Kecepatan bicara
                <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Kecepatan bicara">
                  {[
                    [0.75, '🐢 Pelan'],
                    [0.9, '🙂 Sedang'],
                    [1, '🐇 Normal'],
                  ].map(([nilai, label]) => (
                    <button
                      key={nilai}
                      type="button"
                      role="radio"
                      aria-checked={pengaturan.kecepatanSuara === nilai}
                      onClick={() => ubah({ kecepatanSuara: nilai as number })}
                      className={`min-h-12 rounded-2xl font-bold ring-2 ${pengaturan.kecepatanSuara === nilai ? 'bg-ilmu-500 text-white ring-ilmu-500' : 'bg-white text-stone-700 ring-stone-200'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <Tombol varian="kedua" onClick={() => window.setTimeout(() => ucapkan('Halo! Ayo kita membaca. bu, ku. buku.'), 50)}>
                🔊 Coba suara
              </Tombol>
            </>
          )}
        </div>
        <SuaraBahasaAsing />
        <PeriksaSuara />
      </div>
    </section>
  );
}

const BAHASA_ASING = [
  ['🇬🇧 Inggris', 'en-US', 'Hello, how are you?'],
  ['🇨🇳 Mandarin', 'zh-CN', '你好'],
  ['🇯🇵 Jepang', 'ja-JP', 'こんにちは'],
  ['🇰🇷 Korea', 'ko-KR', '안녕하세요'],
  ['🇩🇪 Jerman', 'de-DE', 'Guten Tag'],
  ['🇸🇦 Arab', 'ar-SA', 'السلام عليكم'],
  ['🇫🇷 Prancis', 'fr-FR', 'Bonjour'],
  ['🇪🇸 Spanyol', 'es-ES', 'Hola'],
] as const;

/** Daftar suara bahasa asing di perangkat ini (untuk Belajar Bahasa). */
function SuaraBahasaAsing() {
  useDaftarSuara('en-US'); // ikut diperbarui saat daftar suara perangkat selesai dimuat
  return (
    <details className="p-4">
      <summary className="cursor-pointer font-bold text-stone-800">🌍 Suara untuk Belajar Bahasa</summary>
      <p className="mt-2 text-sm text-stone-500">
        Pengucapan bahasa asing memakai suara perangkat. Jika ada yang ✘, pasang suaranya di Setelan → Output teks-ke-ucapan (Android)
        atau Pengaturan → Aksesibilitas → Konten Lisan → Suara (iPhone).
      </p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {BAHASA_ASING.map(([nama, lang, contoh]) => {
          const v = suaraUntuk(lang);
          return (
            <li key={lang} className="flex items-center gap-2 rounded-2xl bg-stone-50 p-2 ring-1 ring-stone-200">
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-stone-800">
                  {v ? '✔' : '✘'} {nama}
                </span>
                <span className="block truncate text-xs text-stone-500">{v ? v.name : 'Belum terpasang'}</span>
              </span>
              {v && (
                <button type="button" onClick={() => ucapkanAsing(contoh, lang)} className="min-h-10 rounded-full bg-sky-100 px-3 font-bold text-sky-800" aria-label={`Coba suara ${nama}`}>
                  🔊
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </details>
  );
}

/** Alat pemeriksa: menampilkan apa yang terjadi saat perangkat diminta bersuara. */
function PeriksaSuara() {
  const [hasil, setHasil] = useState<string[] | null>(null);
  const [sedang, setSedang] = useState(false);
  const [lang, setLang] = useState('id-ID');
  async function mulai() {
    setSedang(true);
    setHasil(null);
    setHasil(await periksaSuara(lang, lang === 'id-ID' ? 'satu, dua, tiga' : lang === 'ja-JP' ? 'こんにちは' : 'hello'));
    setSedang(false);
  }
  return (
    <details className="p-4">
      <summary className="cursor-pointer font-bold text-stone-800">🔧 Suara tidak keluar? Periksa di sini</summary>
      <p className="mt-2 text-sm text-stone-500">Nyalakan volume, pilih bahasa, lalu tekan tombol. Kamu akan mendengar suara 2 kali jika semuanya normal.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <select value={lang} onChange={(e) => setLang(e.target.value)} className="min-h-12 rounded-2xl border-2 border-stone-200 bg-white px-3">
          <option value="id-ID">Indonesia</option>
          <option value="en-US">Inggris</option>
          <option value="ja-JP">Jepang</option>
        </select>
        <Tombol varian="kedua" disabled={sedang} onClick={mulai}>
          {sedang ? 'Memeriksa…' : '🔧 Periksa suara'}
        </Tombol>
      </div>
      {hasil && <pre className="mt-3 overflow-x-auto rounded-2xl bg-stone-900 p-3 text-xs leading-relaxed whitespace-pre-wrap text-emerald-200">{hasil.join('\n')}</pre>}
    </details>
  );
}

function Sakelar({ label, keterangan, nyala, onUbah }: { label: string; keterangan: string; nyala: boolean; onUbah: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 p-4">
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-stone-800">{label}</span>
        <span className="block text-sm text-stone-500">{keterangan}</span>
      </span>
      <input type="checkbox" role="switch" checked={nyala} onChange={(e) => onUbah(e.target.checked)} className="peer sr-only" />
      <span
        className="relative h-8 w-14 shrink-0 rounded-full bg-stone-300 transition peer-checked:bg-emerald-500 peer-focus-visible:outline-4 peer-focus-visible:outline-amber-400 after:absolute after:top-1 after:left-1 after:size-6 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-6"
        aria-hidden
      />
    </label>
  );
}
