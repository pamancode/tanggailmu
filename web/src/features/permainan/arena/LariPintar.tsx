// 🏃 Lari Pintar: berlari di jalan tiga jalur. Gerbang jawaban datang dari depan,
// pindah ke jalur dengan jawaban yang benar. Kumpulkan bintang di sepanjang jalan.
// Tema mengikuti jenjang: kebun (anak), kota senja (remaja), kota malam (dewasa).
import { useEffect, useRef, useState } from 'react';
import type { BankSoal, ResepSoal } from '@/features/katalog/tipe';
import { bacaRekor, simpanRekor, soalGameAcak, type SoalGame } from '../soalGame';
import { bunyi, gambarPartikel, kotakBulat, ringkasSoal, semburkan, teksDalamKotak, useKanvas, WARNA_PILIHAN, type Partikel } from './alat';
import { KotakSoal, LayarAkhir, LayarMulai, PapanSkor, PesanArena } from './Bingkai';

export type TemaLari = 'kebun' | 'kota' | 'malam';

interface Props {
  idRekor: string;
  resep: ResepSoal[];
  bank?: BankSoal;
  tema?: TemaLari;
  onSelesai: (benar: number, total: number) => void;
}

const TEMA = {
  kebun: {
    judul: 'Lari di Kebun',
    langit: ['#38bdf8', '#bae6fd'],
    tanah: ['#4ade80', '#16a34a'],
    jalan: '#a16207',
    garis: '#fde68a',
    hiasan: ['🌳', '🌻', '🌳', '🌷', '🌲'],
    matahari: '#fde047',
    bukit: '#86efac',
    cepatAwal: 13,
    tambah: 0.9,
    maks: 26,
    pilihan: 3,
    latarMulai: 'bg-gradient-to-b from-sky-400 to-emerald-500',
  },
  kota: {
    judul: 'Lari di Kota',
    langit: ['#f97316', '#fde68a'],
    tanah: ['#a8a29e', '#57534e'],
    jalan: '#334155',
    garis: '#f8fafc',
    hiasan: ['🏢', '🏬', '🌳', '🏪', '🏫'],
    matahari: '#fef08a',
    bukit: '#c2410c',
    cepatAwal: 16,
    tambah: 1.2,
    maks: 32,
    pilihan: 3,
    latarMulai: 'bg-gradient-to-b from-orange-400 to-rose-500',
  },
  malam: {
    judul: 'Lari Malam',
    langit: ['#0f172a', '#4338ca'],
    tanah: ['#1e293b', '#020617'],
    jalan: '#1f2937',
    garis: '#22d3ee',
    hiasan: ['🏙️', '💡', '🏢', '🌃', '🏬'],
    matahari: '#f8fafc',
    bukit: '#312e81',
    cepatAwal: 18,
    tambah: 1.4,
    maks: 36,
    pilihan: 3,
    latarMulai: 'bg-gradient-to-b from-slate-900 to-indigo-700',
  },
} as const;

const Z_PEMAIN = 2.2;
const Z_JAUH = 95;
const LAJUR_UNTUK: Record<number, number[]> = { 2: [0, 2], 3: [0, 1, 2] };

interface Benda {
  z: number;
  lajur: number;
  jenis: 'bintang' | 'hiasan';
  ikon?: string;
  sisi?: number;
  ambil?: boolean;
}

