import { useTranslations } from 'next-intl';
import type { ProjectMeta } from '@/lib/content';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './Section';

/**
 * Selected work (02): el primer destacado en grande (portada en 7 columnas y texto al lado) y los
 * demás en tarjetas, de a dos desde 768. Siguen el orden de `order`.
 */
export function FeaturedProjects({ projects }: { projects: ProjectMeta[] }) {
  const t = useTranslations('Home.featured');
  const [first, ...rest] = projects.filter((p) => p.featured);

  return (
    <section id="projects" aria-labelledby="projects-title" className="sec">
      <div className="wrap">
        <SectionHeading id="projects" index={2} title={t('title')} />
        <ul className="grid gap-10 md:grid-cols-2 md:gap-x-6 md:gap-y-16">
          {first && (
            <li className="md:col-span-2">
              <ProjectCard meta={first} big priority />
            </li>
          )}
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
