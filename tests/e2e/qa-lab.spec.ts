import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { finishAnimations, revealAll, skipIntro } from './helpers';

const LOCALES = ['en', 'es'] as const;

test.beforeEach(async ({ page }) => {
  await skipIntro(page);
});

for (const locale of LOCALES) {
  test(`/${locale}/qa carga con las cifras, 29 casos, 5 bugs y los límites`, async ({ page }) => {
    const res = await page.goto(`/${locale}/qa`);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('QA Lab');
    const main = page.locator('#main');
    for (const value of ['125', '29', '5']) {
      await expect(main.getByText(value, { exact: true })).toBeVisible();
    }
    await expect(main.locator('tbody tr')).toHaveCount(29);
    await expect(main.locator('ol > li')).toHaveCount(5);
    const limits = main.locator('[data-limits]');
    await limits.scrollIntoViewIfNeeded();
    await expect(limits).toBeVisible();
    await expect(limits.locator('li')).toHaveCount(6);
  });

  test(`el enlace del footer llega al QA Lab (${locale})`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const link = page.locator('footer').getByRole('link', { name: 'QA Lab' });
    const box = await link.boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    expect(box?.width).toBeGreaterThanOrEqual(44);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/qa$`));
    await expect(page.locator('h1')).toHaveText('QA Lab');
  });

  test(`el enlace del caso qa-cypress llega al QA Lab (${locale})`, async ({ page }) => {
    await page.goto(`/${locale}/projects/qa-cypress`);
    await page.locator('article').getByRole('link', { name: 'QA Lab' }).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/qa$`));
    await expect(page.locator('h1')).toHaveText('QA Lab');
  });

  test(`axe: sin violaciones serias ni críticas en /${locale}/qa`, async ({ page }) => {
    await page.goto(`/${locale}/qa`);
    await page.evaluate(() => document.fonts.ready);
    await finishAnimations(page);
    await revealAll(page);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const serious = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(serious.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} nodos`)).toEqual([]);
  });

  test(`/${locale}/qa no se desplaza en horizontal de 320 a 1440 px`, async ({ page }) => {
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/${locale}/qa`);
      await page.evaluate(() => document.fonts.ready);
      const size = await page.evaluate(() => ({
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      expect(size.scroll, `a ${width} px`).toBeLessThanOrEqual(size.client);
    }
  });
}

test('el selector de idioma conserva /qa', async ({ page }) => {
  await page.goto('/en/qa');
  await page
    .getByRole('navigation', { name: 'Language' })
    .getByRole('link', { name: 'es' })
    .click();
  await expect(page).toHaveURL(/\/es\/qa$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
});

test('una ruta inexistente bajo /qa da el 404 del idioma', async ({ page }) => {
  const res = await page.goto('/es/qa/no-existe');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Página no encontrada');
});

test('/qa declara canonical, hreflang y sus imágenes sociales', async ({ page }) => {
  await page.goto('/es/qa');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/es\/qa$/);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
    'href',
    /\/en\/qa$/,
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    /\/es\/qa\/opengraph-image/,
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    /\/es\/qa\/twitter-image/,
  );
});
