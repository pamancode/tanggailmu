// Tombol 🔊 untuk membacakan teks. Otomatis tersembunyi jika perangkat tidak bisa bersuara.
import { useSuara, type Ucapan } from '@/shared/lib/suara';

interface Props {
  teks: Ucapan;
  audio?: string;
  label?: string;
  besar?: boolean;
  className?: string;
}

export function TombolSuara({ teks, audio, label, besar, className = '' }: Props) {
  const { tersedia, ucapkan } = useSuara();
  if (!tersedia(teks, audio)) return null;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        ucapkan(teks, audio);
      }}
      aria-label={label ?? `Dengarkan: ${Array.isArray(teks) ? teks.join(' ') : teks}`}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-amber-100 font-bold text-amber-800
        ring-2 ring-amber-300 transition hover:bg-amber-200 active:scale-95
        focus-visible:outline-4 focus-visible:outline-amber-400
        ${besar ? 'h-16 min-w-16 px-5 text-3xl' : 'h-11 min-w-11 px-3 text-xl'} ${className}`}
    >
      <span aria-hidden>🔊</span>
      {label && <span className="text-base">{label}</span>}
    </button>
  );
}
