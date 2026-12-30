import { useTranslations } from 'next-intl';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { buttonClass } from '@/components/ui/Button';
import { ArrowIcon, GitHubIcon, LinkedInIcon, WhatsAppIcon } from '@/components/ui/Icons';
import { marqueeItems } from '@/data/stack';
import { SOCIAL } from '@/lib/site';
import { RoleRotator } from './RoleRotator';

const ROLE_KEYS = ['0', '1', '2', '3', '4'] as const;

/**
 * Hero de la maqueta oscura v4: monograma calado, nombre, rol que rota con sus herramientas,
 * línea de valor y tres botones (WhatsApp, LinkedIn, GitHub). Debajo, ubicación, estado y la
 * cinta de tecnologías. El CV va en el header y al final de la página.
 */
export function Hero() {
  const t = useTranslations('Home.hero');
  const layout = useTranslations('Layout');
  const roles = ROLE_KEYS.map((k) => ({ name: t(`roles.${k}.name`), tools: t(`roles.${k}.tools`) }));
  const socials = [
    { href: SOCIAL.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon, primary: true },
    { href: SOCIAL.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, primary: false },
    { href: SOCIAL.github, label: 'GitHub', Icon: GitHubIcon, primary: false },
  ];

  return (
    <div className="wrap hero">
      <div className="hero-mono" aria-hidden="true">
        FC
      </div>
      <div>
        <h1 className="hero-name reveal">{layout('name')}</h1>
        <div className="role reveal reveal-2">
          <RoleRotator roles={roles} />
        </div>
        <p className="hero-lead reveal reveal-3">{t('value')}</p>
        <div className="socials reveal reveal-4">
          {socials.map(({ href, label, Icon, primary }) => (
            <ExternalLink
              key={label}
              href={href}
              className={buttonClass(primary ? 'primary' : 'secondary')}
            >
              <Icon className="ico-lead" />
              {label}
              <ArrowIcon />
            </ExternalLink>
          ))}
        </div>
      </div>
      <div className="reveal reveal-5 mt-10 flex flex-col gap-2 border-t border-line pt-5 text-[15px] md:mt-16 md:flex-row md:items-center md:justify-between">
        <span className="text-ink-soft">{t('location')}</span>
        <span className="inline-flex items-center gap-2">
          <i className="status-dot" aria-hidden="true" />
          {t('status')}
        </span>
      </div>
      <div className="marquee reveal reveal-6 mt-14">
        <p className="sr-only">
          {t('marquee')}: {marqueeItems.join(', ')}.
        </p>
        {/* Dos copias seguidas: la cinta se desplaza la mitad y vuelve a empezar sin salto. */}
        <div className="marquee-track" aria-hidden="true">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
