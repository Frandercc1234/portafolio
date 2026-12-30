import { useTranslations } from 'next-intl';
import type { ProjectMeta } from '@/lib/content';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './Section';

/**
 * Selected work (02): los dos primeros destacados en grande y alternados (portada a la izquierda y
 * después a la derecha, desde 1024) y los demás en tarjetas, de a dos desde 768. Siguen el orden de `order`.
 */
export function FeaturedProjects({ projects }: { projects: ProjectMeta[] }) {
  const t = useTranslations('Home.featured');
  const featured = projects.filter((p) => p.featured);
  const big = featured.slice(0, 2);
  const rest = featured.slice(2);

  return (
    <section id="projects" aria-labelledby="projects-title" className="sec">
      <div className="wrap">
        <SectionHeading id="projects" index={2} title={t('title')} />
        <ul className="grid gap-18 md:grid-cols-2 md:gap-x-6 lg:gap-x-12 lg:gap-y-32">
          {big.map((meta, i) => (
            <li key={meta.slug} className="md:col-span-2">
              <ProjectCard meta={meta} big flip={i === 1} priority={i === 0} />
            </li>
          ))}
          {rest.map((meta) => (
            <li key={meta.slug}>
              <ProjectCard meta={meta} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
