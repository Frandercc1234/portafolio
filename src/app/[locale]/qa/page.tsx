import type { Metadata } from 'next';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Results } from '@/components/project/Results';
import { Bars } from '@/components/qa/Bars';
import { BugList } from '@/components/qa/BugList';
import { CaseMatrix } from '@/components/qa/CaseMatrix';
import { Inline } from '@/components/qa/Inline';
import { Pipeline } from '@/components/qa/Pipeline';
import { ButtonLink } from '@/components/ui/Button';
import { ArrowIcon } from '@/components/ui/Icons';
import {
  BUGS,
  DECISIONS,
  HOW_IT_WORKS,
  LAST_RUN,
  LIMITS,
  OPEN_BUGS,
  QA_PLAN_URL,
  QA_REPO,
  SUMMARY,
  TEST_CASES,
} from '@/data/qa-lab';
import { Link } from '@/i18n/routing';
import type { Locale } from '@/lib/content';
import { pageMetadata, SITE_NAME } from '@/lib/seo';

export const dynamic = 'error';

type Params = { locale: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'QaLab' });
  return pageMetadata({
    locale: locale as Locale,
    path: '/qa',
    title: `${t('title')} | ${SITE_NAME}`,
    description: SUMMARY[locale as Locale],
    type: 'article',
  });
}

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;
const backLink = 'inline-flex min-h-11 items-center text-[15px] text-ink-soft hover:text-ink';

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="case-prose qa-block">
      <h2 id={id} data-sr="up">
        {title}
      </h2>
      <div className="qa-body">{children}</div>
    </section>
  );
}

function QaLab({ locale }: { locale: Locale }) {
  const t = useTranslations('QaLab');
  const layout = useTranslations('Layout');
  const project = useTranslations('Project');

  return (
    <div className="wrap vt-fallback overflow-x-clip">
      {/* Desde 1024, la presentación a la izquierda y las cifras con sus barras a la derecha, para
          que se vean sin bajar. */}
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12 lg:pt-10">
        <header className="pt-12 lg:pt-0">
          <h1 className="reveal text-[44px] leading-[1.05] tracking-[-0.025em] md:text-7xl">
            {t('title')}
          </h1>
          <p className="reveal reveal-1 mt-5 max-w-[36ch] text-xl leading-[1.4] md:text-2xl">
            {SUMMARY[locale]}
          </p>
          <p className="reveal reveal-2 mt-6 flex items-center gap-3 text-[15px] text-ink-soft">
            <span aria-hidden="true" className="status-dot shrink-0" />
            {t('lastRun', { date: LAST_RUN.date })}
          </p>
          <div className="reveal reveal-3 mt-8 flex flex-col gap-4 md:flex-row md:flex-wrap">
            {[
              { href: QA_REPO, label: project('repo'), variant: 'primary' as const },
              { href: QA_PLAN_URL, label: t('plan'), variant: 'secondary' as const },
            ].map((button) => (
              <ButtonLink
                key={button.href}
                href={button.href}
                variant={button.variant}
                {...external}
                className="w-full whitespace-nowrap md:w-auto"
              >
                {button.label}
                <span className="sr-only"> {layout('external')}</span>
                <ArrowIcon />
              </ButtonLink>
            ))}
          </div>
        </header>

        <div className="min-w-0 lg:[&>ul]:mt-0">
          <Results
            metrics={[
              { value: String(LAST_RUN.total), label: t('metrics.tests') },
              { value: String(TEST_CASES.length), label: t('metrics.cases') },
              { value: String(BUGS.length), label: t('metrics.bugs') },
            ]}
          />
          <Bars />
        </div>
      </div>
      <Pipeline locale={locale} />

      <article>
        <Block id="qa-how" title={t('how')}>
          <ul data-sr="up">
            {HOW_IT_WORKS.map((item) => (
              <li key={item.en}>
                <Inline text={item[locale]} />
              </li>
            ))}
          </ul>
          <figure data-sr="up" className="mt-6">
            <Image
              src="/qa/actions.webp"
              alt={t('actions.alt')}
              width={1256}
              height={552}
              unoptimized
              loading="lazy"
              className="h-auto w-full rounded-image border border-line"
            />
            <figcaption className="fs-label mt-2 text-ink-soft">
              {t('actions.caption', { date: LAST_RUN.date })}
            </figcaption>
          </figure>
        </Block>

        <Block id="qa-cases" title={t('cases')}>
          <CaseMatrix locale={locale} />
        </Block>

        <Block id="qa-bugs" title={t('bugs')}>
          <BugList locale={locale} />
        </Block>

        <Block id="qa-decisions" title={t('decisions')}>
          {DECISIONS.map((d) => (
            <div key={d.title.en} data-sr="up">
              <h3>
                <Inline text={d.title[locale]} />
              </h3>
              <p>
                <Inline text={d.text[locale]} />
              </p>
            </div>
          ))}
        </Block>

        <Block id="qa-limits" title={t('limits')}>
          <div data-sr="up" data-limits className="border-l-2 border-accent pl-5">
            <ul>
              {LIMITS.map((item) => (
                <li key={item.en}>{item[locale]}</li>
              ))}
            </ul>
            <p>{OPEN_BUGS[locale]}</p>
          </div>
        </Block>
      </article>

      <nav
        aria-label={t('more')}
        className="sec-last mt-24 flex flex-col border-t border-line pt-8"
      >
        <Link href="/projects/qa-cypress" className={backLink}>
          <span aria-hidden="true">←&nbsp;</span>
          {t('backCase')}
        </Link>
        <Link href="/" className={backLink}>
          <span aria-hidden="true">←&nbsp;</span>
          {project('back')}
        </Link>
      </nav>
    </div>
  );
}

export default async function QaPage({ params }: { params: Promise<Params> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <QaLab locale={locale as Locale} />;
}
