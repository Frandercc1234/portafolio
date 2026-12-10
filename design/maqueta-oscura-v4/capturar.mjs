// Saca capturas de página completa de la maqueta a 375 y 1440, sin intro y con todo aparecido.
// Uso: node design/maqueta-oscura-v4/capturar.mjs
import { chromium } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const dir = path.resolve('design/maqueta-oscura-v4');
const out = path.resolve('design/capturas/maqueta-oscura-v4');
fs.mkdirSync(out, { recursive: true });

const pages = [
  ['inicio', 'index.html'],
  ['caso-purareserva', 'caso.html'],
];
const sizes = [
  [1440, 900],
  [375, 812],
];

const browser = await chromium.launch();
for (const [w, h] of sizes) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  for (const [name, file] of pages) {
    // ?intro=0 salta la intro y ?static muestra todo lo que aparece al bajar.
    await page.goto(`${pathToFileURL(path.join(dir, file)).href}?intro=0&static`, {
      waitUntil: 'networkidle',
    });
    await page.waitForTimeout(2000);
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const target = path.join(out, `${name}-${w}.png`);
    await page.screenshot({ path: target, fullPage: true });
    console.log(`${name} ${w}: overflowX=${overflow}px`);
  }
  await ctx.close();
}
await browser.close();
