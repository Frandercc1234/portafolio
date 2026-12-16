import type { MetadataRoute } from 'next';
import { getProjects, LOCALES } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

/** Inicio, QA Lab y casos en los dos idiomas, cada URL con sus alternativas hreflang (incluida ella misma). */
export default function sitemap(): MetadataRoute.Sitemap {
  const cases = getProjects('en').map((p) => `/projects/${p.meta.slug}`);
  const paths = ['', '/qa', ...cases];
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`]));
    return LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: { languages },
    }));
  });
}
