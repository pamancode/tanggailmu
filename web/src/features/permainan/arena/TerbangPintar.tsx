// ✈️ Pesawat Kertas (anak) / 🚀 Roket Angkasa (remaja & dewasa):
// ketuk untuk terbang naik, lalu lewati celah yang berisi jawaban benar.
// Ramah anak: menyentuh langit atau tanah tidak mengurangi nyawa.
import { useEffect, useRef, useState } from 'react';
import type { BankSoal, ResepSoal } from '@/features/katalog/tipe';
import { bacaRekor, simpanRekor, soalGameAcak, type SoalGame } from '../soalGame';
import { bunyi, gambarPartikel, kotakBulat, ringkasSoal, semburkan, teksDalamKotak, useKanvas, WARNA_PILIHAN, type Partikel } from './alat';
import { KotakSoal, LayarAkhir, LayarMulai, PapanSkor, PesanArena } from './Bingkai';

export type TemaTerbang = 'pesawat' | 'roket' | 'roket-cepat';

interface Props {
  idRekor: string;
  resep: ResepSoal[];
  bank?: BankSoal;
  tema?: TemaTerbang;
  onSelesai: (benar: number, total: number) => void;
}

const TEMA = {
  pesawat: { judul: 'Pesawat Kertas', ikon: '✈️', detikAwal: 7, detikMin: 4.2, pilihan: 2, latarMulai: 'bg-gradient-to-b from-sky-400 to-sky-200 text-sky-950' },
  roket: { judul: 'Roket Angkasa', ikon: '🚀', detikAwal: 6.2, detikMin: 3.6, pilihan: 3, latarMulai: 'bg-gradient-to-b from-indigo-950 to-violet-700' },
  'roket-cepat': { judul: 'Roket Angkasa', ikon: '🚀', detikAwal: 5.4, detikMin: 3.1, pilihan: 3, latarMulai: 'bg-gradient-to-b from-slate-950 to-fuchsia-800' },
} as const;

interface Gerbang {
  x: number;
  soal: SoalGame;
  dicek: boolean;
  hasil?: number; // celah yang dilewati
}

