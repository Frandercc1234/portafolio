import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SkipLink } from '@/components/layout/SkipLink';
import { ViewTransitionReady } from '@/components/layout/ViewTransitionReady';
import { Intro, IntroScript } from '@/components/layout/Intro';
import { PageEffects } from '@/components/layout/PageEffects';
import { Analytics } from '@vercel/analytics/next';
import { Newsreader, Schibsted_Grotesk } from 'next/font/google';
import '../globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-newsreader',
  display: 'swap',
});

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-schibsted',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return { metadataBase: new URL(SITE_URL), title: t('title'), description: t('description') };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    // El script de la intro escribe data-intro en <html> antes de hidratar.
    <html
      lang={locale}
      className={`${newsreader.variable} ${schibsted.variable}`}
      suppressHydrationWarning
    >
      <body>
        <IntroScript />
        <Intro />
        <NextIntlClientProvider>
          <ViewTransitionReady />
          <PageEffects />
          <SkipLink />
          <Header />
          {/* Recorta la retícula del hero, que con 50vw se pasa por el ancho de la barra de scroll.
              `clip` y no `hidden`: no crea contenedor de scroll ni afecta al header sticky. */}
          <main id="main" className="overflow-x-clip">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
