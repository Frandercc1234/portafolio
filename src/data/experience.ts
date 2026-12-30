import type { Locale } from '@/lib/content';

type Text = Record<Locale, string>;

export type TimelineEntry = {
  id: string;
  period: Text;
  title: Text;
  detail: Text;
};

export const timeline: TimelineEntry[] = [
  {
    id: 'asada-gamalotal',
    period: { en: 'Jul 2025 – Dec 2025', es: 'Jul 2025 – Dic 2025' },
    title: { en: 'ASADA Gamalotal', es: 'ASADA Gamalotal' },
    detail: { en: 'Professional internship.', es: 'Práctica profesional.' },
  },
  {
    id: 'nicoya-zmt',
    period: { en: '2024 – 2025', es: '2024 – 2025' },
    title: { en: 'Municipalidad de Nicoya', es: 'Municipalidad de Nicoya' },
    detail: {
      en: 'University project for the Maritime Zone department.',
      es: 'Proyecto universitario para el departamento de Zona Marítimo Terrestre.',
    },
  },
  {
    id: 'education',
    period: { en: '2026', es: '2026' },
    title: {
      en: 'Systems Engineering, Universidad Nacional',
      es: 'Ingeniería en Sistemas, Universidad Nacional',
    },
    detail: { en: '', es: '' },
  },
];

export const certifications: Text = {
  en: 'DataCamp (Associate level): Data Analyst, Data Engineer, Python Developer, SQL, AI Engineer for Developers. Scrum Fundamentals Certified. PM4R Practitioner (IDB).',
  es: 'DataCamp (nivel Associate): Data Analyst, Data Engineer, Python Developer, SQL, AI Engineer for Developers. Scrum Fundamentals Certified. PM4R Practitioner del BID.',
};

export const languages: Text = {
  en: 'Spanish, native. English, B2.',
  es: 'Español, nativo. Inglés, B2.',
};
