import { useTranslations } from 'next-intl';
import { Eyebrow, sectionEnd, sectionSpace } from '@/components/home/Section';
import { Link } from '@/i18n/routing';
import type { ProjectMeta } from '@/lib/content';

/** Enlaza al siguiente caso por `order`; el último vuelve al primero. */
export function NextProject({ next }: { next: ProjectMeta }) {
  const t = useTranslations('Project');

  return (
    <nav aria-label={t('next')} className={`${sectionSpace} ${sectionEnd}`}>
      <Link
        href={`/projects/${next.slug}`}
        className="group grid-12 gap-y-3 border-t border-ink pt-3"
      >
        <div className="col-span-12 lg:col-span-4">
          <Eyebrow>{t('next')}</Eyebrow>
        </div>
        <p className="type-title col-span-12 lg:col-start-5 lg:col-end-13">
          <span className="underline-draw">{next.title}</span>
        </p>
      </Link>
    </nav>
  );
}
