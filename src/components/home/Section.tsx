import type { ReactNode } from 'react';

type Props = {
  id: string;
  /** Número de la sección en la maqueta: (01) a (06). */
  index: number;
  title: string;
  last?: boolean;
  children: ReactNode;
};

/** Sección del inicio: índice en acento, h2 y contenido (maqueta oscura v4). */
export function Section({ id, index, title, last = false, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`sec ${last ? 'sec-last' : ''}`}>
      <div className="wrap">
        <SectionHeading id={id} index={index} title={title} />
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  id,
  index,
  title,
  className = 'sec-title',
}: {
  id: string;
  index: number;
  title: string;
  className?: string;
}) {
  return (
    <>
      <p className="idx" aria-hidden="true" data-sr="up">
        ({String(index).padStart(2, '0')})
      </p>
      <h2 id={`${id}-title`} className={className} data-sr="up">
        {title}
      </h2>
    </>
  );
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`}>{children}</p>;
}