export function TerbangPintar({ idRekor, resep, bank, tema = 'pesawat', onSelesai }: Props) {
  const t = TEMA[tema];
  const angkasa = tema !== 'pesawat';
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

  const g = useRef({
    y: -1, // -1 = belum diatur (diisi saat frame pertama)
    vy: 0,
    siap: 1.4, // detik melayang sebelum gravitasi mulai
    gerbang: null as Gerbang | null,
    jeda: 0.3,
    detik: t.detikAwal as number,
    waktu: 0,
    bintang: [] as { x: number; y: number; ambil?: boolean }[],
    awan: [] as { x: number; y: number; s: number; v: number }[],
    jejak: [] as { x: number; y: number; umur: number }[],
    partikel: [] as Partikel[],
    getar: 0,
    kilat: 0,
    nyawa: 3,
  });

  function soalBerikut(w: number) {
    const mentah = soalGameAcak(resep, bank, sudah.current);
    if (!mentah) {
      setKosong(true);
      return;
    }
    const s = ringkasSoal(mentah, t.pilihan);
    setSoal(s);
    setPesan(null);
    // Soal panjang: gerbang muncul sedikit lebih jauh agar sempat dibaca.
    g.current.gerbang = { x: w + 60 + Math.min(w * 0.6, s.tanya.length * 3), soal: s, dicek: false };
  }

  function kepak() {
    const s = g.current;
    if (s.nyawa <= 0) return;
    s.siap = 0;
    s.vy = -1;
    bunyi('lompat');
  }

  useEffect(() => {
    if (!mulai) return;
    const tekan = (e: KeyboardEvent) => {
      if ([' ', 'ArrowUp', 'w', 'W', 'Enter'].includes(e.key)) {
        e.preventDefault();
        kepak();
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
    const lantai = h * (angkasa ? 0.97 : 0.9);
    const atap = h * 0.03;
    const px = w * 0.22;
    const u = Math.min(w, h) * 0.06; // ukuran pesawat
    const kecepatan = (w * 0.8) / s.detik; // px per detik
    s.waktu += dt;
    s.getar = Math.max(0, s.getar - dt);
    s.kilat = Math.max(0, s.kilat - dt);
    if (s.y < 0) s.y = h * 0.45;

    // Fisika: vy = -1 berarti baru saja dikepak → ubah ke kecepatan sesuai tinggi layar
    if (s.vy === -1) s.vy = -h * 0.62;
    if (hidup && s.siap <= 0) {
      s.vy += h * 1.45 * dt;
      s.y += s.vy * dt;
    } else if (hidup) {
      s.siap -= dt;
      s.y = h * 0.45 + Math.sin(s.waktu * 3) * 8;
    }
    if (s.y > lantai - u * 0.4) {
      s.y = lantai - u * 0.4;
      s.vy = -h * 0.35; // memantul ringan, tanpa hukuman
    }
    if (s.y < atap + u * 0.4) {
      s.y = atap + u * 0.4;
      s.vy = Math.abs(s.vy) * 0.3;
    }

    // Soal berikutnya
    if (!s.gerbang && hidup) {
      s.jeda -= dt;
      if (s.jeda <= 0) {
        s.jeda = 0.5;
        soalBerikut(w);
        // Bintang bonus ditaruh SETELAH gerbang, supaya tidak pernah menutupi papan jawaban.
        const gx = (g.current.gerbang as Gerbang | null)?.x ?? w; // baru saja dibuat oleh soalBerikut
        for (let i = 1; i <= 3; i++) s.bintang.push({ x: gx + Math.max(56, w * 0.11) + i * w * 0.17, y: h * (0.2 + Math.random() * 0.6) });
      }
    }

    // ---- Latar ----
    ctx.save();
    if (s.getar > 0) ctx.translate((Math.random() - 0.5) * 30 * s.getar, (Math.random() - 0.5) * 20 * s.getar);
    const langit = ctx.createLinearGradient(0, 0, 0, h);
    if (angkasa) {
      langit.addColorStop(0, tema === 'roket' ? '#1e1b4b' : '#020617');
      langit.addColorStop(1, tema === 'roket' ? '#6d28d9' : '#86198f');
    } else {
      const senja = Math.min(1, (level - 1) / 6); // makin tinggi level, langit makin sore
      langit.addColorStop(0, senja > 0.5 ? '#fb923c' : '#38bdf8');
      langit.addColorStop(1, senja > 0.5 ? '#fde68a' : '#e0f2fe');
    }
    ctx.fillStyle = langit;
    ctx.fillRect(-30, -30, w + 60, h + 60);

    if (angkasa) {
      // Bintang latar berkelip + planet
      for (let i = 0; i < 70; i++) {
        const bx = (((i * 131.7 - s.waktu * (10 + (i % 3) * 18)) % w) + w) % w;
        const by = (i * 71.3) % h;
        ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(s.waktu * 2 + i));
        ctx.fillStyle = '#fff';
        ctx.fillRect(bx, by, i % 5 === 0 ? 3 : 1.5, i % 5 === 0 ? 3 : 1.5);
      }
      ctx.globalAlpha = 1;
      const plx = w * 0.8 - ((s.waktu * 6) % (w * 1.4));
      const pg = ctx.createRadialGradient(plx - 20, h * 0.25 - 20, 5, plx, h * 0.25, h * 0.12);
      pg.addColorStop(0, '#fbbf24');
      pg.addColorStop(1, '#c2410c');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(plx, h * 0.25, h * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(253,224,71,.6)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(plx, h * 0.25, h * 0.19, h * 0.04, -0.3, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Matahari, gunung, awan
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 0.18, h * 0.07, 0, Math.PI * 2);
      ctx.fill();
      for (const [warna, laju, tinggi] of [
        ['#93c5fd', 8, 0.25],
        ['#60a5fa', 20, 0.16],
      ] as const) {
        ctx.fillStyle = warna;
        ctx.beginPath();
        ctx.moveTo(0, lantai);
        for (let x = 0; x <= w; x += 10) ctx.lineTo(x, lantai - h * tinggi * (0.6 + 0.4 * Math.sin((x + s.waktu * laju) * 0.01)));
        ctx.lineTo(w, lantai);
        ctx.fill();
      }
      while (s.awan.length < 5) s.awan.push({ x: w + Math.random() * w, y: h * (0.08 + Math.random() * 0.5), s: 0.6 + Math.random() * 0.8, v: 15 + Math.random() * 25 });
      for (const a of s.awan) {
        a.x -= a.v * dt;
        if (a.x < -120) a.x = w + 80;
        awan(ctx, a.x, a.y, 40 * a.s, 'rgba(255,255,255,.85)');
      }
      // tanah
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(-30, lantai, w + 60, h - lantai + 30);
      ctx.fillStyle = '#16a34a';
      for (let x = -((s.waktu * kecepatan) % 40); x < w; x += 40) ctx.fillRect(x, lantai, 20, 6);
    }

    // ---- Bintang bonus ----
    for (const b of s.bintang) {
      if (hidup) b.x -= kecepatan * dt;
      if (!b.ambil && Math.hypot(b.x - px, b.y - s.y) < u * 0.9) {
        b.ambil = true;
        bunyi('koin');
        setBintang((x) => x + 1);
        s.partikel.push({ x: b.x, y: b.y - 10, vx: 0, vy: -50, umur: 0.8, warna: '#facc15', ukuran: 24, teks: '+1 ⭐' });
      }
      if (!b.ambil) {
        ctx.font = `${u * 0.9}px system-ui`;
        ctx.textAlign = 'center';
        ctx.fillText('⭐', b.x, b.y + Math.sin(s.waktu * 5 + b.x) * 5 + u * 0.3);
      }
    }
    s.bintang = s.bintang.filter((b) => b.x > -40 && !b.ambil);

    // ---- Gerbang jawaban ----
    const gb = s.gerbang;
    if (gb) {
      if (hidup) gb.x -= kecepatan * dt;
      const n = gb.soal.pilihan.length;
      const lebar = Math.max(56, w * 0.11);
      const tinggiArea = lantai - atap;
      const pita = tinggiArea / n;
      const tebal = pita * (n === 2 ? 0.38 : 0.34);
      const celah = (i: number) => {
        const atas = atap + i * pita + (i === 0 ? tebal * 0.5 : tebal / 2);
        const bawah = atap + (i + 1) * pita - (i === n - 1 ? tebal * 0.5 : tebal / 2);
        return [atas, bawah] as const;
      };
      // dinding
      const dinding: [number, number][] = [[atap - 40, celah(0)[0]]];
      for (let i = 0; i < n - 1; i++) dinding.push([celah(i)[1], celah(i + 1)[0]]);
      dinding.push([celah(n - 1)[1], lantai + 40]);
      for (const [a, b] of dinding) {
        if (angkasa) batuan(ctx, gb.x - lebar / 2, a, lebar, b - a, s.waktu);
        else {
          ctx.fillStyle = '#ffffff';
          kotakBulat(ctx, gb.x - lebar / 2, a, lebar, b - a, lebar / 2);
          ctx.fill();
          for (let yy = a + lebar * 0.3; yy < b; yy += lebar * 0.55) awan(ctx, gb.x, yy, lebar * 0.42, '#ffffff');
          ctx.strokeStyle = '#bfdbfe';
          ctx.lineWidth = 3;
          kotakBulat(ctx, gb.x - lebar / 2, a, lebar, b - a, lebar / 2);
          ctx.stroke();
        }
      }
      // papan jawaban di setiap celah
      for (let i = 0; i < n; i++) {
        const [a, b] = celah(i);
        const pw = Math.min(w * 0.4, 230);
        const ph = Math.min(b - a - 10, 70);
        const terang = gb.dicek && i === gb.soal.jawaban;
        const salahDilewati = gb.dicek && gb.hasil === i && i !== gb.soal.jawaban;
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = terang ? '#22c55e' : salahDilewati ? '#64748b' : WARNA_PILIHAN[i % WARNA_PILIHAN.length];
        kotakBulat(ctx, gb.x - pw / 2, (a + b) / 2 - ph / 2, pw, ph, 14);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(255,255,255,.9)';
        ctx.lineWidth = 3;
        ctx.stroke();
        teksDalamKotak(ctx, gb.soal.pilihan[i], gb.x, (a + b) / 2, pw * 0.88, ph * 0.8);
      }
      // Periksa saat pesawat melewati tengah gerbang
      if (!gb.dicek && gb.x <= px) {
        gb.dicek = true;
        let masuk = -1;
        for (let i = 0; i < n; i++) {
          const [a, b] = celah(i);
          if (s.y >= a && s.y <= b) masuk = i;
        }
        gb.hasil = masuk;
        total.current += 1;
        if (masuk === gb.soal.jawaban) {
          bunyi('benar');
          setBenar((x) => x + 1);
          s.detik = Math.max(t.detikMin, s.detik - 0.3);
          semburkan(s.partikel, px, s.y, ['#22c55e', '#facc15', '#38bdf8', '#f472b6'], 28);
          setPesan({ ok: true, teks: 'Benar! Terbang terus! 🎉' });
        } else {
          bunyi('salah');
          s.nyawa -= 1;
          setNyawa(s.nyawa);
          s.getar = 0.35;
          s.kilat = 0.3;
          setPesan({ ok: false, teks: `${masuk < 0 ? 'Menabrak! ' : ''}Jawabannya: ${gb.soal.pilihan[gb.soal.jawaban]}` });
        }
      }
      if (gb.x < -lebar - w * 0.2) {
        s.gerbang = null;
        s.jeda = s.nyawa > 0 ? 0.4 : 99;
      }
    }

    // ---- Jejak & pesawat ----
    if (hidup) s.jejak.push({ x: px - u * 0.6, y: s.y, umur: 0.5 });
    for (const j of s.jejak) {
      j.umur -= dt;
      j.x -= kecepatan * dt;
      ctx.globalAlpha = Math.max(0, j.umur * 1.6);
      ctx.fillStyle = angkasa ? '#fb923c' : '#ffffff';
      ctx.beginPath();
      ctx.arc(j.x, j.y, Math.max(0.1, (angkasa ? 7 : 4) * j.umur * 2), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    s.jejak = s.jejak.filter((j) => j.umur > 0);
    const miring = Math.max(-0.5, Math.min(0.6, s.vy / (h * 1.2)));
    if (angkasa) gambarRoket(ctx, px, s.y, u, miring, s.waktu);
    else gambarPesawat(ctx, px, s.y, u, miring);

    gambarPartikel(ctx, s.partikel, dt);
    ctx.restore();
    if (s.kilat > 0) {
      ctx.fillStyle = `rgba(244,63,94,${s.kilat})`;
      ctx.fillRect(0, 0, w, h);
    }
    if (hidup && s.siap > 0) {
      ctx.fillStyle = 'rgba(15,23,42,.55)';
      kotakBulat(ctx, w / 2 - 110, h * 0.7 - 24, 220, 48, 24);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '800 20px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('👆 Ketuk untuk terbang', w / 2, h * 0.7 + 7);
    }
  }, mulai && !kosong);

  if (kosong)
    return <p className="py-10 text-center text-lg text-stone-600">Belum ada soal untuk permainan ini. Coba permainan lain, ya!</p>;

  if (!mulai)
    return (
      <LayarMulai
        ikon={t.ikon}
        judul={t.judul}
        latar={t.latarMulai}
        rekor={rekor.current}
        cara={[
          'Baca soal di atas layar.',
          <>
            <b>Ketuk layar</b> (atau tekan spasi) supaya {angkasa ? 'roket' : 'pesawat'} naik. Lepas untuk turun.
          </>,
          `Terbang lewat celah ${angkasa ? 'asteroid' : 'awan'} yang berisi jawaban benar!`,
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
        className="h-[44dvh] min-h-64 sm:h-[min(64dvh,36rem)] w-full cursor-pointer touch-none rounded-3xl shadow-inner select-none"
        onPointerDown={(e) => {
          e.preventDefault();
          kepak();
        }}
        aria-label="Arena terbang. Ketuk untuk naik."
      />
        <PesanArena pesan={pesan} />
      </div>
    </div>
  );
}

function awan(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, warna: string) {
  ctx.fillStyle = warna;
  ctx.beginPath();
  ctx.arc(x - r * 0.9, y + r * 0.15, r * 0.6, 0, Math.PI * 2);
  ctx.arc(x, y - r * 0.15, r * 0.8, 0, Math.PI * 2);
  ctx.arc(x + r * 0.9, y + r * 0.15, r * 0.6, 0, Math.PI * 2);
  ctx.fill();
}

function batuan(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, waktu: number) {
  const gr = ctx.createLinearGradient(x, 0, x + w, 0);
  gr.addColorStop(0, '#57534e');
  gr.addColorStop(0.5, '#a8a29e');
  gr.addColorStop(1, '#44403c');
  ctx.fillStyle = gr;
  kotakBulat(ctx, x, y, w, h, w * 0.35);
  ctx.fill();
  ctx.fillStyle = 'rgba(41,37,36,.6)';
  for (let yy = y + w * 0.4; yy < y + h - w * 0.2; yy += w * 0.7) {
    ctx.beginPath();
    ctx.arc(x + w * (0.35 + 0.3 * Math.sin(yy)), yy, w * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = `rgba(167,139,250,${0.5 + 0.3 * Math.sin(waktu * 4)})`;
  ctx.lineWidth = 3;
  kotakBulat(ctx, x, y, w, h, w * 0.35);
  ctx.stroke();
}

function gambarPesawat(ctx: CanvasRenderingContext2D, x: number, y: number, u: number, miring: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(miring);
  ctx.fillStyle = 'rgba(0,0,0,.15)';
  ctx.beginPath();
  ctx.moveTo(u * 1.1, u * 0.12);
  ctx.lineTo(-u * 0.9, -u * 0.5);
  ctx.lineTo(-u * 0.5, u * 0.5);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(u, 0);
  ctx.lineTo(-u, -u * 0.62);
  ctx.lineTo(-u * 0.55, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#dbeafe';
  ctx.beginPath();
  ctx.moveTo(u, 0);
  ctx.lineTo(-u * 0.55, 0);
  ctx.lineTo(-u * 0.85, u * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(u, 0);
  ctx.lineTo(-u, -u * 0.62);
  ctx.lineTo(-u * 0.55, 0);
  ctx.lineTo(-u * 0.85, u * 0.45);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function gambarRoket(ctx: CanvasRenderingContext2D, x: number, y: number, u: number, miring: number, waktu: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(miring);
  // api
  const nyala = 0.7 + 0.3 * Math.sin(waktu * 40);
  ctx.fillStyle = '#fb923c';
  ctx.beginPath();
  ctx.moveTo(-u * 0.75, -u * 0.22);
  ctx.lineTo(-u * (1.3 + 0.4 * nyala), 0);
  ctx.lineTo(-u * 0.75, u * 0.22);
  ctx.fill();
  ctx.fillStyle = '#fde047';
  ctx.beginPath();
  ctx.moveTo(-u * 0.75, -u * 0.12);
  ctx.lineTo(-u * (1.0 + 0.25 * nyala), 0);
  ctx.lineTo(-u * 0.75, u * 0.12);
  ctx.fill();
  // sirip
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.moveTo(-u * 0.4, -u * 0.3);
  ctx.lineTo(-u * 0.85, -u * 0.65);
  ctx.lineTo(-u * 0.75, -u * 0.2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-u * 0.4, u * 0.3);
  ctx.lineTo(-u * 0.85, u * 0.65);
  ctx.lineTo(-u * 0.75, u * 0.2);
  ctx.fill();
  // badan
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.ellipse(0, 0, u * 0.85, u * 0.33, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.moveTo(u * 0.55, -u * 0.27);
  ctx.quadraticCurveTo(u * 1.1, 0, u * 0.55, u * 0.27);
  ctx.fill();
  // jendela
  ctx.fillStyle = '#38bdf8';
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(u * 0.1, 0, u * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
