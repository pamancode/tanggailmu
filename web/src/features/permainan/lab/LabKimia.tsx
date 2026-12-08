// 🧪 Lab Kimia virtual: Meja Unsur (rakit molekul), Uji pH (kertas indikator), dan Reaksi Seru (tebak lalu lihat hasil).
// Semua percobaan hanya simulasi di layar, aman untuk anak.
import { useMemo, useState } from 'react';
import { Tombol } from '@/shared/components/Tombol';
import { acak, pilihAcak } from '@/shared/lib/angka';
import { cariSenyawa, LARUTAN, PERCOBAAN, SENYAWA, sifatPh, UNSUR, warnaIndikator, type Senyawa } from './dataLab';

type Tab = 'unsur' | 'ph' | 'reaksi';
interface Props { onSelesai: (benar: number, total: number) => void }

export function LabKimia({ onSelesai }: Props) {
  const [tab, setTab] = useState<Tab>('unsur');
  const [skor, setSkor] = useState({ benar: 0, total: 0 });
  const catat = (ok: boolean) => setSkor((s) => ({ benar: s.benar + (ok ? 1 : 0), total: s.total + 1 }));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1 rounded-2xl bg-stone-100 p-1" role="tablist">
          {([['unsur', '⚛️ Meja Unsur'], ['ph', '🌈 Uji pH'], ['reaksi', '💥 Reaksi Seru']] as const).map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} type="button" onClick={() => setTab(id)}
              className={`rounded-xl px-3 py-2 text-sm font-extrabold transition sm:text-base ${tab === id ? 'bg-white text-ilmu-700 shadow' : 'text-stone-500'}`}>{label}</button>
          ))}
        </div>
        <span className="text-sm font-bold text-stone-500">✅ {skor.benar}/{skor.total}</span>
      </div>
      {tab === 'unsur' && <MejaUnsur catat={catat} />}
      {tab === 'ph' && <UjiPh catat={catat} />}
      {tab === 'reaksi' && <ReaksiSeru catat={catat} />}
      <Tombol varian="kedua" onClick={() => onSelesai(skor.benar, Math.max(skor.total, 1))} disabled={skor.total === 0}>
        🏁 Selesai praktikum
      </Tombol>
    </div>
  );
}

