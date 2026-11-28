import Image, { getImageProps } from 'next/image';
import type { ProjectMeta } from '@/lib/content';

type Props = {
  meta: ProjectMeta;
  priority?: boolean;
  sizes: string;
  /** En la página del caso: destino de la transición de la tarjeta. */
  transitionTarget?: boolean;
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
export function ProjectCover({ meta, priority = false, sizes, transitionTarget = false }: Props) {
  const target = transitionTarget ? ' [view-transition-name:project-cover]' : '';
  if (meta.cover && meta.coverAlt) {
    const image = {
      alt: meta.coverAlt,
      sizes,
      quality: 70,
      fetchPriority: priority ? ('high' as const) : undefined,
      className:
        'h-full w-full object-cover transition-transform duration-300 ease-out-strong group-hover:scale-[1.02]',
    };
    const mobile = meta.coverMobile;
    // Con versión vertical, el marco toma su proporción por debajo de 600 px.
    const ratio = mobile ? 'aspect-[981/1596] min-[600px]:aspect-[16/10]' : 'aspect-[16/10]';
    return (
      <div
        data-cover
        className={`relative ${ratio} overflow-hidden rounded-image bg-surface after:pointer-events-none after:absolute after:inset-0 after:rounded-image after:ring-1 after:ring-ink/10 after:ring-inset${target}`}
      >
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
      </div>
    );
  }
  return (
    <div
      data-cover
      aria-hidden="true"
      className={`flex aspect-[16/10] items-end rounded-image bg-surface p-6 md:p-8${target}`}
    >
      <span className="type-title">{meta.coverLabel ?? meta.title}</span>
    </div>
  );
}
