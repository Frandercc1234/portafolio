import { useTranslations } from 'next-intl';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { Link } from '@/i18n/routing';
import { QA_REPO } from '@/data/qa-lab';
import type { ProjectMeta } from '@/lib/content';
import { Section } from './Section';

const linkClass = 'link-grow flex min-h-11 items-center font-medium underline';

/** Other projects (03): filas con filete, sin imagen. Nombre y línea a la izquierda, enlaces a la derecha. */
export function MoreProjects({ projects }: { projects: ProjectMeta[] }) {
  const t = useTranslations('Home.featured');
  const p = useTranslations('Project');
  const rest = projects.filter((p) => !p.featured);
  return (
    <Section id="other" index={3} title={t('more')}>
      <ul aria-labelledby="other-title">
        {rest.map((meta) => (
          <li
            key={meta.slug}
            data-sr="up"
            className="flex flex-col gap-3 border-t border-line py-6 md:flex-row md:items-center md:justify-between md:gap-8"
          >
            <div>
              <h3 className="text-[28px] leading-tight">{meta.title}</h3>
              <p className="mt-1 text-ink-soft">
                {meta.tagline}
                {meta.demoSleeps && ` ${p('wakeUp')}`}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-x-6">
              <Link href={`/projects/${meta.slug}`} className={linkClass}>
                {t('links.case')}
              </Link>
              {meta.links.demo && (
                <ExternalLink href={meta.links.demo} className={linkClass}>
                  {t('links.demo')}
                </ExternalLink>
              )}
              {meta.links.repo && (
                <ExternalLink href={meta.links.repo} className={linkClass}>
                  {t('links.repo')}
                </ExternalLink>
              )}
            </div>
          </li>
        ))}
        {/* La suite de QA no es un caso: su página es QA Lab. */}
        <li
          data-sr="up"
          className="flex flex-col gap-3 border-t border-line py-6 md:flex-row md:items-center md:justify-between md:gap-8"
        >
          <div>
            <h3 className="text-[28px] leading-tight">{t('qa.title')}</h3>
            <p className="mt-1 text-ink-soft">{t('qa.tagline')}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-x-6">
            <Link href="/qa" className={linkClass}>
              QA Lab
            </Link>
            <ExternalLink href={QA_REPO} className={linkClass}>
              {t('links.repo')}
            </ExternalLink>
          </div>
        </li>
      </ul>
    </Section>
  );
}
