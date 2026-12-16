import { expect, test } from '@playwright/test';

// Corre solo en el proyecto `barras-clasicas`: headless esconde las barras de scroll y con ellas
// no se ven los desbordes que aparecen en Windows y Linux (la barra le quita ancho a la página).
const WIDTHS = [320, 360, 375, 768, 1024, 1100, 1280, 1440];
const PATHS = [
  '/en',
  '/es',
  '/en/projects/comprobante-cr',
  '/es/projects/comprobante-cr',
  '/en/qa',
  '/es/qa',
];

for (const path of PATHS) {
  for (const width of WIDTHS) {
    test(`${path} a ${width} px no se desplaza en horizontal`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const size = await page.evaluate(() => ({
        bar: window.innerWidth - document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
      }));
      // Sin barra clásica la prueba no probaría nada.
      expect(size.bar).toBeGreaterThan(0);
      expect(size.scroll).toBeLessThanOrEqual(size.client);
    });
  }

  test(`${path} a 1024 px: el botón de CV ocupa una sola línea`, async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 800 });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const lines = await page.locator('header a[download]:visible').evaluate((button) => {
      const range = document.createRange();
      range.selectNodeContents(button);
      const tops = [...button.childNodes]
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .flatMap((node) => {
          range.selectNodeContents(node);
          return [...range.getClientRects()].map((rect) => Math.round(rect.top));
        });
      return new Set(tops).size;
    });
    expect(lines).toBe(1);
  });
}
