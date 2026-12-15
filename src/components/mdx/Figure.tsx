import Image, { getImageProps } from 'next/image';

// Las medidas llegan como texto: el MDX no admite expresiones de JavaScript.
type Props = {
  src: string;
  alt: string;
  caption?: string;
  width?: string;
  height?: string;
  /** Otro dibujo para menos de 600 px (un diagrama vertical), con sus medidas. */
  mobileSrc?: string;
  mobileWidth?: string;
  mobileHeight?: string;
};

/** Figura del caso: solo imágenes de public/projects, en toda la columna, más anchas que el texto. */
export function Figure({
  src,
  alt,
  caption,
  width = '1440',
  height = '900',
  mobileSrc,
  mobileWidth,
  mobileHeight,
}: Props) {
  for (const path of [src, mobileSrc]) {
    if (path !== undefined && !path.startsWith('/projects/')) {
      throw new Error(`Figure solo acepta imágenes de /projects/: ${path}`);
    }
  }
  const image = {
    alt,
    sizes: '(min-width: 1440px) 845px, (min-width: 1024px) 66vw, calc(100vw - 48px)',
    className: 'h-auto w-full rounded-image border border-line',
  };
  const big = { ...image, src, width: Number(width), height: Number(height) };
  return (
    <figure className="case-fig">
      {mobileSrc ? (
        <picture>
          <source
            media="(max-width: 599px)"
            srcSet={
              getImageProps({
                ...image,
                src: mobileSrc,
                width: Number(mobileWidth),
                height: Number(mobileHeight),
              }).props.src
            }
            width={mobileWidth}
            height={mobileHeight}
          />
          <img {...getImageProps(big).props} alt={alt} />
        </picture>
      ) : (
        <Image {...big} alt={alt} />
      )}
      {caption && <figcaption className="fs-label mt-2 text-ink-soft">{caption}</figcaption>}
    </figure>
  );
}
