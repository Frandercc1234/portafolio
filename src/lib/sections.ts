export type CaseSection = { title: string; body: string };

/** Parte el cuerpo de un caso por sus títulos `##`. No admite texto antes del primero. */
export function splitSections(content: string): CaseSection[] {
  const [before, ...chunks] = content.replace(/\r\n/g, '\n').split(/^## /m);
  if (before.trim()) throw new Error('El cuerpo del caso tiene texto antes del primer título ##');
  return chunks.map((chunk) => {
    const [title, ...rest] = chunk.split('\n');
    return { title: title.trim(), body: rest.join('\n').trim() };
  });
}
