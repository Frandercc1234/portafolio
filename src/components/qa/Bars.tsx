import { useTranslations } from 'next-intl';
import { LAST_RUN, TEST_CASES } from '@/data/qa-lab';
import { CASES_BY_TYPE } from '@/lib/qa';

// Un color por parte, todos tokens. El valor va además escrito en la leyenda.
const FILL = ['fill-accent', 'fill-ink', 'fill-ink-soft'];
const BG = ['bg-accent', 'bg-ink', 'bg-ink-soft', 'border border-accent'];

function Legend({ items, colors }: { items: [number, string][]; colors: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
      {items.map(([value, label], i) => (
        <li key={label} className="flex items-center gap-2">
          <span aria-hidden="true" className={`size-3 rounded-[3px] ${colors[i]}`} />
          <span>
            <span className="font-medium tabular-nums">{value}</span>{' '}
            <span className="text-ink-soft">{label}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Las pruebas de la última corrida por parte y los casos del plan por tipo. */
export function Bars() {
  const t = useTranslations('QaLab');
  const parts: [number, string][] = [
    [LAST_RUN.api, t('bar.api')],
    [LAST_RUN.mobile, t('bar.mobile')],
    [LAST_RUN.desktop, t('bar.desktop')],
  ];
  const types = CASES_BY_TYPE.map(
    ({ type, cases }) => [cases.length, t(`types.${type}`)] as [number, string],
  );
  const offsets = parts.map((_, i) => parts.slice(0, i).reduce((sum, [value]) => sum + value, 0));
  const percent = (value: number) => `${(value / LAST_RUN.total) * 100}%`;

  return (
    <div data-sr="up" className="mt-8 grid gap-8 lg:mt-6 lg:grid-cols-1 lg:gap-6 xl:grid-cols-2">
      <div data-bar="tests">
        <p className="eyebrow">{t('bar.tests', { total: LAST_RUN.total })}</p>
        <svg aria-hidden="true" className="mt-3 h-4 w-full rounded-[4px]">
          {parts.map(([value, label], i) => (
            <rect
              key={label}
              x={percent(offsets[i])}
              width={percent(value)}
              height="100%"
              className={`${FILL[i]} stroke-paper stroke-2`}
            />
          ))}
        </svg>
        <Legend items={parts} colors={BG} />
      </div>
      <div data-bar="cases">
        <p className="eyebrow">{t('bar.cases', { total: TEST_CASES.length })}</p>
        <div aria-hidden="true" className="mt-3 flex h-4 gap-[2px]">
          {CASES_BY_TYPE.flatMap(({ cases }, i) =>
            cases.map((c) => <span key={c.id} className={`flex-1 rounded-[2px] ${BG[i]}`} />),
          )}
        </div>
        <Legend items={types} colors={BG} />
      </div>
    </div>
  );
}
