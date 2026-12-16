import { useTranslations } from 'next-intl';
import { TEST_CASES } from '@/data/qa-lab';
import type { Locale } from '@/lib/content';
import { Inline } from './Inline';

/**
 * Matriz de casos. Desde 768 px es una tabla de tres columnas; en celular cada fila se apila (ID y
 * caso en una línea, tipo debajo). Los `role` explícitos conservan la semántica de tabla, que
 * algunos navegadores pierden al cambiar `display`.
 */
export function CaseMatrix({ locale, labelledBy }: { locale: Locale; labelledBy: string }) {
  const t = useTranslations('QaLab');
  const row = 'grid grid-cols-[4rem_minmax(0,1fr)] border-b border-line py-3 md:table-row md:py-0';
  const cell = 'md:table-cell md:border-b md:border-line md:py-3 md:align-baseline';

  return (
    <table role="table" aria-labelledby={labelledBy} className="block w-full md:table">
      <thead role="rowgroup" className="sr-only">
        <tr role="row">
          <th role="columnheader" scope="col">
            {t('columns.id')}
          </th>
          <th role="columnheader" scope="col">
            {t('columns.case')}
          </th>
          <th role="columnheader" scope="col">
            {t('columns.type')}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="block border-t border-line md:table-row-group">
        {TEST_CASES.map((c) => (
          <tr key={c.id} role="row" className={row}>
            <th
              role="rowheader"
              scope="row"
              className={`${cell} text-left text-[13px] leading-[1.9] font-medium whitespace-nowrap text-accent tabular-nums md:w-20`}
            >
              {c.id}
            </th>
            <td role="cell" className={`${cell} text-[15px] md:pr-4`}>
              <Inline text={c.name[locale]} />
              {c.note && (
                <span className="mt-1 block text-[13px] text-ink-soft">{c.note[locale]}</span>
              )}
            </td>
            <td role="cell" className={`${cell} eyebrow col-start-2 mt-1 md:mt-0 md:w-32`}>
              {t(`types.${c.type}`)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
