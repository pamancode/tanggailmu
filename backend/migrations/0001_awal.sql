-- Skema awal Tangga Ilmu.
-- Prinsip: simpan sesedikit mungkin. Hanya email (untuk masuk) dan progres belajar.
-- Tidak ada nama lengkap, tanggal lahir, nomor HP, lokasi, atau data pelacakan.

CREATE TABLE akun (
    id              UUID PRIMARY KEY,
    email           TEXT NOT NULL UNIQUE,            -- selalu disimpan huruf kecil
    kata_sandi_hash TEXT,                            -- NULL jika hanya memakai Google
    google_sub      TEXT UNIQUE,                     -- ID akun Google (bukan email)
    untuk_anak      BOOLEAN NOT NULL DEFAULT FALSE,  -- didaftarkan orang tua untuk anak
    dibuat          BIGINT NOT NULL                  -- waktu (ms sejak 1970)
);

CREATE TABLE sesi (
    token_hash  BYTEA PRIMARY KEY,                   -- SHA-256 dari token; token asli tidak disimpan
    akun_id     UUID NOT NULL REFERENCES akun(id) ON DELETE CASCADE,
    dibuat      BIGINT NOT NULL,
    kedaluwarsa BIGINT NOT NULL
);
CREATE INDEX sesi_akun ON sesi(akun_id);

-- Profil belajar (nama panggilan + avatar) di dalam satu akun.
CREATE TABLE profil (
    id      UUID PRIMARY KEY,
    akun_id UUID NOT NULL REFERENCES akun(id) ON DELETE CASCADE,
    nama    TEXT NOT NULL,
    avatar  TEXT NOT NULL,
    warna   TEXT NOT NULL,
    dibuat  BIGINT NOT NULL,
    diubah  BIGINT NOT NULL
);
CREATE INDEX profil_akun ON profil(akun_id);

CREATE TABLE progres (
    profil_id   UUID NOT NULL REFERENCES profil(id) ON DELETE CASCADE,
    kunci       TEXT NOT NULL,
    jenis       TEXT NOT NULL,
    bintang     INT NOT NULL,
    skor        INT NOT NULL,
    total       INT NOT NULL,
    jumlah_main INT NOT NULL,
    terakhir    BIGINT NOT NULL,
    PRIMARY KEY (profil_id, kunci)
);

CREATE TABLE lencana (
    profil_id  UUID NOT NULL REFERENCES profil(id) ON DELETE CASCADE,
    lencana_id TEXT NOT NULL,
    didapat    BIGINT NOT NULL,
    PRIMARY KEY (profil_id, lencana_id)
);
