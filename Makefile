# Perintah singkat Tangga Ilmu.
#   make dev   → jalankan mode pengembangan (hot reload)
#   make prod  → jalankan mode produksi (Nginx)
#   make stop  → hentikan aplikasi
#   make logs  → lihat log (Ctrl+C untuk keluar)
#   make materi → buat ulang file materi dari skrip web/scripts/materi/

COMPOSE = docker compose --profile dev --profile prod --profile online
# Alamat server online (dari .env) untuk APK, mis. https://belajar.contoh.id
PUBLIC_URL := $(shell grep -E '^PUBLIC_URL=https://' .env 2>/dev/null | tail -n1 | cut -d= -f2-)

.PHONY: dev prod stop logs materi apk

dev:
	@bash scripts/jalankan.sh dev

prod:
	@bash scripts/jalankan.sh prod

stop:
	@$(COMPOSE) down

logs:
	@$(COMPOSE) logs -f --tail 100


# Membuat ulang file materi (JSON) dari skrip di web/scripts/materi/, lalu memeriksanya.
# PERHATIAN: file pelajaran yang dibuat skrip akan ditimpa. Ubah datanya di skrip, bukan di JSON-nya.
# Membuat APK Android (hasil: apk/hasil/TanggaIlmu.apk). Pertama kali agak lama (mengunduh Android SDK).
apk:
	@docker build --platform linux/amd64 -t tanggailmu-apk apk
	@mkdir -p apk/hasil
	@docker run --rm --platform linux/amd64 -v "$(CURDIR)/web:/web" -v /web/node_modules -v "$(CURDIR)/apk/hasil:/hasil" \
		-v "$(CURDIR)/apk/bangun-apk.sh:/bangun-apk.sh:ro" -e API_URL="$(PUBLIC_URL)" -v tanggailmu-gradle:/root/.gradle tanggailmu-apk sh /bangun-apk.sh

materi:
	@docker run --rm -v "$(CURDIR)/web:/web" -w /web node:22-alpine sh -c "node scripts/materi/bangun-konten.mjs && node scripts/materi/bangun-sekolah.mjs && node scripts/materi/bangun-bahasa.mjs && node scripts/materi/bangun-permainan.mjs && node scripts/cek-konten.mjs"
