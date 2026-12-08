// Menampilkan 0–5 bintang.
export function Bintang({ jumlah, maks = 5, ukuran = 'text-xl', animasi = false }: { jumlah: number; maks?: number; ukuran?: string; animasi?: boolean }) {
  return (
    <span className={`inline-flex gap-0.5 ${ukuran}`} role="img" aria-label={`${jumlah} dari ${maks} bintang`}>
      {Array.from({ length: maks }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className={`${i < jumlah ? '' : 'opacity-25 grayscale'} ${animasi && i < jumlah ? 'animate-muncul' : ''}`}
          style={animasi ? { animationDelay: `${i * 250}ms` } : undefined}
        >
          ⭐
        </span>
      ))}
    </span>
  );
}
