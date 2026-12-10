// Versión vertical del diagrama de payments-service, para celular.
// Uso (desde la raíz): node design/maqueta-v2/diagrama-vertical.mjs
// El lienzo mide 654 de ancho: en la columna de 327 px (pantalla de 375) se ve a la mitad,
// así que los títulos de 32 quedan en 16 px y los textos de 26 en 13 px.
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { C, DEFS, FONTS, TEXT, arrow, assertTextFits, frame, VERSION } from './diagrama-datos.mjs';

const W = 654;
const H = 1384;
const HALF = 294;
const L = 28; // columna izquierda
const R = W - 28 - HALF; // columna derecha
const MID = (W - 420) / 2;

function node(x, y, w, h, titles, lines, { accent = false, linesAt = 80 } = {}) {
  const cx = x + w / 2;
  return `<g data-w="${w}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.paper}" stroke="${accent ? C.accent : C.ink}" stroke-width="${accent ? 3 : 1.5}"/>
  ${titles.map((l, i) => `<text x="${cx}" y="${y + (titles.length > 1 ? 40 + i * 36 : 44)}" class="t">${l}</text>`).join('')}
  ${lines.map((l, i) => `<text x="${cx}" y="${y + linesAt + i * 32}" class="s">${l}</text>`).join('')}</g>`;
}
// Los textos largos de las cajas angostas van en dos líneas; las palabras no cambian.
const afterComma = (s) => s.replace(', ', ',|').split('|');
const afterFirstWord = (s) => s.replace(' ', '|').split('|');

const diagram = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>.t{font:500 32px News;fill:${C.ink};text-anchor:middle}.s{font:400 26px Schib;fill:${C.soft};text-anchor:middle}</style>
${DEFS}
<rect width="${W}" height="${H}" fill="${C.surface}"/>
${frame({ x: 12, y: 196, w: 630, h: 1176, label: t.frame, size: 26, labelX: W / 2, labelY: 1356, anchor: 'middle' })}
${node(L, 20, HALF, 148, afterFirstWord(t.merchant[0]), [t.merchant[1]], { linesAt: 120 })}
${node(R, 20, HALF, 148, [t.provider[0]], afterComma(t.provider[1]))}
${node(L, 268, HALF, 100, [t.keycloak[0]], [t.keycloak[1]])}
${node(R, 268, HALF, 100, [t.api[0]], [t.api[1]])}
${node(MID, 416, 420, 100, [t.db[0]], [t.db[1]], { accent: true })}
${node(MID, 564, 420, 100, [t.relay[0]], [t.relay[1]], { accent: true })}
${node(MID, 712, 420, 100, [t.rabbit[0]], [t.rabbit[1]], { accent: true })}
${node(L, 860, HALF, 132, [t.notif[0]], t.notif[1].split(' '))}
${node(R, 860, HALF, 132, [t.dlq[0]], [t.dlq[1]])}
${node(L, 1040, HALF, 100, [t.notifDb[0]], [t.notifDb[1]])}
${node(L, 1196, W - 2 * L, 132, [t.obs[0]], t.obs[1].replace('Tempo, ', 'Tempo,|').split('|'))}
${arrow(`M${L + 110} 176 V260`, false, true)}
${arrow(`M${L + 240} 168 C${L + 240} 220 ${R + 70} 200 ${R + 70} 260`)}
${arrow(`M${R + 190} 168 V260`)}
${arrow(`M${R + 120} 368 C${R + 120} 394 ${W / 2 + 80} 388 ${W / 2 + 80} 408`, true)}
${arrow(`M${W / 2} 516 V556`, true)}
${arrow(`M${W / 2} 664 V704`, true)}
${arrow(`M${W / 2 - 70} 812 C${W / 2 - 70} 836 ${L + 147} 832 ${L + 147} 852`, true)}
${arrow(`M${W / 2 + 70} 812 C${W / 2 + 70} 836 ${R + 147} 832 ${R + 147} 852`)}
${arrow(`M${L + 147} 992 V1032`)}
</svg>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1.5 });
for (const [lang, name] of [
  ['en', `portada-vertical-${VERSION}`],
  ['es', `portada-vertical-${VERSION}.es`],
]) {
  await page.setContent(`<style>${FONTS}body{margin:0}</style>${diagram(TEXT[lang])}`);
  await page.evaluate(() => document.fonts.ready);
  await assertTextFits(page, lang);
  const info = await sharp(await page.screenshot())
    .webp({ quality: 86 })
    .toFile(`public/projects/payments-service/${name}.webp`);
  console.log(name, info.width, info.height, Math.round(info.size / 1024), 'KB');
}
await browser.close();
