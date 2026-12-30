// Copia a public/icons/stack/ los SVG de simple-icons que usa el stack del inicio y escribe
// src/app/stack-icons.css con una clase por icono.
// La CSP solo permite 'self': los iconos se sirven desde el sitio, nunca desde un CDN.
// Uso: node scripts/copiar-iconos.mjs
import fs from 'node:fs';
import path from 'node:path';

// Los mismos slugs que src/data/stack.ts (REST y Maestro usan un SVG propio, en línea).
const SLUGS = [
  'react',
  'nextdotjs',
  'expo',
  'typescript',
  'tailwindcss',
  'nestjs',
  'openjdk',
  'springboot',
  'supabase',
  'postgresql',
  'rabbitmq',
  'python',
  'pandas',
  'duckdb',
  'streamlit',
  'plotly',
  'playwright',
  'cypress',
  'vitest',
  'jest',
  'githubactions',
  'docker',
  'kubernetes',
  'helm',
  'grafana',
  'opentelemetry',
];

const src = path.resolve('node_modules/simple-icons/icons');
const out = path.resolve('public/icons/stack');
fs.mkdirSync(out, { recursive: true });

for (const slug of SLUGS) {
  fs.copyFileSync(path.join(src, `${slug}.svg`), path.join(out, `${slug}.svg`));
}

const { version } = JSON.parse(fs.readFileSync('node_modules/simple-icons/package.json', 'utf8'));
fs.writeFileSync(
  path.join(out, 'LICENSE.txt'),
  `Iconos de simple-icons ${version} (https://simpleicons.org), licencia CC0 1.0.\n` +
    'Las marcas pertenecen a sus dueños; se usan solo para nombrar la tecnología.\n',
);
// Una clase por icono (sin estilos en línea en los componentes): .si-react { --icon: url(...) }.
fs.writeFileSync(
  path.resolve('src/app/stack-icons.css'),
  '/* Generado por scripts/copiar-iconos.mjs: no editar a mano. */\n' +
    SLUGS.map((slug) => `.si-${slug} {\n  --icon: url('/icons/stack/${slug}.svg');\n}\n`).join(''),
);
console.log(`${SLUGS.length} iconos copiados de simple-icons ${version}`);
