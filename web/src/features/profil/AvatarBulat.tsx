import type { Profil } from '@/shared/db/db';

const UKURAN = { kecil: 'size-10 text-2xl', sedang: 'size-16 text-4xl', besar: 'size-24 text-6xl' };

export function AvatarBulat({ profil, ukuran = 'sedang' }: { profil: Pick<Profil, 'avatar' | 'warna'>; ukuran?: keyof typeof UKURAN }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full ${UKURAN[ukuran]}`} style={{ backgroundColor: profil.warna }} aria-hidden>
      {profil.avatar}
    </span>
  );
}
