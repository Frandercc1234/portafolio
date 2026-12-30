/** El nombre `comprobante-cr` no se parte en el guion al saltar de línea. */
export function TitleText({ text }: { text: string }) {
  return text.split(/(comprobante-cr:?)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
