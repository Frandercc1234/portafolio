import { describe, expect, it } from 'vitest';
import { splitSections } from '@/lib/sections';

describe('splitSections', () => {
  it('parte por ## y deja los ### dentro de su sección', () => {
    expect(splitSections('\n## Uno\n\nTexto\n\n### Sub\n\nMás\r\n## Dos\r\n\r\nFin\r\n')).toEqual([
      { title: 'Uno', body: 'Texto\n\n### Sub\n\nMás' },
      { title: 'Dos', body: 'Fin' },
    ]);
  });

  it('falla si hay texto antes del primer título', () => {
    expect(() => splitSections('Suelto\n\n## Uno\n')).toThrow();
  });
});
