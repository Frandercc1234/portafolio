import type { Locale } from '@/lib/content';

/** Tecnología con su icono: el slug de simple-icons, o `rest` y `maestro` para los SVG propios. */
export type StackItem = { name: string; icon: string };

export type StackGroup = {
  id: 'frontend' | 'backend' | 'data' | 'quality' | 'infra';
  label: Record<Locale, string>;
  items: StackItem[];
};

// Los slugs son los de la maqueta oscura v4. Los SVG viven en public/icons/stack/ (los copia
// scripts/copiar-iconos.mjs desde simple-icons): la CSP no permite cargarlos de un CDN.
export const stackGroups: StackGroup[] = [
  {
    id: 'frontend',
    label: { en: 'Frontend', es: 'Frontend' },
    items: [
      { name: 'React', icon: 'react' },
      { name: 'React Native', icon: 'react' },
      { name: 'Expo', icon: 'expo' },
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind', icon: 'tailwindcss' },
    ],
  },
  {
    id: 'backend',
    label: { en: 'Backend', es: 'Backend' },
    items: [
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Java', icon: 'openjdk' },
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'RabbitMQ', icon: 'rabbitmq' },
      { name: 'REST', icon: 'rest' },
    ],
  },
  {
    id: 'data',
    label: { en: 'Data', es: 'Datos' },
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'pandas', icon: 'pandas' },
      { name: 'DuckDB', icon: 'duckdb' },
      { name: 'Streamlit', icon: 'streamlit' },
      { name: 'Plotly', icon: 'plotly' },
    ],
  },
  {
    id: 'quality',
    label: { en: 'Quality', es: 'Calidad' },
    items: [
      { name: 'Playwright', icon: 'playwright' },
      { name: 'Cypress', icon: 'cypress' },
      { name: 'Vitest', icon: 'vitest' },
      { name: 'Jest', icon: 'jest' },
      { name: 'Maestro', icon: 'maestro' },
      { name: 'GitHub Actions', icon: 'githubactions' },
    ],
  },
  {
    id: 'infra',
    label: { en: 'Infrastructure and observability', es: 'Infra y observabilidad' },
    items: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'Helm', icon: 'helm' },
      { name: 'Grafana', icon: 'grafana' },
      { name: 'OpenTelemetry', icon: 'opentelemetry' },
    ],
  },
];

/** Cinta del hero (maqueta): estas tecnologías, en este orden. */
export const marqueeItems = [
  'Next.js',
  'React',
  'React Native',
  'Expo',
  'TypeScript',
  'NestJS',
  'Spring Boot',
  'Java',
  'PostgreSQL',
  'Supabase',
  'Python',
  'DuckDB',
  'Playwright',
  'Cypress',
  'RabbitMQ',
  'GitHub Actions',
];
