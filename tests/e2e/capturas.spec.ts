import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { revealAll, skipIntro } from './helpers';

// Capturas de página completa para revisión (no comparan nada). Sin la intro y con todo aparecido,
// para compararlas con design/capturas/maqueta-oscura-v4/.
const OUT = path.join(process.cwd(), 'design', 'capturas');

for (const locale of ['en', 'es']) {
  test(`captura del inicio (${locale})`, async ({ page }, testInfo) => {
    fs.mkdirSync(OUT, { recursive: true });
    await skipIntro(page);
    // El widget de Turnstile mantiene conexiones abiertas: no se espera a networkidle.
    await page.goto(`/${locale}`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await revealAll(page);
    await page.waitForTimeout(500);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, 'scroll horizontal').toBeLessThanOrEqual(0);
    const width = testInfo.project.name === 'mobile' ? 375 : 1440;
    await page.screenshot({
      path: path.join(OUT, `inicio-${locale}-${width}.png`),
      fullPage: true,
    });
  });
}

for (const slug of ['comprobante-cr', 'purareserva']) {
  for (const locale of ['en', 'es']) {
    test(`captura del caso ${slug} (${locale})`, async ({ page }, testInfo) => {
      fs.mkdirSync(OUT, { recursive: true });
      await skipIntro(page);
      await page.goto(`/${locale}/projects/${slug}`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await revealAll(page);
      await page.waitForTimeout(500);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, 'scroll horizontal').toBeLessThanOrEqual(0);
      const width = testInfo.project.name === 'mobile' ? 375 : 1440;
      await page.screenshot({
        path: path.join(OUT, `caso-${slug}-${locale}-${width}.png`),
        fullPage: true,
      });
    });
  }
}

for (const locale of ['en', 'es']) {
  test(`captura del QA Lab y del footer (${locale})`, async ({ page }, testInfo) => {
    fs.mkdirSync(OUT, { recursive: true });
    await skipIntro(page);
    await page.goto(`/${locale}/qa`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await revealAll(page);
    await page.waitForTimeout(500);
    const width = testInfo.project.name === 'mobile' ? 375 : 1440;
    await page.screenshot({ path: path.join(OUT, `qa-${locale}-${width}.png`), fullPage: true });
    await page
      .locator('footer')
      .screenshot({ path: path.join(OUT, `footer-${locale}-${width}.png`) });
  });
}
