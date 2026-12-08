-- Bintang berubah dari skala 1–3 menjadi 1–5 (3 → 5, 2 → 3).
UPDATE progres SET bintang = CASE WHEN bintang >= 3 THEN 5 WHEN bintang = 2 THEN 3 ELSE bintang END;
