import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// Konfigurasi Vite.
// Variabel lingkungan di bawah diisi oleh docker-compose (profile "dev").
const pakaiPolling = process.env.VITE_USE_POLLING === 'true';
// VITE_APK=true → build untuk aplikasi Android (Capacitor): tanpa service worker, karena semua file sudah ada di dalam APK.
const untukApk = process.env.VITE_APK === 'true';
// VITE_BASE → alamat dasar aplikasi, mis. "/tanggailmu/" untuk GitHub Pages. Bawaan: "/".
const base = process.env.VITE_BASE ?? '/';
const portHmr = process.env.VITE_HMR_PORT ? Number(process.env.VITE_HMR_PORT) : undefined;

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    // PWA: aplikasi bisa di-install ke layar HP dan dipakai OFFLINE.
    // Semua file aplikasi (termasuk materi JSON yang sudah digabung ke JavaScript)
    // disimpan oleh service worker saat pertama kali dibuka.
    VitePWA({
      disable: untukApk,
      registerType: 'autoUpdate',
      includeAssets: ['favicon.png', 'ikon/apple-touch-icon.png'],
      manifest: {
        name: 'Tangga Ilmu',
        short_name: 'Tangga Ilmu',
        description: 'Belajar gratis untuk semua kalangan, bisa offline, tanpa iklan.',
        lang: 'id',
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#eef6ff',
        theme_color: '#0b63e5',
        categories: ['education', 'kids'],
        icons: [
          { src: `${base}ikon/ikon-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${base}ikon/ikon-512.png`, sizes: '512x512', type: 'image/png' },
          { src: `${base}ikon/ikon-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Semua materi ikut di-cache agar bisa dipakai offline (bundel bisa > 2 MB).
        maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,png,webp,svg,mp3,ogg,m4a}'],
        navigateFallback: `${base}index.html`,
        // Alamat server (mis. masuk dengan Google) tidak boleh dibelokkan ke aplikasi offline.
        navigateFallbackDenylist: [/\/api\//],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  // Total JS ±155 KB (gzip) sudah termasuk semua materi; batas peringatan dinaikkan.
  build: { chunkSizeWarningLimit: 800 },
  // "@/..." menunjuk ke folder src/ (sama dengan "paths" di tsconfig.app.json).
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: {
    host: '0.0.0.0', // agar bisa dibuka dari luar container & dari HP di WiFi yang sama
    port: 5173,
    strictPort: true,
    // Mode dev: /api diteruskan ke server Rust (di Docker: http://api:8080).
    proxy: { '/api': { target: process.env.VITE_API_PROXY ?? 'http://localhost:8080', changeOrigin: false } },
    // Di Docker Desktop (Windows/Mac) perubahan file kadang tidak terdeteksi,
    // jadi kita cek perubahan secara berkala (polling).
    watch: pakaiPolling ? { usePolling: true, interval: 300 } : undefined,
    // Browser terhubung ke port host (mis. 9080), bukan port 5173 di dalam container.
    hmr: portHmr ? { clientPort: portHmr } : undefined,
  },
});
