import type { ProjectMeta } from '@/lib/content';

/** Métricas en grande, con filetes arriba y abajo. Sin cifras en el proyecto, no se muestra. */
export function Results({ metrics }: { metrics: ProjectMeta['metrics'] }) {
  if (metrics.length === 0) return null;
  return (
    <ul className="mt-12 grid grid-cols-1 gap-6 border-y border-line py-8 min-[360px]:grid-cols-3 min-[360px]:gap-3 md:gap-6">
      {metrics.map((m) => (
        <li key={m.label} data-sr="up">
          <p className="font-serif text-[clamp(24px,7vw,32px)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap tabular-nums md:text-[clamp(48px,6.5vw,72px)]">
            {m.value}
          </p>
          <p className="mt-2 text-[13px] leading-[1.35] hyphens-auto break-words text-ink-soft md:text-[15px]">
            {m.label}
          </p>
        </li>
      ))}
    </ul>
  );
}
