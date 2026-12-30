import { useLocale, useTranslations } from 'next-intl';
import { MaestroIcon, RestIcon } from '@/components/ui/Icons';
import { stackGroups } from '@/data/stack';
import type { Locale } from '@/lib/content';
import { Section } from './Section';

/** Icono del recuadro: máscara de simple-icons, o un SVG propio donde no hay. */
function TileIcon({ icon }: { icon: string }) {
  if (icon === 'rest') return <RestIcon className="tile-rest" />;
  if (icon === 'maestro') return <MaestroIcon className="tile-rest" />;
  return <i aria-hidden="true" className={`tile-icon si-${icon}`} />;
}

/**
 * Stack (04): cinco grupos con un recuadro por tecnología y su icono delante. Los iconos son los
 * SVG de simple-icons copiados a public/icons/stack/, pintados en un color con CSS `mask`.
 */
export function Stack() {
  const t = useTranslations('Home.stack');
  const locale = useLocale() as Locale;

  return (
    <Section id="stack" index={4} title={t('title')}>
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stackGroups.map((group) => (
          // En la fila de 5 (desde 1280) los grupos comparten filas: los recuadros arrancan alineados
          // aunque un título ocupe dos líneas.
          <div
            key={group.id}
            className="border-t border-line pt-4 xl:row-span-2 xl:grid xl:grid-rows-subgrid xl:gap-y-0"
          >
            <h3 data-sr="up" className="mb-[18px] text-2xl tracking-[-0.01em]">
              {group.label[locale]}
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 self-start lg:grid-cols-1">
              {group.items.map(({ name, icon }) => (
                <li
                  key={name}
                  data-sr="pop"
                  // "OpenTelemetry" no cabe en media columna: en infra ocupa la fila entera.
                  className={`tile${name === 'OpenTelemetry' ? ' col-span-2 lg:col-span-1' : ''}`}
                >
                  <TileIcon icon={icon} />
                  <span className="min-w-0">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
