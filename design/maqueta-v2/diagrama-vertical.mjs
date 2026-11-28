// Versión vertical del diagrama de payments-service, para celular.
// Uso (desde la raíz): node design/maqueta-v2/diagrama-vertical.mjs
// El lienzo mide 654 de ancho: en la columna de 327 px (pantalla de 375) se ve a la mitad,
// así que los títulos de 32 quedan en 16 px y los textos de 26 en 13 px.
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { C, FONTS, TEXT, head } from './diagrama-datos.mjs';

const W = 654;
const H = 1064;
const HALF = 300;
const L = 16; // columna izquierda
const R = W - 16 - HALF; // columna derecha
const MID = (W - 420) / 2;

function node(x, y, w, h, title, lines, accent = false) {
  const cx = x + w / 2;
  return `<g data-w="${w}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.paper}" stroke="${accent ? C.accent : C.ink}" stroke-width="${accent ? 3 : 1.5}"/>
  <text x="${cx}" y="${y + 44}" class="t">${title}</text>
  ${lines.map((l, i) => `<text x="${cx}" y="${y + 80 + i * 32}" class="s">${l}</text>`).join('')}</g>`;
}
const arrow = (d, accent = false) =>
  `<path d="${d}" fill="none" stroke="${accent ? C.accent : C.soft}" stroke-width="${accent ? 4 : 2.5}" marker-end="url(#${accent ? 'a' : 'g'})"/>`;
// Los textos largos de las cajas angostas van en dos líneas; las palabras no cambian.
const split = (s) => s.replace(', ', ',|').split('|');

const diagram = ([
  client,
  provider,
  api,
  db,
  relay,
  rabbit,
  notif,
  notifDb,
  dlq,
]) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>.t{font:500 32px News;fill:${C.ink};text-anchor:middle}.s{font:400 26px Schib;fill:${C.soft};text-anchor:middle}</style>
<defs>${head('g', C.soft)}${head('a', C.accent)}</defs>
<rect width="${W}" height="${H}" fill="${C.surface}"/>
${node(L, 20, HALF, 132, client[0], [client[1]])}
${node(R, 20, HALF, 132, provider[0], split(provider[1]))}
${node(MID, 196, 420, 100, api[0], [api[1]])}
${node(MID, 340, 420, 100, db[0], [db[1]], true)}
${node(MID, 484, 420, 100, relay[0], [relay[1]], true)}
${node(MID, 628, 420, 100, rabbit[0], [rabbit[1]], true)}
${node(L, 772, HALF, 132, notif[0], notif[1].split(' '))}
${node(R, 772, HALF, 132, dlq[0], [dlq[1]])}
${node(L, 948, HALF, 100, notifDb[0], [notifDb[1]])}
${arrow(`M${L + 150} 152 C${L + 150} 176 ${W / 2 - 70} 170 ${W / 2 - 70} 190`)}
${arrow(`M${R + 150} 152 C${R + 150} 176 ${W / 2 + 70} 170 ${W / 2 + 70} 190`)}
${arrow(`M${W / 2} 296 V332`, true)}
${arrow(`M${W / 2} 440 V476`, true)}
${arrow(`M${W / 2} 584 V620`, true)}
${arrow(`M${W / 2 - 70} 728 C${W / 2 - 70} 752 ${L + 150} 744 ${L + 150} 764`, true)}
${arrow(`M${W / 2 + 70} 728 C${W / 2 + 70} 752 ${R + 150} 744 ${R + 150} 764`)}
${arrow(`M${L + 150} 904 V940`)}
</svg>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5 });
for (const [lang, name] of [
  ['en', 'portada-vertical'],
  ['es', 'portada-vertical.es'],
]) {
  await page.setContent(`<style>${FONTS}body{margin:0}</style>${diagram(TEXT[lang])}`);
  await page.evaluate(() => document.fonts.ready);
  // Ningún texto puede salirse de su caja.
  const wide = await page.evaluate(() =>
    [...document.querySelectorAll('g')].flatMap((g) =>
      [...g.querySelectorAll('text')]
        .filter((t) => t.getComputedTextLength() > Number(g.dataset.w) - 12)
        .map((t) => t.textContent),
    ),
  );
  if (wide.length) throw new Error(`Texto fuera de la caja (${lang}): ${wide.join(', ')}`);
  const info = await sharp(await page.screenshot())
    .webp({ quality: 86 })
    .toFile(`public/projects/payments-service/${name}.webp`);
  console.log(name, info.width, info.height, Math.round(info.size / 1024), 'KB');
}
await browser.close();
