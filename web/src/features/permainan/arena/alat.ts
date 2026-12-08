// Alat bersama untuk game kanvas (Lari Pintar, Pesawat Kertas):
// ukuran kanvas yang tajam di layar HP, putaran animasi, bunyi pendek, partikel, dan teks yang dibungkus.
import { useEffect, useRef } from 'react';
import { acak } from '@/shared/lib/angka';
import type { SoalGame } from '../soalGame';

/** Kanvas yang mengikuti lebar wadahnya + memanggil `gambar(dt)` setiap frame. */
export function useKanvas(gambar: (ctx: CanvasRenderingContext2D, w: number, h: number, dt: number) => void, aktif: boolean) {
  const ref = useRef<HTMLCanvasElement>(null);
  const fungsi = useRef(gambar);
  fungsi.current = gambar;

  useEffect(() => {
    const kanvas = ref.current;
    if (!kanvas || !aktif) return;
    const ctx = kanvas.getContext('2d')!;
    let w = 0;
    let h = 0;
    const ukur = () => {
      const r = kanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      kanvas.width = Math.round(w * dpr);
      kanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    ukur();
    const ro = new ResizeObserver(ukur);
    ro.observe(kanvas);

    let id = 0;
    let lalu = performance.now();
    const putar = (t: number) => {
      const dt = Math.min(0.05, (t - lalu) / 1000); // batasi agar tidak "lompat" saat tab kembali aktif
      lalu = t;
      try {
        fungsi.current(ctx, w, h, dt);
      } catch (e) {
        // Satu kesalahan gambar tidak boleh menghentikan permainan.
        ctx.restore();
        console.error(e);
      }
      id = requestAnimationFrame(putar);
    };
    id = requestAnimationFrame(putar);
    return () => {
      cancelAnimationFrame(id);
      ro.disconnect();
    };
  }, [aktif]);

  return ref;
}

// ---------- Bunyi pendek (dibuat di browser, tanpa file audio) ----------
let audio: AudioContext | null = null;
export function bunyi(jenis: 'benar' | 'salah' | 'koin' | 'lompat' | 'pindah') {
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    const nada: Record<typeof jenis, [number, number, number, OscillatorType]> = {
      benar: [660, 990, 0.18, 'triangle'],
      salah: [220, 140, 0.25, 'sawtooth'],
      koin: [1200, 1600, 0.08, 'square'],
      lompat: [420, 620, 0.1, 'triangle'],
      pindah: [500, 560, 0.05, 'sine'],
    };
    const [dari, ke, lama, bentuk] = nada[jenis];
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = bentuk;
    o.frequency.setValueAtTime(dari, audio.currentTime);
    o.frequency.exponentialRampToValueAtTime(ke, audio.currentTime + lama);
    g.gain.setValueAtTime(jenis === 'salah' ? 0.08 : 0.12, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + lama);
    o.connect(g).connect(audio.destination);
    o.start();
    o.stop(audio.currentTime + lama);
  } catch {
    /* perangkat tanpa suara: abaikan */
  }
}

// ---------- Partikel ----------
export interface Partikel {
  x: number;
  y: number;
  vx: number;
  vy: number;
  umur: number;
  warna: string;
  ukuran: number;
  teks?: string;
}

export function semburkan(daftar: Partikel[], x: number, y: number, warna: string[], jumlah = 18) {
  for (let i = 0; i < jumlah; i++) {
    const sudut = Math.random() * Math.PI * 2;
    const cepat = 80 + Math.random() * 220;
    daftar.push({ x, y, vx: Math.cos(sudut) * cepat, vy: Math.sin(sudut) * cepat - 120, umur: 0.7 + Math.random() * 0.5, warna: warna[i % warna.length], ukuran: 3 + Math.random() * 4 });
  }
}

export function gambarPartikel(ctx: CanvasRenderingContext2D, daftar: Partikel[], dt: number) {
  for (let i = daftar.length - 1; i >= 0; i--) {
    const p = daftar[i];
    p.umur -= dt;
    if (p.umur <= 0) {
      daftar.splice(i, 1);
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += (p.teks ? -20 : 400) * dt;
    ctx.globalAlpha = Math.min(1, p.umur * 2);
    if (p.teks) {
      ctx.fillStyle = p.warna;
      ctx.font = `900 ${p.ukuran}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(p.teks, p.x, p.y);
    } else {
      ctx.fillStyle = p.warna;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.ukuran, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
}

// ---------- Teks ----------
/** Tulis teks di tengah kotak, dibungkus beberapa baris dan dikecilkan bila perlu. */
export function teksDalamKotak(ctx: CanvasRenderingContext2D, teks: string, cx: number, cy: number, lebar: number, tinggi: number, warna = '#fff') {
  let ukuran = Math.min(tinggi * 0.42, 30);
  let baris: string[] = [];
  for (; ukuran >= 9; ukuran -= 1) {
    ctx.font = `800 ${ukuran}px system-ui, sans-serif`;
    baris = bungkus(ctx, teks, lebar);
    if (baris.length * ukuran * 1.15 <= tinggi && baris.every((b) => ctx.measureText(b).width <= lebar)) break;
  }
  ctx.fillStyle = warna;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const awal = cy - ((baris.length - 1) * ukuran * 1.15) / 2;
  baris.forEach((b, i) => ctx.fillText(b, cx, awal + i * ukuran * 1.15));
  ctx.textBaseline = 'alphabetic';
}

function bungkus(ctx: CanvasRenderingContext2D, teks: string, lebar: number): string[] {
  const kata = teks.split(/\s+/);
  const hasil: string[] = [];
  let baris = '';
  for (const k of kata) {
    const coba = baris ? `${baris} ${k}` : k;
    if (ctx.measureText(coba).width <= lebar || !baris) baris = coba;
    else {
      hasil.push(baris);
      baris = k;
    }
  }
  if (baris) hasil.push(baris);
  return hasil;
}

export function kotakBulat(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
}

/** Kurangi pilihan menjadi paling banyak `maks` (jawaban benar selalu ikut), urutan diacak. */
export function ringkasSoal(s: SoalGame, maks: number): SoalGame {
  if (s.pilihan.length <= maks) return s;
  const benar = s.pilihan[s.jawaban];
  const salah = acak(s.pilihan.filter((_, i) => i !== s.jawaban)).slice(0, maks - 1);
  const pilihan = acak([benar, ...salah]);
  return { ...s, pilihan, jawaban: pilihan.indexOf(benar) };
}

export const WARNA_PILIHAN = ['#f43f5e', '#0ea5e9', '#f59e0b', '#10b981'];
