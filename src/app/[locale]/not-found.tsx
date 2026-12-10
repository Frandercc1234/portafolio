import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function NotFound() {
  const t = useTranslations('NotFound');
  return (
    <div className="wrap sec sec-last">
      <h1 className="mb-4 text-[44px] leading-tight md:text-7xl">{t('title')}</h1>
      <p>{t('text')}</p>
      <ul className="mt-4 flex gap-6">
        <li>
          <Link href="/" className="link-grow flex min-h-11 items-center underline">
            {t('home')}
          </Link>
        </li>
        <li>
          <Link href="/#projects" className="link-grow flex min-h-11 items-center underline">
            {t('projects')}
          </Link>
        </li>
      </ul>
    </div>
  );
}
