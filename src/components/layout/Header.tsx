import { getLocale, getTranslations } from 'next-intl/server';
import { ButtonLink } from '@/components/ui/Button';
import { DownloadIcon } from '@/components/ui/Icons';
import { Link } from '@/i18n/routing';
import { CV_URL } from '@/lib/site';
import { LocaleSwitch } from './LocaleSwitch';
import { MainNav } from './MainNav';
import { MobileMenu } from './MobileMenu';

const SECTIONS = ['about', 'projects', 'stack', 'experience', 'contact'] as const;

/** Header fijo con fondo translúcido (DESIGN.md 11.2). El menú completo aparece desde 1024. */
export async function Header() {
  const t = await getTranslations('Layout');
  const locale = (await getLocale()) as 'en' | 'es';
  const items = SECTIONS.map((id) => ({ id, href: `/${locale}#${id}`, label: t(`nav.${id}`) }));

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="wrap flex min-h-14 items-center justify-between gap-4 md:min-h-[72px]">
        <Link
          href="/"
          className="flex min-h-11 shrink-0 items-center font-serif text-lg font-semibold whitespace-nowrap md:text-[22px] max-[359px]:shrink max-[359px]:leading-tight max-[359px]:whitespace-normal"
        >
          {t('name')}
        </Link>
        <MainNav items={items} label={t('mainNav')} />
        <div className="flex items-center gap-1 lg:gap-5">
          <LocaleSwitch />
          <div className="hidden lg:block">
            <ButtonLink href={CV_URL[locale]} download variant="secondary">
              {t('downloadCv')}
              <DownloadIcon />
            </ButtonLink>
          </div>
          <MobileMenu
            items={items}
            openLabel={t('openMenu')}
            closeLabel={t('closeMenu')}
            cvHref={CV_URL[locale]}
            cvLabel={t('downloadCv')}
          />
        </div>
      </div>
    </header>
  );
}
