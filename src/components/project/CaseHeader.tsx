import { useTranslations } from 'next-intl';
import { ButtonLink } from '@/components/ui/Button';
import { TagLine } from '@/components/ui/TagLine';
import { Eyebrow } from '@/components/home/Section';
import type { ProjectMeta } from '@/lib/content';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export function CaseHeader({ meta }: { meta: ProjectMeta }) {
  const t = useTranslations('Project');
  const layout = useTranslations('Layout');
  const ctx = useTranslations('Home.featured.context');
  const info: [string, string][] = [
    [t('role'), meta.role],
    [t('context'), ctx(meta.context)],
    [t('year'), String(meta.year)],
    [t('stack'), ''],
  ];

  return (
    <header className="grid-12 items-start gap-y-8 pt-6">
      <h1 className="type-display col-span-12 lg:col-span-10">{meta.title}</h1>
      <div className="col-span-12 lg:col-span-7">
        <p className="max-w-[44ch]">{meta.summary}</p>
        {(meta.links.demo || meta.links.repo) && (
          <div className="mt-8 flex flex-col gap-3 md:flex-row">
            {meta.links.demo && (
              <ButtonLink href={meta.links.demo} {...external} className="w-full md:w-auto">
                {t('demo')}
                <span className="sr-only"> {layout('external')}</span>
              </ButtonLink>
            )}
            {meta.links.repo && (
              <ButtonLink
                href={meta.links.repo}
                variant="secondary"
                {...external}
                className="w-full md:w-auto"
              >
                {t('repo')}
                <span className="sr-only"> {layout('external')}</span>
              </ButtonLink>
            )}
          </div>
        )}
        {meta.demoSleeps && <p className="mt-3 text-ink-soft">{t('wakeUp')}</p>}
      </div>
      <dl className="col-span-12 grid gap-6 md:grid-cols-4 md:gap-x-[var(--gutter)] lg:col-start-9 lg:col-end-13 lg:grid-cols-1">
        {info.map(([label, value]) => (
          <div key={label} className="border-t border-ink pt-3">
            <dt>
              <Eyebrow>{label}</Eyebrow>
            </dt>
            <dd className="mt-2 font-medium">
              {label === t('stack') ? <TagLine items={meta.stack} /> : value}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
