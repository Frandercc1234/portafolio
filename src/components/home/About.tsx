import { useTranslations } from 'next-intl';
import { SectionHeading } from './Section';

const FACTS = ['now', 'looking', 'before'] as const;

/**
 * About me (01), justo después del hero: título a la izquierda y el párrafo en serif a la derecha;
 * debajo, a todo el ancho, Now / Looking for / Before (tres columnas desde 1024).
 */
export function About() {
  const t = useTranslations('Home.about');
  const hero = useTranslations('Home.hero');

  return (
    <section id="about" aria-labelledby="about-title" className="sec">
      <div className="wrap grid gap-6 lg:grid-cols-[410px_1fr]">
        <div>
          <SectionHeading id="about" index={1} title={t('title')} className="text-[32px] md:text-5xl" />
        </div>
        <p
          data-sr="up"
          className="max-w-[40ch] font-serif text-2xl leading-[1.35] font-medium md:text-[30px]"
        >
          {t('text')}
        </p>
        <dl className="mt-4 grid md:mt-10 lg:col-span-2 lg:grid-cols-3 lg:gap-12">
          {FACTS.map((fact) => (
            <div key={fact} data-sr="up" className="border-t border-line pt-6 pb-2">
              <dt className="mb-3.5 text-[13px] leading-[1.3] font-medium tracking-[0.12em] text-accent uppercase md:text-sm">
                {hero(`facts.${fact}.label`)}
              </dt>
              <dd className="max-w-[36ch] text-[19px] leading-[1.55] text-ink/[0.82] lg:text-xl">
                {hero(`facts.${fact}.text`)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
