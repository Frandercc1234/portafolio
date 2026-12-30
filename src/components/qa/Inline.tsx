/** Texto de `data/qa-lab.ts`: lo que va entre acentos graves se muestra como código. */
export function Inline({ text }: { text: string }) {
  return text.split('`').map((part, i) => (i % 2 ? <code key={i} className={part === 'comprobante-cr' || part === 'purareserva-mobile' ? 'whitespace-nowrap' : undefined}>
        {part}
      </code> : part));
}
