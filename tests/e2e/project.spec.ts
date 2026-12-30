import { expect, test } from '@playwright/test';

// Orden de los casos (campo `order` del frontmatter).
const SLUGS = [
  'comprobante-cr',
  'purareserva-mobile',
  'purareserva',
  'payments-service',
  'nicoya-zmt',
  'asada-gamalotal',
  'pipeline-bccr',
  'turismo-cr',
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

  test(`"Next project" enlaza al siguiente por order en ${locale}, y el Ãºltimo vuelve al primero`, async ({
    page,
  }) => {
    for (const [i, slug] of SLUGS.entries()) {
      await page.goto(`/${locale}/projects/${slug}`);
      const expected = SLUGS[(i + 1) % SLUGS.length];
      await expect(page.locator('nav a[href$="/projects/' + expected + '"]')).toHaveCount(1);
    }
  });

  test(`el caso de la app móvil trae demo, repo, video y APK en ${locale}`, async ({ page }) => {
    await page.goto(`/${locale}/projects/purareserva-mobile`);
    const header = page.locator('article header, main header').first();
    for (const [name, href] of [
      [locale === 'es' ? /^Ver demo/ : /^View demo/, 'https://purareserva-movil.vercel.app'],
      [
        locale === 'es' ? /^Ver repositorio/ : /^View repository/,
        'https://github.com/Frandercc1234/purareserva-mobile',
      ],
      [locale === 'es' ? /^Ver video/ : /^Watch video/, 'https://youtu.be/B4Rn2YGP6J8'],
      [
        locale === 'es' ? /^APK para Android/ : /^Android APK/,
        'https://github.com/Frandercc1234/purareserva-mobile/releases/latest',
      ],
    ] as const) {
      const link = header.getByRole('link', { name });
      await expect(link).toHaveAttribute('href', href);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
    // Un caso sin video ni APK no muestra esos botones.
    await page.goto(`/${locale}/projects/purareserva`);
    await expect(page.locator('a[href*="youtu.be"], a[href$="/releases/latest"]')).toHaveCount(0);
  });

  test(`un slug falso da 404 en ${locale}`, async ({ page }) => {
    const res = await page.goto(`/${locale}/projects/no-existe`);
    expect(res?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('h1')).toHaveCount(1);
  });
}

// Caso oscuro (DESIGN.md 11.3 y 11.5): ningÃºn texto bajo 13 px y el cuerpo legible.
for (const locale of ['en', 'es'] as const) {
  for (const width of [375, 768, 1024, 1440]) {
    test(`los casos en ${locale} no bajan de 13 px y el cuerpo va de 16 px en adelante a ${width} px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const slug of SLUGS) {
        await page.goto(`/${locale}/projects/${slug}`);
        await page.evaluate(() => document.fonts.ready);
        const { small, body } = await page.evaluate(() => {
          const small: string[] = [];
          for (const el of document.querySelectorAll<HTMLElement>('main *')) {
            if (!el.getClientRects().length || el.closest('.sr-only, [aria-hidden="true"]'))
              continue;
            const text = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent?.trim());
            if (text && parseFloat(getComputedStyle(el).fontSize) < 13)
              small.push(text.textContent!.trim().slice(0, 40));
          }
          const p = document.querySelector('article h2 + p');
          return { small, body: p ? parseFloat(getComputedStyle(p).fontSize) : 0 };
        });
        expect(small, slug).toEqual([]);
        expect(body, slug).toBeGreaterThanOrEqual(16);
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
          // NingÃºn tÃ­tulo ni etiqueta de mÃ©trica se sale de su columna.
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

  test(`el caso en ${locale} centra la lectura en 68 caracteres a 1440 px`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${locale}/projects/purareserva`);
    await page.evaluate(() => document.fonts.ready);
    const box = async (selector: string) => (await page.locator(selector).first().boundingBox())!;
    // Encabezado y portada al margen de 80; la prosa (y sus figuras) en una columna centrada.
    for (const selector of ['main h1', 'main [data-cover]']) {
      expect(Math.round((await box(selector)).x), selector).toBe(80);
    }
    for (const selector of ['article h2', 'article h2 + p', 'article figure']) {
      const b = await box(selector);
      expect(Math.abs(b.x + b.width / 2 - 720), selector).toBeLessThanOrEqual(1);
      expect(b.width, selector).toBeLessThanOrEqual(720);
    }
  });

  for (const [slug, version] of [
    ['comprobante-cr', 'v1'],
    ['purareserva-mobile', 'v1'],
    ['payments-service', 'v5'],
  ] as const) {
    test(`la portada de ${slug} es vertical solo en celular (${locale})`, async ({ page }) => {
      for (const path of [`/${locale}/projects/${slug}`, `/${locale}`]) {
        for (const [width, vertical] of [
          [375, true],
          [1440, false],
        ] as const) {
          await page.setViewportSize({ width, height: 900 });
          await page.goto(path);
          // En el inicio hay más de una portada vertical: se busca la de la tarjeta del proyecto.
          const scope =
            path === `/${locale}`
              ? page.locator('[data-card]', { has: page.locator(`a[href$="/projects/${slug}"]`) })
              : page.locator('main');
          const cover = scope.locator('[data-cover] picture img').first();
          await cover.scrollIntoViewIfNeeded();
          await expect
            .poll(() => cover.evaluate((el: HTMLImageElement) => decodeURIComponent(el.currentSrc)))
            .toMatch(
              vertical
                ? new RegExp(`${slug}/portada-vertical-${version}\\.webp`)
                : new RegExp(`${slug}/portada-${version}\\.webp`),
            );
          const box = (await cover.boundingBox())!;
          expect(box.height > box.width, `${path} a ${width}`).toBe(vertical);
          // La imagen tiene la proporción de su marco: object-fit no le recorta los lados.
          const natural = await cover.evaluate(
            (el: HTMLImageElement) => el.naturalWidth / el.naturalHeight,
          );
          expect(Math.abs(natural - box.width / box.height), `recorte en ${path}`).toBeLessThan(
            0.02,
          );
        }
      }
    });
  }

  test(`el diagrama de arquitectura carga en ${locale}, vertical solo en celular`, async ({
    page,
  }) => {
    for (const [width, file] of [
      [375, `/arquitectura-vertical-${locale}.svg`],
      [1440, `/arquitectura-${locale}.svg`],
    ] as const) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${locale}/projects/payments-service`);
      const img = page.locator('article img[src*="arquitectura"]');
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.currentSrc))
        .toContain(file);
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0);
    }
  });
}
