# =============================================================
# Dockerfile Tangga Ilmu (multi-stage)
#   dev   → Vite dev server dengan hot reload (untuk mengembangkan)
#   build → membuat versi siap pakai (folder dist/)
#   prod  → menyajikan dist/ dengan Nginx (image kecil & cepat)
# =============================================================

# ---------- Dasar: Node.js + dependensi ----------
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# ---------- Stage "dev" ----------
FROM deps AS dev
# Kode sumber di-mount dari laptop lewat docker-compose (volume),
# jadi tidak di-COPY di sini.
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# ---------- Stage "build" ----------
FROM deps AS build
COPY . .
RUN npm run build

# ---------- Stage "prod" ----------
FROM nginx:1.29-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
