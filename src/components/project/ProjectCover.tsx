import type { ReactNode } from 'react';
import Image, { getImageProps } from 'next/image';
import type { ProjectMeta } from '@/lib/content';

type Props = {
  meta: ProjectMeta;
  priority?: boolean;
  sizes: string;
  /** En la página del caso: destino de la transición de la tarjeta. */
  transitionTarget?: boolean;
  /** Algo encima de la imagen, dentro del marco (la flecha de la tarjeta). */
  children?: ReactNode;
};

type ImageBase = Omit<Parameters<typeof getImageProps>[0], 'src' | 'width' | 'height'>;

/**
 * Dos recortes distintos según el ancho. Sin `priority`: su preload no distingue anchos y bajaría
 * las dos imágenes; la portada prioritaria carga con `eager` y `fetchPriority`.
 */
function ArtDirectedImage({
  image,
  wide,
  narrow,
  priority,
}: {
  image: ImageBase;
  wide: string;
  narrow: NonNullable<ProjectMeta['coverMobile']>;
  priority: boolean;
}) {
  const loading = priority ? ('eager' as const) : ('lazy' as const);
  const { props: small } = getImageProps({ ...image, ...narrow, loading });
  const { props: big } = getImageProps({ ...image, src: wide, width: 1440, height: 900, loading });
  return (
    <picture>
      <source
        media="(max-width: 599px)"
        srcSet={small.srcSet}
        sizes={small.sizes}
        width={narrow.width}
        height={narrow.height}
      />
      <img {...big} alt={image.alt} />
    </picture>
  );
}

/** Portada 16:10 del caso: la captura, o un bloque tipográfico si no hay captura real. */
export function ProjectCover({
  meta,
  priority = false,
  sizes,
  transitionTarget = false,
  children,
}: Props) {
  const target = transitionTarget ? ' [view-transition-name:project-cover]' : '';
  if (meta.cover && meta.coverAlt) {
    const image = {
      alt: meta.coverAlt,
      sizes,
      quality: 70,
      fetchPriority: priority ? ('high' as const) : undefined,
      className: 'h-full w-full object-cover',
    };
    const mobile = meta.coverMobile;
    // Con versión vertical, el marco toma su proporción por debajo de 600 px.
    const ratio = mobile ? 'aspect-[981/2076] min-[600px]:aspect-[16/10]' : 'aspect-[16/10]';
    // Marco oscuro con esquinas de acento (.ph): las portadas se hicieron sobre fondo claro y así
    // no se funden ni desentonan con el negro (DESIGN.md 11.5).
    return (
      <div data-cover className={`ph ${ratio}${target}`}>
        {mobile ? (
          <ArtDirectedImage image={image} wide={meta.cover} narrow={mobile} priority={priority} />
        ) : (
          <Image
            {...image}
            alt={meta.coverAlt}
            src={meta.cover}
            width={1440}
            height={900}
            priority={priority}
          />
        )}
        {children}
      </div>
    );
  }
  return (
    <div data-cover aria-hidden="true" className={`ph flex aspect-[16/10] items-end p-6 md:p-8${target}`}>
      <span className="type-title">{meta.coverLabel ?? meta.title}</span>
      {children}
    </div>
  );
}
