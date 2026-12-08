# Server akun & sinkron Tangga Ilmu (Rust).
# Stage 1: kompilasi (cache Cargo disimpan agar build berikutnya cepat).
FROM rust:1-bookworm AS build
WORKDIR /app
COPY Cargo.toml Cargo.lock* ./
COPY migrations ./migrations
COPY src ./src
RUN --mount=type=cache,target=/usr/local/cargo/registry \
    --mount=type=cache,target=/app/target \
    cargo build --release && cp target/release/tangga-ilmu /tangga-ilmu

# Stage 2: image kecil untuk dijalankan.
FROM debian:bookworm-slim AS prod
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates && rm -rf /var/lib/apt/lists/* \
    && useradd --system --uid 10001 tangga
COPY --from=build /tangga-ilmu /usr/local/bin/tangga-ilmu
USER tangga
ENV PORT=8080
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD ["tangga-ilmu", "healthcheck"]
CMD ["tangga-ilmu"]
