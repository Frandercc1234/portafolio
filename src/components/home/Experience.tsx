import { useLocale, useTranslations } from 'next-intl';
import { certifications, languages, timeline } from '@/data/experience';
import type { Locale } from '@/lib/content';
import { Section } from './Section';

/** Experience and education (05): periodo en acento a la izquierda, cargo y una línea a la derecha. */
export function Experience() {
  const t = useTranslations('Home.experience');
  const locale = useLocale() as Locale;

  return (
    <Section id="experience" index={5} title={t('title')}>
      <ol>
        {timeline.map((row) => (
          <li
            key={row.id}
            data-sr="left"
            className="grid gap-2 border-t border-line py-6 md:grid-cols-[330px_1fr] md:gap-6"
          >
            <p className="eyebrow text-accent!">{row.period[locale]}</p>
            <div>
              <h3 className="text-2xl tracking-[-0.01em] md:text-[28px]">{row.title[locale]}</h3>
              {row.detail[locale] && <p className="text-ink-soft">{row.detail[locale]}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="grid gap-8 border-t border-line pt-6 md:grid-cols-2 md:gap-6">
        {(
          [
            ['certifications', certifications],
            ['languages', languages],
          ] as const
        ).map(([key, text]) => (
          <div key={key} data-sr="up">
            <h3 className="mb-2 text-2xl tracking-[-0.01em]">{t(key)}</h3>
            <p className="leading-relaxed text-ink-soft">{text[locale]}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
