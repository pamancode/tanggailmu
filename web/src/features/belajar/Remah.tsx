// Breadcrumb (jejak halaman), tampil di layar lebar ala situs dokumentasi.
import { Link } from 'react-router';

export function Remah({ jejak }: { jejak: { label: string; ke?: string }[] }) {
  return (
    <nav aria-label="Jejak halaman" className="mb-3 hidden text-sm text-stone-500 lg:block">
      <ol className="flex flex-wrap items-center gap-1">
        {jejak.map((j, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden>›</span>}
            {j.ke ? (
              <Link to={j.ke} className="hover:text-ilmu-700 hover:underline">
                {j.label}
              </Link>
            ) : (
              <span className="font-semibold text-stone-700">{j.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
