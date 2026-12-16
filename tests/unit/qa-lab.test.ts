import { describe, expect, it } from 'vitest';
import { BUGS, LAST_RUN, TEST_CASES } from '@/data/qa-lab';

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

  it('tiene 5 bugs', () => {
    expect(BUGS).toHaveLength(5);
  });

  it('solo CP-10 lleva nota', () => {
    expect(TEST_CASES.filter((c) => c.note).map((c) => c.id)).toEqual(['CP-10']);
  });
});
