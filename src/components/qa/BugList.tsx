import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { BUGS, type Bug } from '@/data/qa-lab';
import type { Locale } from '@/lib/content';
import { Inline } from './Inline';

const link = 'inline-flex min-h-11 items-center';

function BugEntry({ bug, locale }: { bug: Bug; locale: Locale }) {
  const t = useTranslations('QaLab.bug');
  const facts: [string, React.ReactNode][] = [
    [t('where'), bug.where[locale]],
    [t('severity'), t(bug.severity)],
    ...(bug.cause
      ? ([[t('cause'), <Inline key="cause" text={bug.cause[locale]} />]] as [
          string,
          React.ReactNode,
        ][])
      : []),
  ];

  return (
    <li data-sr="up" className="border-t border-line py-8">
      <h3 style={{ marginTop: 0 }}>{bug.title[locale]}</h3>
      <dl className="grid gap-3 md:grid-cols-2 md:gap-x-8">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="eyebrow">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div>
          <dt className="eyebrow">{t('fixedIn')}</dt>
          <dd className="flex flex-wrap gap-x-6">
            <ExternalLink href={bug.fix.href} className={link}>
              {bug.fix.label}
            </ExternalLink>
            <ExternalLink href={bug.source.href} className={link}>
              {bug.source.label[locale]}
            </ExternalLink>
          </dd>
        </div>
      </dl>
      {bug.note && <p className="mt-2 text-ink-soft">{bug.note[locale]}</p>}
      {bug.shots && (
        <div className="mt-5 grid items-start gap-4 md:grid-cols-2">
          {bug.shots.map((shot) => (
            <figure key={shot.src} className="min-w-0">
              <Image
                src={shot.src}
                alt={shot.alt[locale]}
                width={shot.width}
                height={shot.height}
                unoptimized
                loading="lazy"
                className="h-auto max-w-full rounded-image border border-line"
              />
              <figcaption className="fs-label mt-2 text-ink-soft">
                {shot.caption[locale]}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </li>
  );
}

export function BugList({ locale }: { locale: Locale }) {
  return (
    <ol>
      {BUGS.map((bug) => (
        <BugEntry key={bug.title.en} bug={bug} locale={locale} />
      ))}
    </ol>
  );
}
