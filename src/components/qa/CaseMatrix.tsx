import { useTranslations } from 'next-intl';
import type { Locale } from '@/lib/content';
import { CASES_BY_TYPE } from '@/lib/qa';
import { Inline } from './Inline';

/** Matriz de casos, un bloque plegable por tipo. El primero va abierto. */
export function CaseMatrix({ locale }: { locale: Locale }) {
  const t = useTranslations('QaLab');
  const row = 'grid grid-cols-[4rem_minmax(0,1fr)] border-b border-line py-3';

  return (
    <div className="border-t border-line">
      {CASES_BY_TYPE.map(({ type, cases }, i) => (
        <details key={type} open={i === 0} data-type={type}>
          <summary className="min-h-11 cursor-pointer border-b border-line py-3 marker:text-accent">
            <span className="font-medium">{t(`types.${type}`)}</span>{' '}
            <span className="text-ink-soft tabular-nums">
              {t('caseCount', { count: cases.length })}
            </span>
          </summary>
          <table aria-label={t(`types.${type}`)} role="table" className="block w-full">
            <thead role="rowgroup" className="sr-only">
              <tr role="row">
                <th role="columnheader" scope="col">
                  {t('columns.id')}
                </th>
                <th role="columnheader" scope="col">
                  {t('columns.case')}
                </th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="block">
              {cases.map((c) => (
                <tr key={c.id} role="row" className={row}>
                  <th
                    role="rowheader"
                    scope="row"
                    className="text-left text-[13px] leading-[1.9] font-medium whitespace-nowrap text-accent tabular-nums"
                  >
                    {c.id}
                  </th>
                  <td role="cell" className="text-[15px]">
                    <Inline text={c.name[locale]} />
                    {c.note && (
                      <span className="mt-1 block text-[13px] text-ink-soft">{c.note[locale]}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      ))}
    </div>
  );
}
