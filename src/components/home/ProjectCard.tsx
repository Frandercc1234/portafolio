import { useTranslations } from 'next-intl';
import { TitleText } from '@/components/ui/TitleText';
import { TransitionLink } from '@/components/ui/TransitionLink';
import { ArrowIcon } from '@/components/ui/Icons';
import type { ProjectMeta } from '@/lib/content';
import { ProjectCover } from '@/components/project/ProjectCover';
import { ProjectLabel } from './ProjectLabel';

type Props = { meta: ProjectMeta; big?: boolean; flip?: boolean; priority?: boolean };

/**
 * Tarjeta de proyecto de la maqueta oscura: portada enmarcada (esquinas, brillo que sigue al
 * cursor y flecha en hover) y debajo, o al lado si es la grande, tipo y contexto, título, una
 * línea y dos tecnologías en acento. El enlace es el título; su ::after cubre toda la tarjeta.
 * La grande va lado a lado desde 1024 (apilada por debajo); `flip` pone ahí la portada a la
 * derecha, y en el DOM sigue yendo primero.
 */
export function ProjectCard({ meta, big = false, flip = false, priority = false }: Props) {
  const p = useTranslations('Project');
  const titleId = `project-${meta.slug}-title`;

  return (
    <div
      data-card
      className={`card group relative ${big ? 'card-big grid gap-4 md:gap-6 lg:grid-cols-12 lg:gap-12' : ''}`}
    >
      <div
        data-sr={big ? (flip ? 'right' : 'left') : 'up'}
        className={
          big ? (flip ? 'lg:col-start-6 lg:col-end-13 lg:row-start-1' : 'lg:col-span-7') : 'mb-5'
        }
      >
        <ProjectCover
          meta={meta}
          priority={priority}
          sizes={
            big
              ? '(min-width: 1440px) 727px, (min-width: 1024px) 52vw, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)'
              : '(min-width: 1440px) 628px, (min-width: 768px) 45vw, calc(100vw - 48px)'
          }
        >
          <span className="card-arrow" aria-hidden="true">
            <ArrowIcon />
          </span>
        </ProjectCover>
      </div>
      <div
        data-sr="up"
        className={
          big
            ? flip
              ? 'self-center lg:col-start-1 lg:col-end-6 lg:row-start-1'
              : 'self-center lg:col-start-8 lg:col-end-13'
            : undefined
        }
      >
        <ProjectLabel meta={meta} className="mb-2" />
        <h3 id={titleId} className="card-title">
          <TransitionLink
            href={`/projects/${meta.slug}`}
            aria-labelledby={titleId}
            className="after:absolute after:inset-0 after:z-10 after:rounded-image after:outline-offset-4 after:outline-accent focus-visible:outline-none! focus-visible:after:outline-2"
          >
            <span className="underline-draw">
              <TitleText text={meta.title} />
            </span>
          </TransitionLink>
        </h3>
        <p className={`mt-3 text-ink-soft ${big ? 'text-[17px] md:text-lg' : 'text-[17px]'} leading-normal`}>
          {meta.tagline}
        </p>
        <p className="mt-3 text-[15px] font-medium text-accent">{meta.cardStack.join(' · ')}</p>
        {meta.demoSleeps && <p className="mt-2 text-ink-soft">{p('wakeUp')}</p>}
      </div>
    </div>
  );
}
