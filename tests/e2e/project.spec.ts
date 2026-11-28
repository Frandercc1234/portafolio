import { expect, test } from '@playwright/test';

// Orden de los casos (campo `order` del frontmatter).
const SLUGS = [
  'purareserva',
  'payments-service',
  'nicoya-zmt',
  'pipeline-bccr',
  'asada-gamalotal',
  'turismo-cr',
  'qa-cypress',
];

for (const locale of ['en', 'es'] as const) {
  for (const slug of SLUGS) {
    test(`el caso ${slug} carga en ${locale} con un h1`, async ({ page }) => {
      const res = await page.goto(`/${locale}/projects/${slug}`);
      expect(res?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('article h2')).toHaveCount(6);
    });
  }

  test(`"Next project" enlaza al siguiente por order en ${locale}, y el último vuelve al primero`, async ({
    page,
  }) => {
    for (const [i, slug] of SLUGS.entries()) {
      await page.goto(`/${locale}/projects/${slug}`);
      const expected = SLUGS[(i + 1) % SLUGS.length];
      await expect(page.locator('nav a[href$="/projects/' + expected + '"]')).toHaveCount(1);
    }
  });

  test(`un slug falso da 404 en ${locale}`, async ({ page }) => {
    const res = await page.goto(`/${locale}/projects/no-existe`);
    expect(res?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('h1')).toHaveCount(1);
  });
}

// Escala y grilla de DESIGN.md 10: los mismos 4 niveles que el inicio.
const LEVELS: [number, string[]][] = [
  [375, ['13px', '16px', '28px', '44px']],
  [768, ['13px', '17px', '32px', '64px']],
  [1024, ['13px', '17px', '32px', '68px']],
  [1440, ['13px', '18px', '36px', '88px']],
];

for (const locale of ['en', 'es'] as const) {
  for (const [width, sizes] of LEVELS) {
    test(`los casos en ${locale} usan solo los 4 niveles de texto a ${width} px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const slug of SLUGS) {
        await page.goto(`/${locale}/projects/${slug}`);
        await page.evaluate(() => document.fonts.ready);
        const found = await page.evaluate(() => {
          const out: Record<string, string> = {};
          for (const el of document.querySelectorAll<HTMLElement>('main *')) {
            if (!el.getClientRects().length || el.closest('.sr-only, [aria-hidden="true"]'))
              continue;
            const text = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent?.trim());
            if (text) out[getComputedStyle(el).fontSize] = text.textContent!.trim().slice(0, 40);
          }
          return out;
        });
        expect(
          Object.keys(found).filter((size) => !sizes.includes(size)),
          `${slug}: ${JSON.stringify(found)}`,
        ).toEqual([]);
      }
    });
  }

  for (const width of [320, 375, 768, 1024, 1440]) {
    test(`los casos en ${locale} no se desbordan a ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const slug of SLUGS) {
        await page.goto(`/${locale}/projects/${slug}`);
        await page.evaluate(() => document.fonts.ready);
        const overflow = await page.evaluate(() => ({
          page: document.documentElement.scrollWidth - window.innerWidth,
          // Ningún título ni etiqueta de métrica se sale de su columna.
          blocks: [
            ...document.querySelectorAll<HTMLElement>('main h1, main h2, main h3, main li p'),
          ]
            .filter((el) => el.scrollWidth > el.clientWidth + 1)
            .map((el) => el.textContent),
        }));
        expect(overflow, slug).toEqual({ page: 0, blocks: [] });
      }
    });
  }

  test(`el caso en ${locale} usa la grilla de 12 columnas a 1440 px`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${locale}/projects/purareserva`);
    await page.evaluate(() => document.fonts.ready);
    const left = async (selector: string) =>
      Math.round((await page.locator(selector).first().boundingBox())!.x);
    // Margen de 80; la columna 5 empieza en 80 + 4 × (84,67 + 24) y la 9 en 80 + 8 × 108,67.
    for (const selector of ['main h1', 'main [data-cover]', 'article h2', 'main header p']) {
      expect(await left(selector), selector).toBe(80);
    }
    for (const selector of ['article h2 + div > p', 'article figure']) {
      expect(await left(selector), selector).toBe(515);
    }
    expect(await left('main header dl')).toBe(949);
  });

  test(`la portada de payments-service es vertical solo en celular (${locale})`, async ({
    page,
  }) => {
    const file =
      locale === 'es' ? /portada-vertical-v2\.es\.webp/ : /portada-vertical-v2\.webp/;
    for (const path of [`/${locale}/projects/payments-service`, `/${locale}`]) {
      for (const [width, vertical] of [
        [375, true],
        [1440, false],
      ] as const) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const cover = page.locator('[data-cover] picture img');
        await cover.scrollIntoViewIfNeeded();
        await expect
          .poll(() => cover.evaluate((el: HTMLImageElement) => decodeURIComponent(el.currentSrc)))
          .toMatch(vertical ? file : /portada-v2(\.es)?\.webp/);
        const box = (await cover.boundingBox())!;
        expect(box.height > box.width, `${path} a ${width}`).toBe(vertical);
      }
    }
  });
}
