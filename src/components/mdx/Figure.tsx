import Image from 'next/image';

type Props = { src: string; alt: string; caption?: string };

/** Figura del caso: solo imágenes de public/projects, en toda la columna, más anchas que el texto. */
export function Figure({ src, alt, caption }: Props) {
  if (!src.startsWith('/projects/')) {
    throw new Error(`Figure solo acepta imágenes de /projects/: ${src}`);
  }
  return (
    <figure className="case-fig">
      <Image
        src={src}
        alt={alt}
        width={1440}
        height={900}
        sizes="(min-width: 1440px) 845px, (min-width: 1024px) 66vw, calc(100vw - 48px)"
        className="h-auto w-full rounded-image border border-line"
      />
      {caption && <figcaption className="fs-label mt-2 text-ink-soft">{caption}</figcaption>}
    </figure>
  );
}
