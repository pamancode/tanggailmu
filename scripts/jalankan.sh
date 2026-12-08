#!/usr/bin/env bash
# =============================================================
# Menjalankan Tangga Ilmu lewat Docker (Linux / Mac).
#   ./scripts/jalankan.sh dev    → mode pengembangan (hot reload)
#   ./scripts/jalankan.sh prod   → mode produksi (Nginx)
#
# Script ini:
#   1. Menghentikan container Tangga Ilmu yang masih jalan.
#   2. Memakai APP_PORT dari .env jika port itu kosong; jika terpakai,
#      mencari port kosong mulai dari 9080 ke atas.
#   3. Menuliskan port ke .env, lalu menjalankan docker compose.
# =============================================================
set -euo pipefail

MODE="${1:-dev}"
if [[ "$MODE" != "dev" && "$MODE" != "prod" ]]; then
  echo "Pemakaian: $0 [dev|prod]" >&2
  exit 1
fi

# Pindah ke folder utama proyek (satu tingkat di atas folder scripts).
cd "$(dirname "$0")/.."

if ! docker info >/dev/null 2>&1; then
  echo "❌ Docker belum berjalan. Buka aplikasi Docker Desktop dulu, lalu coba lagi." >&2
  exit 1
fi

# Buat .env dari contoh jika belum ada.
[[ -f .env ]] || cp .env.example .env

# 1. Hentikan container lama agar portnya kembali kosong.
docker compose --profile dev --profile prod --profile online down --remove-orphans >/dev/null 2>&1 || true

# Mengembalikan 0 (benar) jika ada program yang memakai port tersebut.
port_terpakai() {
  (exec 3<>"/dev/tcp/127.0.0.1/$1") 2>/dev/null
}

# 2. Tentukan port.
PORT_AWAL=9080
PORT_SAAT_INI="$(grep -E '^APP_PORT=' .env | tail -n1 | cut -d= -f2 | tr -d '[:space:]' || true)"
if [[ "$PORT_SAAT_INI" =~ ^[0-9]+$ ]] && (( PORT_SAAT_INI > 9000 )) && ! port_terpakai "$PORT_SAAT_INI"; then
  PORT="$PORT_SAAT_INI"
else
  PORT="$PORT_AWAL"
  while port_terpakai "$PORT"; do
    PORT=$((PORT + 1))
    if (( PORT > 9999 )); then
      echo "❌ Tidak menemukan port kosong antara 9080–9999." >&2
      exit 1
    fi
  done
fi

# 3. Tulis ke .env (ganti baris APP_PORT, atau tambahkan jika belum ada).
if grep -qE '^APP_PORT=' .env; then
  awk -v p="$PORT" '/^APP_PORT=/{print "APP_PORT=" p; next} {print}' .env > .env.tmp && mv .env.tmp .env
else
  echo "APP_PORT=$PORT" >> .env
fi

# 4. Buat kata sandi database acak jika belum ada.
if ! grep -qE '^DB_PASSWORD=.+' .env; then
  SANDI="$(od -An -N16 -tx1 /dev/urandom | tr -d ' \n')"
  if grep -qE '^DB_PASSWORD=' .env; then
    awk -v s="$SANDI" '/^DB_PASSWORD=/{print "DB_PASSWORD=" s; next} {print}' .env > .env.tmp && mv .env.tmp .env
  else
    printf '\n# Kata sandi database (dibuat otomatis, jangan dibagikan)\nDB_PASSWORD=%s\n' "$SANDI" >> .env
  fi
fi

# 5. Online lewat Cloudflare Tunnel jika tokennya sudah diisi (hanya mode prod).
PROFIL=(--profile "$MODE")
TOKEN_TUNNEL="$(grep -E '^CLOUDFLARE_TUNNEL_TOKEN=' .env | tail -n1 | cut -d= -f2- | tr -d '[:space:]' || true)"
ALAMAT_ONLINE="$(grep -E '^PUBLIC_URL=' .env | tail -n1 | cut -d= -f2- | tr -d '[:space:]' || true)"
[[ "$MODE" == "prod" && -n "$TOKEN_TUNNEL" ]] && PROFIL+=(--profile online)

echo "🚀 Menjalankan Tangga Ilmu (mode $MODE) di port $PORT ..."
docker compose "${PROFIL[@]}" up --build -d

# Cari IP laptop di jaringan WiFi agar bisa dibuka dari HP.
IP_LAN="$( (ipconfig getifaddr en0 || ipconfig getifaddr en1 || hostname -I | awk '{print $1}') 2>/dev/null | head -n1 || true)"

echo ""
echo "✅ Siap! Buka di browser:"
echo "   Laptop : http://localhost:$PORT"
[[ -n "$IP_LAN" ]] && echo "   HP     : http://$IP_LAN:$PORT  (HP harus di WiFi yang sama)"
[[ "$MODE" == "prod" && -n "$TOKEN_TUNNEL" ]] && echo "   Online : ${ALAMAT_ONLINE:-(isi PUBLIC_URL di .env)}  (selama laptop menyala)"
echo ""
echo "   Lihat log : make logs     Hentikan : make stop"
