import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/content';

/** Diagrama del flujo de la suite. Debajo de 1024 px va el dibujo vertical. */
export function Pipeline({ locale }: { locale: Locale }) {
  const t = useTranslations('QaLab');
  return (
    <figure data-sr="up" data-pipeline className="mt-12 md:mt-16">
      <picture>
        <source
          media="(max-width: 1023px)"
          srcSet={`/qa/pipeline-vertical-${locale}.svg`}
          width={360}
          height={976}
        />
        <img
          src={`/qa/pipeline-${locale}.svg`}
          alt={t('diagramAlt')}
          width={1176}
          height={420}
          className="mx-auto h-auto w-full max-w-[420px] rounded-image border border-line lg:max-w-none"
        />
      </picture>
    </figure>
  );
}
