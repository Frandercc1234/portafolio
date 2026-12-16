import { getTranslations } from 'next-intl/server';
import { BUGS, LAST_RUN, SUMMARY, TEST_CASES } from '@/data/qa-lab';
import { LOCALES, type Locale } from '@/lib/content';
import { OG_SIZE, renderOgImage } from '@/lib/og';
import { SITE_NAME } from '@/lib/seo';

export const alt = 'Frander Centeno, QA Lab';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const hero = await getTranslations({ locale, namespace: 'Home.hero' });
  const t = await getTranslations({ locale, namespace: 'QaLab.metrics' });
  return renderOgImage({
    eyebrow: 'Cypress · TypeScript',
    title: 'QA Lab',
    subtitle: SUMMARY[locale as Locale],
    footer: `${SITE_NAME} · ${hero('role')}`,
    stats: [
      { value: String(LAST_RUN.total), label: t('tests') },
      { value: String(TEST_CASES.length), label: t('cases') },
      { value: String(BUGS.length), label: t('bugs') },
    ],
  });
}
