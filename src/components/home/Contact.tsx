import { useLocale, useTranslations } from 'next-intl';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { ButtonLink } from '@/components/ui/Button';
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from '@/components/ui/Icons';
import type { Locale } from '@/lib/content';
import { CV_URL, SOCIAL } from '@/lib/site';
import { ContactForm } from './ContactForm';
import { Eyebrow, Section } from './Section';

const linkClass =
  'link-grow inline-flex min-h-11 items-center font-serif text-2xl font-medium tracking-[-0.01em] wrap-anywhere underline';

/** Contact (06): formulario, enlaces directos con icono y, al final, el CV. */
export function Contact() {
  const t = useTranslations('Home.contact');
  const layout = useTranslations('Layout');
  const locale = useLocale() as Locale;

  const direct = [
    {
      label: t('email'),
      Icon: MailIcon,
      link: (
        <a href={`mailto:${SOCIAL.email}`} className={linkClass}>
          {SOCIAL.email}
        </a>
      ),
    },
    {
      label: 'LinkedIn',
      Icon: LinkedInIcon,
      link: (
        <ExternalLink href={SOCIAL.linkedin} className={linkClass}>
          frander-centeno
        </ExternalLink>
      ),
    },
    {
      label: 'GitHub',
      Icon: GitHubIcon,
      link: (
        <ExternalLink href={SOCIAL.github} className={linkClass}>
          Frandercc1234
        </ExternalLink>
      ),
    },
  ];

  return (
    <Section id="contact" index={6} title={t('title')} last>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,736px)_minmax(0,410px)] lg:justify-between">
        <div data-sr="up" className="min-w-0">
          <ContactForm />
        </div>
        <ul data-sr="up" className="min-w-0">
          {direct.map(({ label, Icon, link }) => (
            <li key={label} className="mb-5 flex items-start gap-3.5">
              <Icon className="mt-1.5 size-[22px]! text-accent" />
              <div className="min-w-0">
                <Eyebrow className="mb-0.5">{label}</Eyebrow>
                {link}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div
        data-sr="up"
        className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8"
      >
        <Eyebrow>{t('endCta')}</Eyebrow>
        <ButtonLink href={CV_URL[locale]} download>
          {layout('downloadCv')}
          <DownloadIcon />
        </ButtonLink>
      </div>
    </Section>
  );
}