export function LariPintar({ idRekor, resep, bank, tema = 'kebun', onSelesai }: Props) {
  const t = TEMA[tema];
  const sudah = useRef(new Set<string>());
  const rekor = useRef(bacaRekor(idRekor));
  const [mulai, setMulai] = useState(false);
  const [soal, setSoal] = useState<SoalGame | null>(null);
  const [pesan, setPesan] = useState<{ ok: boolean; teks: string } | null>(null);
  const [nyawa, setNyawa] = useState(3);
  const [benar, setBenar] = useState(0);
  const [bintang, setBintang] = useState(0);
  const [kosong, setKosong] = useState(false);
  const total = useRef(0);
  const wadah = useRef<HTMLDivElement>(null);
  // Saat mulai, geser layar agar soal + arena pas terlihat (penting di HP).
  useEffect(() => {
    if (mulai) wadah.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [mulai]);
  const level = 1 + Math.floor(benar / 4);
  const selesai = nyawa <= 0;

  // Semua keadaan permainan untuk putaran animasi (tidak memicu render React).
  const g = useRef({
    lajur: 1,
    x: 1,
    cepat: t.cepatAwal as number,
    jarak: 0,
    lari: 0,
    gerbang: null as null | { z: number; soal: SoalGame; dicek: boolean },
    jeda: 0.8,
    benda: [] as Benda[],
    partikel: [] as Partikel[],
    getar: 0,
    kilat: 0,
    nyawa: 3,
    hias: 0,
  });

  function soalBerikut() {
    const mentah = soalGameAcak(resep, bank, sudah.current);
    if (!mentah) {
      setKosong(true);
      return;
    }
    const s = ringkasSoal(mentah, t.pilihan);
    setSoal(s);
    setPesan(null);
    // Gerbang mulai lebih jauh untuk soal yang panjang, agar sempat dibaca.
    g.current.gerbang = { z: Z_JAUH + Math.min(70, s.tanya.length * 0.7), soal: s, dicek: false };
    // Taburkan bintang di depan.
    for (let z = 18; z < 75; z += 9 + Math.random() * 8) g.current.benda.push({ z, lajur: Math.floor(Math.random() * 3), jenis: 'bintang' });
  }

  function pindah(arah: number) {
    const s = g.current;
    if (s.nyawa <= 0) return;
    const baru = Math.max(0, Math.min(2, s.lajur + arah));
    if (baru !== s.lajur) {
      s.lajur = baru;
      bunyi('pindah');
    }
  }

  // Keyboard
  useEffect(() => {
    if (!mulai) return;
    const tekan = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) {
        e.preventDefault();
        pindah(-1);
      } else if (['ArrowRight', 'd', 'D'].includes(e.key)) {
        e.preventDefault();
        pindah(1);
      }
    };
    window.addEventListener('keydown', tekan);
    return () => window.removeEventListener('keydown', tekan);
  }, [mulai]);

  useEffect(() => {
    if (!selesai) return;
    simpanRekor(idRekor, benar);
    const id = setTimeout(() => onSelesai(benar, Math.max(total.current, 1)), 1800);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selesai]);

  const kanvas = useKanvas((ctx, w, h, dt) => {
    const s = g.current;
    const hidup = s.nyawa > 0;
    if (hidup) {
      s.jarak += s.cepat * dt;
      s.lari += dt * (s.cepat / 8);
    }
    s.x += (s.lajur - s.x) * Math.min(1, dt * 14);
    s.getar = Math.max(0, s.getar - dt);
    s.kilat = Math.max(0, s.kilat - dt);

    // Soal berikutnya setelah jeda singkat
    if (!s.gerbang && hidup) {
      s.jeda -= dt;
      if (s.jeda <= 0) {
        s.jeda = 0.7;
        soalBerikut();
      }
    }

    // Hiasan pinggir jalan
    s.hias -= s.cepat * dt;
    if (s.hias <= 0) {
      s.hias = 5 + Math.random() * 4;
      for (const sisi of [-1, 1]) s.benda.push({ z: Z_JAUH, lajur: 0, jenis: 'hiasan', sisi, ikon: t.hiasan[Math.floor(Math.random() * t.hiasan.length)] });
    }

    // ---- Proyeksi 3D sederhana ----
    const cakrawala = h * 0.3;
    const cx = w / 2;
    const skala = (z: number) => 1 / (1 + z * 0.085);
    const yDari = (z: number) => cakrawala + (h * 1.02 - cakrawala) * skala(z);
    const lebarJalan = (z: number) => w * 0.46 * skala(z);
    const xLajur = (lajur: number, z: number) => cx + (lajur - 1) * lebarJalan(z) * 0.66;

    ctx.save();
    if (s.getar > 0) ctx.translate((Math.random() - 0.5) * 12 * s.getar * 3, (Math.random() - 0.5) * 8 * s.getar * 3);

    // Langit
    const langit = ctx.createLinearGradient(0, 0, 0, cakrawala);
    langit.addColorStop(0, t.langit[0]);
    langit.addColorStop(1, t.langit[1]);
    ctx.fillStyle = langit;
    ctx.fillRect(-20, -20, w + 40, cakrawala + 22);
    if (tema === 'malam') {
      ctx.fillStyle = '#fff';
      for (let i = 0; i < 40; i++) {
        const bx = (i * 97.3) % w;
        const by = (i * 53.7) % (cakrawala * 0.9);
        ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(s.jarak * 0.02 + i));
        ctx.fillRect(bx, by, 2, 2);
      }
      ctx.globalAlpha = 1;
    }
    // Matahari / bulan
    ctx.fillStyle = t.matahari;
    ctx.beginPath();
    ctx.arc(w * 0.8, cakrawala * 0.45, Math.min(w, h) * 0.06, 0, Math.PI * 2);
    ctx.fill();
    // Bukit jauh (bergeser pelan)
    ctx.fillStyle = t.bukit;
    ctx.beginPath();
    ctx.moveTo(0, cakrawala);
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, cakrawala - 18 - 14 * Math.sin((x + s.jarak * 0.6) * 0.012) - 8 * Math.sin((x + s.jarak) * 0.031));
    ctx.lineTo(w, cakrawala);
    ctx.fill();

    // Tanah
    const tanah = ctx.createLinearGradient(0, cakrawala, 0, h);
    tanah.addColorStop(0, t.tanah[0]);
    tanah.addColorStop(1, t.tanah[1]);
    ctx.fillStyle = tanah;
    ctx.fillRect(-20, cakrawala, w + 40, h - cakrawala + 20);

    // Jalan
    ctx.fillStyle = t.jalan;
    ctx.beginPath();
    ctx.moveTo(cx - lebarJalan(Z_JAUH), yDari(Z_JAUH));
    ctx.lineTo(cx + lebarJalan(Z_JAUH), yDari(Z_JAUH));
    ctx.lineTo(cx + lebarJalan(-2), yDari(-2));
    ctx.lineTo(cx - lebarJalan(-2), yDari(-2));
    ctx.fill();
    // Garis tepi + garis putus-putus jalur
    ctx.fillStyle = t.garis;
    const geser = s.jarak % 6;
    for (let z = -geser; z < Z_JAUH; z += 6) {
      const z1 = Math.max(-2, z);
      const z2 = z + 3;
      for (const b of [-0.33, 0.33]) {
        const a1 = lebarJalan(z1) * b * 2;
        const a2 = lebarJalan(z2) * b * 2;
        const t1 = Math.max(1, 6 * skala(z1));
        const t2 = Math.max(1, 6 * skala(z2));
        ctx.beginPath();
        ctx.moveTo(cx + a1 - t1, yDari(z1));
        ctx.lineTo(cx + a1 + t1, yDari(z1));
        ctx.lineTo(cx + a2 + t2, yDari(z2));
        ctx.lineTo(cx + a2 - t2, yDari(z2));
        ctx.fill();
      }
    }
    if (tema === 'malam') {
      ctx.shadowColor = t.garis;
      ctx.shadowBlur = 12;
    }
    ctx.strokeStyle = t.garis;
    ctx.lineWidth = 3;
    for (const sisi of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + sisi * lebarJalan(Z_JAUH), yDari(Z_JAUH));
      ctx.lineTo(cx + sisi * lebarJalan(-2), yDari(-2));
      ctx.stroke();
    }
    ctx.shadowBlur = 0;

    // ---- Benda bergerak ----
    for (const b of s.benda) if (hidup) b.z -= s.cepat * dt;
    if (s.gerbang && hidup) s.gerbang.z -= s.cepat * dt;
    s.benda = s.benda.filter((b) => b.z > -3 && !b.ambil);

    // Ambil bintang
    for (const b of s.benda) {
      if (b.jenis === 'bintang' && !b.ambil && b.z < Z_PEMAIN + 0.8 && b.z > Z_PEMAIN - 1.2 && b.lajur === s.lajur) {
        b.ambil = true;
        bunyi('koin');
        setBintang((n) => n + 1);
        s.partikel.push({ x: xLajur(s.lajur, Z_PEMAIN), y: yDari(Z_PEMAIN) - h * 0.2, vx: 0, vy: -60, umur: 0.8, warna: '#facc15', ukuran: 26, teks: '+1 ⭐' });
      }
    }

    // Periksa gerbang
    const gb = s.gerbang;
    if (gb && !gb.dicek && gb.z <= Z_PEMAIN) {
      gb.dicek = true;
      const peta = LAJUR_UNTUK[gb.soal.pilihan.length] ?? [0, 1, 2];
      const dipilih = peta.indexOf(s.lajur);
      const ok = dipilih === gb.soal.jawaban;
      total.current += 1;
      const px = xLajur(s.lajur, Z_PEMAIN);
      const py = yDari(Z_PEMAIN) - h * 0.15;
      if (ok) {
        bunyi('benar');
        setBenar((n) => n + 1);
        s.cepat = Math.min(t.maks, s.cepat + t.tambah);
        semburkan(s.partikel, px, py, ['#22c55e', '#facc15', '#38bdf8', '#f472b6'], 26);
        setPesan({ ok: true, teks: 'Benar! Hebat! 🎉' });
      } else {
        bunyi('salah');
        s.nyawa -= 1;
        setNyawa(s.nyawa);
        s.getar = 0.35;
        s.kilat = 0.35;
        setPesan({ ok: false, teks: `Jawabannya: ${gb.soal.pilihan[gb.soal.jawaban]}` });
      }
    }
    if (gb && gb.z < -4) {
      s.gerbang = null;
      s.jeda = s.nyawa > 0 ? 0.9 : 99;
    }

    // Gambar dari yang terjauh
    const urut: { z: number; gambar: () => void }[] = [];
    for (const b of s.benda) {
      if (b.z > Z_JAUH || b.z < -1.5) continue;
      const sk = skala(b.z);
      if (b.jenis === 'hiasan') {
        urut.push({
          z: b.z,
          gambar: () => {
            ctx.font = `${Math.max(8, 120 * sk)}px system-ui`;
            ctx.textAlign = 'center';
            ctx.fillText(b.ikon!, cx + b.sisi! * lebarJalan(b.z) * 1.45, yDari(b.z));
          },
        });
      } else {
        urut.push({
          z: b.z,
          gambar: () => {
            const naik = Math.sin(s.lari * 6 + b.z) * 6 * sk;
            ctx.font = `${Math.max(6, 60 * sk)}px system-ui`;
            ctx.textAlign = 'center';
            ctx.fillText('⭐', xLajur(b.lajur, b.z), yDari(b.z) - 30 * sk + naik);
          },
        });
      }
    }
    if (gb && gb.z < Z_JAUH + 80 && gb.z > -3) {
      urut.push({
        // Saat gerbang sudah dekat, gambar SETELAH pemain agar tulisan jawaban tidak tertutup badan pelari.
        z: gb.z < Z_PEMAIN + 12 ? Z_PEMAIN - 1 : gb.z,
        gambar: () => {
          const z = Math.max(0, Math.min(Z_JAUH, gb.z));
          const sk = skala(z);
          const peta = LAJUR_UNTUK[gb.soal.pilihan.length] ?? [0, 1, 2];
          const lp = lebarJalan(z) * 0.6;
          const tp = lp * 0.62;
          const yb = yDari(z);
          ctx.globalAlpha = gb.z > Z_JAUH ? Math.max(0, 1 - (gb.z - Z_JAUH) / 60) : 1;
          for (let lj = 0; lj < 3; lj++) {
            const x = xLajur(lj, z);
            const i = peta.indexOf(lj);
            if (i < 0) {
              ctx.font = `${Math.max(8, 110 * sk)}px system-ui`;
              ctx.textAlign = 'center';
              ctx.fillText('🪨', x, yb);
              continue;
            }
            const tiang = tp * 0.9;
            ctx.fillStyle = '#e7e5e4';
            ctx.fillRect(x - lp / 2 + 2 * sk, yb - tiang - tp, 5 * sk + 1, tiang + tp);
            ctx.fillRect(x + lp / 2 - 7 * sk - 1, yb - tiang - tp, 5 * sk + 1, tiang + tp);
            const terang = gb.dicek && i === gb.soal.jawaban;
            ctx.fillStyle = terang ? '#22c55e' : WARNA_PILIHAN[i % WARNA_PILIHAN.length];
            ctx.shadowColor = 'rgba(0,0,0,.35)';
            ctx.shadowBlur = 10 * sk;
            kotakBulat(ctx, x - lp / 2, yb - tiang - tp, lp, tp, 12 * sk);
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.strokeStyle = 'rgba(255,255,255,.85)';
            ctx.lineWidth = Math.max(1, 3 * sk);
            ctx.stroke();
            if (lp > 24) teksDalamKotak(ctx, gb.soal.pilihan[i], x, yb - tiang - tp / 2, lp * 0.86, tp * 0.8);
          }
          ctx.globalAlpha = 1;
        },
      });
    }
    // Pemain (dilihat dari belakang)
    urut.push({ z: Z_PEMAIN, gambar: () => gambarPelari(ctx, xLajur(s.x, Z_PEMAIN), yDari(Z_PEMAIN), Math.min(w, h) * 0.075, hidup ? s.lari : 0, tema) });
    urut.sort((a, b) => b.z - a.z).forEach((u) => u.gambar());

    gambarPartikel(ctx, s.partikel, dt);
    ctx.restore();

    if (s.kilat > 0) {
      ctx.fillStyle = `rgba(244,63,94,${s.kilat})`;
      ctx.fillRect(0, 0, w, h);
    }
  }, mulai && !kosong);

  // Geser jari / ketuk kiri-kanan
  const awalSentuh = useRef<number | null>(null);

  if (kosong)
    return <p className="py-10 text-center text-lg text-stone-600">Belum ada soal untuk permainan ini. Coba permainan lain, ya!</p>;

  if (!mulai)
    return (
      <LayarMulai
        ikon={tema === 'kebun' ? '🏃' : tema === 'kota' ? '🏃‍♀️' : '🌃'}
        judul={t.judul}
        latar={t.latarMulai}
        rekor={rekor.current}
        cara={[
          'Baca soal di atas layar.',
          <>
            Pindah jalur dengan <b>geser jari</b>, ketuk sisi kiri/kanan, atau tombol <b>◀ ▶</b>.
          </>,
          'Lewati gerbang dengan jawaban yang benar. Ambil bintangnya juga!',
        ]}
        onMulai={() => {
          bunyi('lompat');
          setMulai(true);
        }}
      />
    );

  if (selesai) return <LayarAkhir benar={benar} rekorLama={rekor.current} bintang={bintang} level={level} />;

  return (
    <div ref={wadah} className="flex scroll-mt-20 flex-col gap-2 sm:gap-3">
      <PapanSkor nyawa={nyawa} level={level} benar={benar} bintang={bintang} />
      <KotakSoal soal={soal} />
      <div className="relative">
      <canvas
        ref={kanvas}
        className="h-[44dvh] min-h-64 sm:h-[min(62dvh,34rem)] w-full touch-none rounded-3xl shadow-inner select-none"
        onPointerDown={(e) => (awalSentuh.current = e.clientX)}
        onPointerUp={(e) => {
          const awal = awalSentuh.current;
          awalSentuh.current = null;
          if (awal === null) return;
          const dx = e.clientX - awal;
          if (Math.abs(dx) > 25) pindah(dx > 0 ? 1 : -1);
          else {
            const r = (e.target as HTMLCanvasElement).getBoundingClientRect();
            pindah(e.clientX - r.left < r.width / 2 ? -1 : 1);
          }
        }}
        aria-label="Arena lari. Geser kiri atau kanan untuk pindah jalur."
      />
        <PesanArena pesan={pesan} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={() => pindah(-1)} className="h-14 rounded-2xl bg-ilmu-500 text-3xl font-black text-white shadow-[0_5px_0_#0a46a0] active:translate-y-1 active:shadow-none" aria-label="Pindah ke kiri">
          ◀
        </button>
        <button type="button" onClick={() => pindah(1)} className="h-14 rounded-2xl bg-ilmu-500 text-3xl font-black text-white shadow-[0_5px_0_#0a46a0] active:translate-y-1 active:shadow-none" aria-label="Pindah ke kanan">
          ▶
        </button>
      </div>
    </div>
  );
}

