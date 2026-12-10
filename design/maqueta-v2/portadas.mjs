// Genera las 5 portadas (el diagrama sale en inglés y en español) con el mismo marco, más el diagrama de payments-service.
// Uso (desde la raíz): node design/maqueta-v2/capturar-fuentes.mjs && node design/maqueta-v2/portadas.mjs
// Solo algunas (el diagrama no necesita las capturas de origen): node design/maqueta-v2/portadas.mjs payments-service
import fs from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { C, DEFS, FONTS, TEXT, VERSION, arrow, assertTextFits, b64, frame } from './diagrama-datos.mjs';

const SRC = 'design/capturas/maqueta-v2';
const OUT = 'design/maqueta-v2/portadas';
// Diagrama horizontal: los actores externos arriba; abajo, lo que se despliega.
const X = [80, 540, 1000]; // columnas
function node(x, y, [title, sub], { accent = false, w = 360 } = {}) {
  return `<g data-w="${w}"><rect x="${x}" y="${y}" width="${w}" height="112" rx="10" fill="${C.surface}" stroke="${accent ? C.accent : C.ink}" stroke-width="${accent ? 3 : 1.5}"/>
  <text x="${x + w / 2}" y="${y + 52}" class="t">${title}</text>
  <text x="${x + w / 2}" y="${y + 90}" class="s">${sub}</text></g>`;
}
const diagram = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="900" viewBox="0 0 1440 900">
<style>.t{font:500 34px News;fill:${C.ink};text-anchor:middle}.s{font:400 25px Schib;fill:${C.soft};text-anchor:middle}</style>
${DEFS}
<rect width="1440" height="900" fill="${C.paper}"/>
${frame({ x: 48, y: 192, w: 1344, h: 676, label: t.frame, size: 25, labelX: 1360, labelY: 232, anchor: 'end' })}
${node(X[0], 40, t.merchant)}
${node(X[1], 40, t.provider)}
${node(X[0], 262, t.keycloak)}
${node(X[1], 262, t.api)}
${node(X[2], 262, t.db, { accent: true })}
${node(X[0], 426, t.notif)}
${node(X[1], 426, t.rabbit, { accent: true })}
${node(X[2], 426, t.relay, { accent: true })}
${node(X[0], 590, t.notifDb)}
${node(X[1], 590, t.dlq)}
${node(X[0], 738, t.obs, { w: 1280 })}
${arrow('M260 152 V254', false, true)}
${arrow('M440 112 C510 130 560 180 620 256')}
${arrow('M720 152 V254')}
${arrow('M900 318 H992', true)}
${arrow('M1180 374 V418', true)}
${arrow('M1000 482 H908', true)}
${arrow('M540 482 H448', true)}
${arrow('M720 538 V582')}
${arrow('M260 538 V582')}
</svg>`;

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(SRC, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
for (const lang of ['en', 'es']) {
  await page.setContent(`<style>${FONTS}body{margin:0}</style>${diagram(TEXT[lang])}`);
  await page.evaluate(() => document.fonts.ready);
  await assertTextFits(page, lang);
  await page.screenshot({ path: `${SRC}/fuente-payments-${lang}.png` });
}

// Las 5 portadas a 1440x900 (16:10), a sangre.
const sources = {
  purareserva: 'public/projects/purareserva/cover.webp',
  'payments-service': `${SRC}/fuente-payments-en.png`,
  'payments-service.es': `${SRC}/fuente-payments-es.png`,
  'nicoya-zmt': `${SRC}/fuente-nicoya.png`,
  'pipeline-bccr': 'public/projects/pipeline-bccr/cover.webp',
  'asada-gamalotal': `${SRC}/fuente-asada.png`,
};
const only = process.argv.slice(2);
for (const [slug, file] of Object.entries(sources)) {
  if (only.length && !only.includes(slug.replace('.es', ''))) continue;
  const mime = file.endsWith('.png') ? 'png' : 'webp';
  // Las capturas (casi todas claras) van a sangre: llenan la portada de borde a borde, sin placa
  // oscura ni filete, para que sobre el fondo negro no quede una franja alrededor del bloque blanco.
  // El diagrama de payments-service ya es oscuro y también ocupa todo el cuadro.
  await page.setContent(`<style>body{margin:0;width:1440px;height:900px;overflow:hidden;background:${C.surface}}
  img{position:absolute;inset:0;width:1440px;height:900px;object-fit:cover;object-position:top}</style>
  <img src="data:image/${mime};base64,${b64(file)}">`);
  await page.evaluate(() => document.images[0].decode());
  const png = await page.screenshot();
  const info = await sharp(png).webp({ quality: 82 }).toFile(`${OUT}/${slug}.webp`);
  // Se publican todas con el sufijo de versión (portada-v3.webp, portada-v3.es.webp), para que la
  // caché del optimizador de imágenes no sirva la portada anterior.
  const [base, lang] = slug.split('.');
  const name = `portada-${VERSION}${lang ? `.${lang}` : ''}`;
  fs.copyFileSync(`${OUT}/${slug}.webp`, `public/projects/${base}/${name}.webp`);
  console.log(slug, info.width, info.height, Math.round(info.size / 1024), 'KB');
}
await browser.close();
