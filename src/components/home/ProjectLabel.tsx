import { useTranslations } from 'next-intl';
import type { ProjectMeta } from '@/lib/content';

/** "TIPO · contexto" en una línea, como el contexto de las tarjetas de la maqueta. */
export function ProjectLabel({ meta, className = '' }: { meta: ProjectMeta; className?: string }) {
  const t = useTranslations('Home.featured');
  const label = [t(`type.${meta.type}`), t(`context.${meta.context}`)].join(' · ');

  return (
    <p data-project-label className={`eyebrow whitespace-nowrap ${className}`}>
      {label}
    </p>
  );
}
