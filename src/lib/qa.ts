import { TEST_CASES, type CaseType } from '@/data/qa-lab';

export const CASE_TYPES: CaseType[] = ['e2e', 'regression', 'a11y', 'api'];

/** Casos de cada tipo, contados desde los datos. */
export const CASES_BY_TYPE = CASE_TYPES.map((type) => ({
  type,
  cases: TEST_CASES.filter((c) => c.type === type),
}));
