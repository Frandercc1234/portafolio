import { useTranslations } from 'next-intl';
import { TitleText } from '@/components/ui/TitleText';
import { Link } from '@/i18n/routing';
import type { ProjectMeta } from '@/lib/content';

/** Enlaza al siguiente caso por `order`; el último vuelve al primero. */
export function NextProject({ next }: { next: ProjectMeta }) {
  const t = useTranslations('Project');

  return (
    <nav aria-label={t('next')} className="sec-last mt-24 border-t border-line pt-14">
      <Link href={`/projects/${next.slug}`} data-sr="up" className="group inline-block">
        <p className="eyebrow">{t('next')}</p>
        <p className="mt-3 font-serif text-[40px] leading-[1.1] font-medium tracking-[-0.02em] md:text-7xl">
          <span className="underline-draw">
            <TitleText text={next.title} />
          </span>
        </p>
      </Link>
    </nav>
  );
}
