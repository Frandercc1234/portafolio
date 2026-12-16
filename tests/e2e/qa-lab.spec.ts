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

  test(`el menú de arriba llega al QA Lab (${locale})`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const toggle = page.locator('button[aria-controls="mobile-menu"]');
    if (await toggle.isVisible()) await toggle.click();
    const link = page.locator('header').getByRole('link', { name: 'QA Lab' });
    await link.click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/qa$`));
    await expect(page.locator('h1')).toHaveText('QA Lab');
    await expect(page.locator('footer').getByRole('link', { name: 'QA Lab' })).toHaveCount(0);
  });

  test(`el caso viejo qa-cypress redirige al QA Lab (${locale})`, async ({ page }) => {
    await page.goto(`/${locale}/projects/qa-cypress`);
    await expect(page).toHaveURL(new RegExp(`/${locale}/qa$`));
    await expect(page.locator('h1')).toHaveText('QA Lab');
  });

  test(`el menú completo entra en una línea a 1024 (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto(`/${locale}/qa`);
    const header = page.getByRole('banner');
    await expect(header.getByRole('link', { name: 'QA Lab' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect((await header.boundingBox())?.height).toBeLessThanOrEqual(74);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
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
    for (const width of [320, 360, 375, 768, 1024, 1440]) {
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

for (const locale of LOCALES) {
  test(`/${locale}/qa: las imágenes de los bugs, el diagrama y la corrida cargan`, async ({
    page,
  }) => {
    await page.goto(`/${locale}/qa`);
    await revealAll(page);
    const images = page.locator('#main ol img, #main figure img');
    await expect(page.locator('#main ol > li img')).toHaveCount(10);
    await expect(page.locator('[data-pipeline] img')).toHaveCount(1);
    for (const img of await images.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveAttribute('alt', /.{20,}/);
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0);
    }
    const drawn = await page
      .locator('[data-pipeline] img')
      .evaluate((el: HTMLImageElement) => el.currentSrc);
    const wide = (page.viewportSize()?.width ?? 0) >= 1024;
    expect(drawn).toContain(
      wide ? `/qa/pipeline-${locale}.svg` : `/qa/pipeline-vertical-${locale}.svg`,
    );
  });

  test(`/${locale}/qa: la barra de 125 y los casos por tipo`, async ({ page }) => {
    await page.goto(`/${locale}/qa`);
    const tests = page.locator('[data-bar="tests"] li');
    await expect(tests).toHaveText([/^8 /, /^57 /, /^60 /]);
    const texts = await page.locator('[data-bar="cases"] li').allTextContents();
    expect(texts).toHaveLength(4);
    expect(texts.reduce((sum, text) => sum + Number.parseInt(text, 10), 0)).toBe(29);

    const groups = page.locator('details[data-type]');
    await expect(groups).toHaveCount(4);
    await expect(groups.first()).toHaveAttribute('open', '');
    const second = groups.nth(1);
    await second.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(second.locator('tbody tr').first()).toBeVisible();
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
