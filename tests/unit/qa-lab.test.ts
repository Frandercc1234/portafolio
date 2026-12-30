import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { BUGS, LAST_RUN, TEST_CASES } from '@/data/qa-lab';
import { CASES_BY_TYPE } from '@/lib/qa';

describe('datos del QA Lab', () => {
  it('tiene 29 casos con ID único de CP-01 a CP-29', () => {
    const expected = Array.from({ length: 29 }, (_, i) => `CP-${String(i + 1).padStart(2, '0')}`);
    expect(TEST_CASES.map((c) => c.id)).toEqual(expected);
  });

  it('el desglose 8 + 57 + 60 suma las 125 pruebas de la última corrida', () => {
    expect([LAST_RUN.api, LAST_RUN.mobile, LAST_RUN.desktop]).toEqual([8, 57, 60]);
    expect(LAST_RUN.api + LAST_RUN.mobile + LAST_RUN.desktop).toBe(LAST_RUN.total);
    expect(LAST_RUN.total).toBe(125);
  });

  it('los conteos por tipo salen de los datos y suman 29', () => {
    for (const { type, cases } of CASES_BY_TYPE) {
      expect(cases).toEqual(TEST_CASES.filter((c) => c.type === type));
    }
    expect(CASES_BY_TYPE.reduce((sum, g) => sum + g.cases.length, 0)).toBe(29);
  });

  it('cada bug tiene su par de imágenes en public/, de menos de 300 KB', () => {
    for (const bug of BUGS) {
      expect(bug.shots).toHaveLength(2);
      for (const shot of bug.shots ?? []) {
        const file = path.join(process.cwd(), 'public', shot.src);
        expect(existsSync(file), shot.src).toBe(true);
        expect(statSync(file).size).toBeLessThan(300 * 1024);
      }
    }
  });

  it('tiene 5 bugs', () => {
    expect(BUGS).toHaveLength(5);
  });

  it('solo CP-10 lleva nota', () => {
    expect(TEST_CASES.filter((c) => c.note).map((c) => c.id)).toEqual(['CP-10']);
  });
});
