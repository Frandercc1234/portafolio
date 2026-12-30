import { useTranslations } from 'next-intl';
import { ButtonLink } from '@/components/ui/Button';
import { ArrowIcon } from '@/components/ui/Icons';
import { TitleText } from '@/components/ui/TitleText';
import { TagLine } from '@/components/ui/TagLine';
import type { ProjectMeta } from '@/lib/content';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

/** Encabezado del caso (maqueta oscura): título, resumen, datos en 4 columnas y botones. */
export function CaseHeader({ meta }: { meta: ProjectMeta }) {
  const t = useTranslations('Project');
  const layout = useTranslations('Layout');
  const ctx = useTranslations('Home.featured.context');
  const info: [string, React.ReactNode][] = [
    [t('role'), meta.role],
    [t('context'), ctx(meta.context)],
    [t('year'), String(meta.year)],
    [t('stack'), <TagLine key="stack" items={meta.stack} />],
  ];

  // Botones secundarios: repositorio y, si el proyecto los tiene, video y APK.
  const secondary = (['repo', 'video', 'apk'] as const).flatMap((key) =>
    meta.links[key] ? [{ key, href: meta.links[key] }] : [],
  );

  return (
    <header className="pt-6">
      <h1 className="reveal text-[clamp(2rem,11.6vw,2.75rem)] leading-[1.05] tracking-[-0.025em] md:text-7xl">
        <TitleText text={meta.title} />
      </h1>
      <p className="reveal reveal-1 mt-5 max-w-[36ch] text-xl leading-[1.4] md:text-2xl">
        {meta.summary}
      </p>
      <dl className="reveal reveal-2 mt-10 grid gap-4 border-t border-line pt-6 md:grid-cols-4 md:gap-6">
        {info.map(([label, value]) => (
          <div key={label}>
            <dt className="eyebrow mb-1">{label}</dt>
            <dd className="text-[15px] font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      {(meta.links.demo || secondary.length > 0) && (
        <div className="reveal reveal-3 mt-8 flex flex-col gap-4 md:flex-row md:flex-wrap">
          {meta.links.demo && (
            <ButtonLink href={meta.links.demo} {...external} className="w-full md:w-auto">
              {t('demo')}
              <span className="sr-only"> {layout('external')}</span>
              <ArrowIcon />
            </ButtonLink>
          )}
          {secondary.map(({ key, href }) => (
            <ButtonLink
              key={key}
              href={href}
              variant="secondary"
              {...external}
              className="w-full md:w-auto"
            >
              {t(key)}
              <span className="sr-only"> {layout('external')}</span>
              <ArrowIcon />
            </ButtonLink>
          ))}
        </div>
      )}
      {meta.demoSleeps && <p className="mt-3 text-ink-soft">{t('wakeUp')}</p>}
    </header>
  );
}
