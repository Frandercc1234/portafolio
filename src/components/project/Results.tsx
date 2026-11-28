import type { ProjectMeta } from '@/lib/content';

/** Métricas en grande. Sin cifras en el proyecto, el bloque no se muestra. */
export function Results({ metrics }: { metrics: ProjectMeta['metrics'] }) {
  if (metrics.length === 0) return null;
  return (
    <ul className="grid-12 mt-12 gap-y-6 border-y border-line py-8">
      {metrics.map((m) => (
        <li key={m.label} className="col-span-12 min-[360px]:col-span-4">
          <p className="type-title tabular-nums">{m.value}</p>
          <p className="mt-2 hyphens-auto break-words text-ink-soft max-md:fs-label">{m.label}</p>
        </li>
      ))}
    </ul>
  );
}