// ---------------------------------------------------------------- Meja Unsur
function MejaUnsur({ catat }: { catat: (ok: boolean) => void }) {
  const [atom, setAtom] = useState<Record<string, number>>({});
  const [misi, setMisi] = useState<Senyawa>(() => pilihAcak(SENYAWA));
  const [hasil, setHasil] = useState<{ s?: Senyawa; ok: boolean } | null>(null);
  const [bantuan, setBantuan] = useState(false);
  const isi = Object.entries(atom).filter(([, n]) => n > 0);

  const ubah = (s: string, d: number) => { setHasil(null); setAtom((a) => ({ ...a, [s]: Math.max(0, Math.min(6, (a[s] ?? 0) + d)) })); };
  function reaksikan() {
    const s = cariSenyawa(atom);
    const ok = s?.rumus === misi.rumus;
    setHasil({ s, ok });
    catat(ok);
  }
  function misiBaru() { setAtom({}); setHasil(null); setBantuan(false); setMisi(pilihAcak(SENYAWA.filter((s) => s.rumus !== misi.rumus))); }

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-2xl bg-gradient-to-r from-violet-600 to-ilmu-600 p-4 text-white shadow">
        <p className="text-sm font-bold uppercase opacity-80">🎯 Misi</p>
        <p className="text-xl font-extrabold">Buatlah {misi.nama} {misi.ikon}</p>
        {bantuan ? (
          <p className="mt-1 text-white/90">Petunjuk: {Object.entries(misi.atom).map(([s, n]) => `${n} atom ${s}`).join(' + ')} → {misi.rumus}</p>
        ) : (
          <button type="button" className="mt-1 text-sm underline opacity-90" onClick={() => setBantuan(true)}>💡 Lihat petunjuk</button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {UNSUR.map((u) => (
          <div key={u.simbol} className="flex flex-col items-center rounded-xl p-2 shadow-sm ring-1 ring-stone-200" style={{ background: u.warna }}>
            <span className="text-[10px] font-bold text-stone-600">{u.nomor} · {u.jenis}</span>
            <span className="text-2xl font-black text-stone-800">{u.simbol}</span>
            <span className="text-xs text-stone-700">{u.nama}</span>
            <div className="mt-1 flex items-center gap-1">
              <button type="button" aria-label={`Kurangi ${u.nama}`} onClick={() => ubah(u.simbol, -1)} className="size-7 rounded-full bg-white/80 font-black">−</button>
              <span className="w-4 text-center font-extrabold">{atom[u.simbol] ?? 0}</span>
              <button type="button" aria-label={`Tambah ${u.nama}`} onClick={() => ubah(u.simbol, 1)} className="size-7 rounded-full bg-white font-black shadow">+</button>
            </div>
          </div>
        ))}
      </div>

      {/* Tabung reaksi: atom-atom yang dipilih */}
      <div className="relative flex min-h-28 flex-wrap items-center justify-center gap-1 rounded-b-[3rem] rounded-t-xl border-4 border-t-0 border-sky-300 bg-gradient-to-b from-sky-50 to-sky-100 p-3">
        {isi.length === 0 && <span className="text-stone-400">Tambahkan atom ke tabung ⚗️</span>}
        {isi.flatMap(([s, n]) => Array.from({ length: n }, (_, i) => {
          const u = UNSUR.find((x) => x.simbol === s)!;
          return <span key={`${s}${i}`} className="grid size-10 place-items-center rounded-full text-sm font-black shadow animate-muncul" style={{ background: u.warna }}>{s}</span>;
        }))}
      </div>

      <div className="flex gap-2">
        <Tombol varian="sukses" className="flex-1" onClick={reaksikan} disabled={!isi.length || !!hasil}>⚡ Reaksikan!</Tombol>
        <Tombol varian="kedua" onClick={() => { setAtom({}); setHasil(null); }}>🧹</Tombol>
      </div>

      {hasil && (
        <div className={`rounded-2xl p-4 animate-masuk ${hasil.ok ? 'bg-emerald-50 ring-2 ring-emerald-300' : 'bg-amber-50 ring-2 ring-amber-300'}`}>
          {hasil.s ? (
            <>
              <p className="text-lg font-extrabold">{hasil.s.ikon} {hasil.s.rumus} — {hasil.s.nama}</p>
              <p className="text-stone-700">{hasil.s.info}</p>
              {hasil.s.bahaya && <p className="mt-1 text-sm font-bold text-rose-600">⚠️ {hasil.s.bahaya}</p>}
            </>
          ) : (
            <p className="text-stone-700">Susunan ini tidak ada dalam daftar senyawa lab kita. Coba hitung lagi jumlah atomnya!</p>
          )}
          <p className="mt-2 font-extrabold">{hasil.ok ? '🎉 Misi berhasil!' : `Belum tepat. Targetnya ${misi.nama}.`}</p>
          <Tombol className="mt-2" onClick={misiBaru}>Misi berikutnya ➜</Tombol>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Uji pH
function UjiPh({ catat }: { catat: (ok: boolean) => void }) {
  const [urutan] = useState(() => acak(LARUTAN));
  const [n, setN] = useState(0);
  const [tebak, setTebak] = useState<string | null>(null);
  const l = urutan[n % urutan.length];
  const sifat = sifatPh(l.ph);
  const warna = warnaIndikator(l.ph);

  function pilih(t: string) { if (tebak) return; setTebak(t); catat(t === sifat); }

  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="text-stone-600">Tebak sifatnya dulu, lalu celupkan kertas indikator universal!</p>
      <div className="flex items-end gap-6">
        <div className="flex flex-col items-center">
          <span className="text-6xl">{l.ikon}</span>
          <span className="font-extrabold">{l.nama}</span>
        </div>
        <div className="flex flex-col items-center">
          <div className={`h-28 w-6 rounded-sm border border-stone-300 transition-[background] duration-700 ${tebak ? '' : 'bg-orange-100'}`} style={tebak ? { background: `linear-gradient(to top, ${warna} 55%, #fff7ed 55%)` } : undefined} aria-label="Kertas indikator" />
          <span className="text-xs text-stone-500">kertas indikator</span>
        </div>
      </div>
      <div className="grid w-full grid-cols-3 gap-2">
        {['asam', 'netral', 'basa'].map((t) => (
          <button key={t} type="button" onClick={() => pilih(t)} disabled={!!tebak}
            className={`min-h-12 rounded-xl font-extrabold capitalize shadow ring-2 transition ${tebak ? (t === sifat ? 'bg-emerald-500 text-white ring-emerald-600' : t === tebak ? 'bg-rose-500 text-white ring-rose-600' : 'opacity-40 ring-stone-200') : 'bg-white ring-stone-200 hover:bg-ilmu-50'}`}>{t}</button>
        ))}
      </div>
      {/* Skala pH 0–14 */}
      <div className="w-full">
        <div className="flex h-5 overflow-hidden rounded-full">
          {Array.from({ length: 15 }, (_, i) => <div key={i} className="flex-1" style={{ background: warnaIndikator(i) }} />)}
        </div>
        <div className="flex justify-between text-xs text-stone-500"><span>0 asam</span><span>7 netral</span><span>14 basa</span></div>
        {tebak && <div className="relative h-4"><span className="absolute -translate-x-1/2 text-lg" style={{ left: `${(l.ph / 14) * 100}%` }}>▲</span></div>}
      </div>
      {tebak && (
        <div className="w-full rounded-2xl bg-stone-50 p-3 animate-masuk">
          <p className="text-lg font-extrabold">pH ± {String(l.ph).replace('.', ',')} → {sifat.toUpperCase()}</p>
          <p className="text-stone-600">{l.ket}</p>
          <Tombol className="mt-2" onClick={() => { setTebak(null); setN(n + 1); }}>Larutan berikutnya ➜</Tombol>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Reaksi Seru
function ReaksiSeru({ catat }: { catat: (ok: boolean) => void }) {
  const [urutan] = useState(() => acak(PERCOBAAN));
  const [n, setN] = useState(0);
  const [tebak, setTebak] = useState<number | null>(null);
  const [campur, setCampur] = useState(false);
  const p = urutan[n % urutan.length];
  const pilihan = useMemo(() => acak(p.pilihan.map((teks, i) => ({ teks, benar: i === 0 }))), [p]);

  function pilih(i: number) { if (tebak !== null) return; setTebak(i); catat(pilihan[i].benar); setTimeout(() => setCampur(true), 300); }
  function berikut() { setTebak(null); setCampur(false); setN(n + 1); }

  return (
    <div className="flex flex-col gap-3">
      <div className="text-center">
        <p className="text-lg font-extrabold">{p.judul}</p>
        <p className="text-stone-600">{p.ikon[0]} {p.bahan[0]} + {p.ikon[1]} {p.bahan[1]}</p>
      </div>
      {/* Gelas kimia beranimasi */}
      <div className="relative mx-auto h-44 w-36">
        <div className={`absolute inset-x-0 bottom-0 h-36 overflow-hidden rounded-b-3xl border-4 border-t-0 border-sky-300 ${p.efek === 'cahaya' && campur ? 'shadow-[0_0_60px_20px_white]' : ''}`}>
          <div className="absolute inset-x-0 bottom-0 h-3/4 transition-[background] duration-1000" style={{ background: campur ? p.warnaAkhir : p.warnaAwal }} />
          {campur && p.efek === 'gelembung' && Array.from({ length: 14 }, (_, i) => (
            <span key={i} className="absolute bottom-2 size-3 rounded-full bg-white/80 ring-1 ring-sky-200" style={{ left: `${(i * 37) % 90 + 5}%`, animation: `gelembung ${1 + (i % 4) * 0.3}s ease-out ${i * 0.12}s infinite` }} />
          ))}
          {campur && p.efek === 'panas' && <span className="absolute top-1 left-1/2 -translate-x-1/2 text-2xl animate-melayang">♨️</span>}
          {campur && p.efek === 'karat' && <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-3xl">🔩</span>}
        </div>
        {!campur && <span className="absolute -top-1 left-2 text-3xl animate-melayang">{p.ikon[1]}</span>}
      </div>
      {p.bahaya && <p className="rounded-xl bg-rose-50 p-2 text-sm font-bold text-rose-700">⚠️ {p.bahaya}</p>}
      <p className="text-center font-bold">{p.tanya}</p>
      <div className="grid gap-2">
        {pilihan.map((o, i) => (
          <button key={o.teks} type="button" onClick={() => pilih(i)} disabled={tebak !== null}
            className={`min-h-12 rounded-xl px-3 py-2 text-left font-bold shadow ring-2 transition ${tebak === null ? 'bg-white ring-stone-200 hover:bg-ilmu-50' : o.benar ? 'bg-emerald-500 text-white ring-emerald-600' : tebak === i ? 'bg-rose-500 text-white ring-rose-600' : 'opacity-40 ring-stone-200'}`}>{o.teks}</button>
        ))}
      </div>
      {campur && (
        <div className="rounded-2xl bg-stone-50 p-3 animate-masuk">
          <p className="text-stone-700">{p.hasil}</p>
          {p.persamaan && <p className="mt-1 rounded-lg bg-white px-2 py-1 font-mono text-sm text-ilmu-800">{p.persamaan}</p>}
          <Tombol className="mt-2" onClick={berikut}>Percobaan berikutnya ➜</Tombol>
        </div>
      )}
    </div>
  );
}