/** Anak berlari dilihat dari belakang: kepala, ransel, tangan & kaki yang berayun. */
function gambarPelari(ctx: CanvasRenderingContext2D, x: number, y: number, u: number, lari: number, tema: TemaLari) {
  const ayun = Math.sin(lari * 11);
  const pantul = Math.abs(Math.sin(lari * 11)) * u * 0.12;
  const baju = tema === 'kebun' ? '#ef4444' : tema === 'kota' ? '#2563eb' : '#a855f7';
  ctx.save();
  ctx.translate(x, y - pantul);
  // bayangan
  ctx.fillStyle = 'rgba(0,0,0,.25)';
  ctx.beginPath();
  ctx.ellipse(0, pantul + u * 0.05, u * 0.75, u * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
  // kaki
  ctx.fillStyle = '#1e3a8a';
  for (const s of [-1, 1]) {
    const naik = Math.max(0, s * ayun) * u * 0.35;
    kotakBulat(ctx, s * u * 0.28 - u * 0.15, -u * 0.9 - naik * 0.2, u * 0.3, u * 0.9 - naik, u * 0.12);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    kotakBulat(ctx, s * u * 0.28 - u * 0.19, -u * 0.12 - naik, u * 0.38, u * 0.2, u * 0.08);
    ctx.fill();
    ctx.fillStyle = '#1e3a8a';
  }
  // tangan
  ctx.strokeStyle = '#f5c99b';
  ctx.lineWidth = u * 0.2;
  ctx.lineCap = 'round';
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(s * u * 0.5, -u * 1.65);
    ctx.lineTo(s * u * 0.72, -u * 1.15 - s * ayun * u * 0.3);
    ctx.stroke();
  }
  // badan
  ctx.fillStyle = baju;
  kotakBulat(ctx, -u * 0.55, -u * 1.85, u * 1.1, u * 1.05, u * 0.3);
  ctx.fill();
  // ransel
  ctx.fillStyle = '#f59e0b';
  kotakBulat(ctx, -u * 0.38, -u * 1.75, u * 0.76, u * 0.75, u * 0.2);
  ctx.fill();
  ctx.fillStyle = '#fbbf24';
  kotakBulat(ctx, -u * 0.26, -u * 1.35, u * 0.52, u * 0.25, u * 0.08);
  ctx.fill();
  // kepala + rambut
  ctx.fillStyle = '#f5c99b';
  ctx.beginPath();
  ctx.arc(0, -u * 2.2, u * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3f2a1d';
  ctx.beginPath();
  ctx.arc(0, -u * 2.26, u * 0.44, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -u * 2.2, u * 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
