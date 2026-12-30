import { expect, test } from '@playwright/test';

// Orden de los destacados (campo `order`, solo los `featured: true`).
const SLUGS = [
  'comprobante-cr',
  'purareserva-mobile',
  'purareserva',
  'payments-service',
];

const TEXT = {
  en: {
    work: 'Selected work',
    more: 'Other projects',
    caseLink: /^Case study/,
    repo: /^Repository/,
    facts: ['Now', 'Looking for', 'Before'],
    titles: [
      'comprobante-cr: Costa Rica e-invoice validator',
      'PuraReserva Mobile',
      'PuraReserva',
      'Payments service: idempotency, outbox and Kubernetes',
    ],
  },
  es: {
    work: 'Trabajo destacado',
    more: 'Otros proyectos',
    caseLink: /^Caso de estudio/,
    repo: /^Repositorio/,
    facts: ['Ahora', 'Busco', 'Antes'],
    titles: [
      'comprobante-cr: validador de comprobantes electrónicos',
      'PuraReserva Mobile',
      'PuraReserva',
      'Servicio de pagos: idempotencia, outbox y Kubernetes',
    ],
  },
} as const;

test.describe('entrada por "/"', () => {
  test.describe('inglés', () => {
    test.use({ locale: 'en' });
    test('/ redirige a /en', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/en$/);
    });
  });

  test.describe('español', () => {
    test.use({ locale: 'es' });
    test('/ redirige a /en aunque el navegador esté en español', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/en$/);
    });
  });

  test.describe('idioma no soportado', () => {
    test.use({ locale: 'fr' });
    test('/ cae en el idioma por defecto (/en)', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/en$/);
    });
  });
});

for (const locale of ['en', 'es'] as const) {
  test.describe(`inicio en ${locale}`, () => {
    test('el hero muestra el nombre y los botones de WhatsApp, LinkedIn y GitHub', async ({
      page,
    }) => {
      await page.goto(`/${locale}`);
      await expect(page.locator('h1')).toHaveText('Frander Centeno');
      const hero = page.locator('main .hero');
      for (const [name, href] of [
        ['WhatsApp', 'https://wa.me/50683183074'],
        ['LinkedIn', 'https://www.linkedin.com/in/frander-centeno-6a1982323/'],
        ['GitHub', 'https://github.com/Frandercc1234'],
      ]) {
        const link = hero.getByRole('link', { name: new RegExp(`^${name}`) });
        await expect(link).toHaveAttribute('href', href);
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      }
      // WhatsApp es el principal; en el hero no hay CV ni "Contact".
      await expect(hero.locator('.btn-primary')).toHaveText(/WhatsApp/);
      await expect(hero.locator('a[download]')).toHaveCount(0);
      // El CV va al final de la página.
      const cv = page.locator('#contact a[download]');
      await expect(cv).toHaveAttribute(
        'href',
        new RegExp(`CV_Frander_Centeno_${locale.toUpperCase()}\\.pdf$`),
      );
    });

    test('el rol del hero rota entre los cinco', async ({ page }) => {
      await page.goto(`/${locale}`);
      const items = page.locator('.role-item');
      await expect(items).toHaveCount(5);
      const track = page.locator('.role-track');
      await expect
        .poll(() => track.evaluate((el) => getComputedStyle(el).transform), { timeout: 8000 })
        .not.toBe('none');
    });

    test('las secciones van en el orden de la maqueta, con su índice', async ({ page }) => {
      await page.goto(`/${locale}`);
      const ids = await page
        .locator('main section[id]')
        .evaluateAll((els) => els.map((el) => el.id));
      expect(ids).toEqual(['about', 'projects', 'other', 'stack', 'experience', 'contact']);
      await expect(page.locator('main section .idx')).toHaveText([
        '(01)',
        '(02)',
        '(03)',
        '(04)',
        '(05)',
        '(06)',
      ]);
    });

    test('los casos destacados enlazan a su página', async ({ page }) => {
      await page.goto(`/${locale}`);
      for (const slug of SLUGS) {
        await expect(page.locator(`#projects a[href$="/${locale}/projects/${slug}"]`)).toHaveCount(
          1,
        );
      }
      // Las tarjetas con portada son esas cuatro y van en ese orden.
      const rows = page
        .getByRole('region', { name: TEXT[locale].work })
        .getByRole('heading', { level: 3 })
        .getByRole('link');
      const hrefs = await rows.evaluateAll((els) =>
        els.map((el) => el.getAttribute('href')!.split('/').pop()),
      );
      expect(hrefs).toEqual(SLUGS);
      await page.locator(`#projects a[href$="/${locale}/projects/${SLUGS[0]}"]`).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/projects/${SLUGS[0]}$`), {
        timeout: 20_000,
      });
      await expect(page.locator('h1')).toBeVisible();
    });

    test('el nombre accesible de cada tarjeta es solo el título del proyecto', async ({ page }) => {
      await page.goto(`/${locale}`);
      const region = page.getByRole('region', { name: TEXT[locale].work });
      for (const [i, slug] of SLUGS.entries()) {
        const card = region.locator(`a[href$="/${locale}/projects/${slug}"]`);
        const title = TEXT[locale].titles[i];
        await expect(card).toHaveText(title);
        await expect(card).toHaveAccessibleName(title);
        await expect(card).toHaveAttribute('aria-labelledby', `project-${slug}-title`);
        await expect(region.getByRole('link', { name: title, exact: true })).toHaveCount(1);
      }
    });

    test('un clic en cualquier parte de la tarjeta abre el caso', async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.evaluate(() => document.fonts.ready);
      const cover = page.locator('#projects [data-cover]').first();
      await cover.scrollIntoViewIfNeeded();
      const box = (await cover.boundingBox())!;
      // Clic sobre la portada, fuera del texto del enlace.
      await expect(async () => {
        await page.mouse.click(box.x + box.width / 2, box.y + Math.min(box.height / 2, 200));
        await expect(page).toHaveURL(new RegExp(`/${locale}/projects/${SLUGS[0]}$`), {
          timeout: 5_000,
        });
      }).toPass({ timeout: 20_000 });
    });

    test('con el teclado, el anillo de foco rodea toda la tarjeta y solo hay uno', async ({
      page,
    }) => {
      await page.goto(`/${locale}`);
      await page.locator(`#projects a[href$="/projects/${SLUGS[0]}"]`).focus();
      await page.keyboard.press('Tab');
      const link = page.locator(`#projects a[href$="/projects/${SLUGS[1]}"]`);
      await expect(link).toBeFocused();
      const outlines = await link.evaluate((el) => [
        getComputedStyle(el).outlineStyle,
        getComputedStyle(el, '::after').outlineStyle,
      ]);
      expect(outlines).toEqual(['none', 'solid']);
    });

    test('"Other projects" lista cuatro casos y la suite de QA, sin imagen', async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(page.getByRole('heading', { level: 2, name: TEXT[locale].more })).toBeVisible();
      const items = page.getByRole('list', { name: TEXT[locale].more }).locator(':scope > li');
      await expect(items).toHaveCount(5);
      await expect(items.getByRole('img')).toHaveCount(0);
      // Demo y repositorio solo si existen: Nicoya no tiene repositorio.
      for (const [i, slug, repo] of [
        [0, 'nicoya-zmt', null],
        [1, 'asada-gamalotal', 'asada-gamalotal-inventario'],
        [2, 'pipeline-bccr', 'pipeline-indicadores-cr'],
        [3, 'turismo-cr', 'turismo-cr'],
      ] as const) {
        const row = items.nth(i);
        await expect(row.getByRole('link', { name: TEXT[locale].caseLink })).toHaveAttribute(
          'href',
          `/${locale}/projects/${slug}`,
        );
        await expect(row.getByRole('link', { name: /^Demo/ })).toHaveCount(1);
        const repoLink = row.getByRole('link', { name: TEXT[locale].repo });
        if (repo) {
          await expect(repoLink).toHaveAttribute('href', `https://github.com/Frandercc1234/${repo}`);
        } else {
          await expect(repoLink).toHaveCount(0);
        }
      }
      // La suite de QA no tiene caso: su fila lleva a QA Lab.
      const qa = items.nth(4);
      await expect(qa.getByRole('link', { name: 'QA Lab' })).toHaveAttribute(
        'href',
        `/${locale}/qa`,
      );
      await expect(qa.getByRole('link', { name: TEXT[locale].repo })).toHaveAttribute(
        'href',
        'https://github.com/Frandercc1234/portafolio-qa-cypress',
      );
      await expect(qa.getByRole('link', { name: /^Demo/ })).toHaveCount(0);
    });

    test('las dos tarjetas grandes van alternadas y con el aire acordado', async ({
      page,
    }, testInfo) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(`/${locale}`);
      await page.evaluate(() => document.fonts.ready);
      const boxes = await page.locator('#projects li').evaluateAll((items) =>
        items.map((li) => {
          const rect = (el: Element) => el.getBoundingClientRect();
          const card = li.querySelector('[data-card]')!;
          const [cover, text] = [...card.children].map(rect);
          return { item: rect(li).toJSON(), cover: cover.toJSON(), text: text.toJSON() };
        }),
      );
      const [first, second, third, fourth] = boxes;
      if (testInfo.project.name === 'mobile') {
        for (const b of boxes) expect(b.cover.bottom).toBeLessThanOrEqual(b.text.top);
        expect(Math.round(second.item.top - first.item.bottom)).toBe(72);
        expect(Math.round(fourth.item.top - third.item.bottom)).toBe(72);
      } else {
        expect(first.cover.right).toBeLessThan(first.text.left);
        expect(second.text.right).toBeLessThan(second.cover.left);
        expect(Math.round(second.item.top - first.item.bottom)).toBe(128);
        expect(Math.round(fourth.item.left - third.item.right)).toBe(48);
        expect(Math.round(second.cover.left - second.text.right)).toBe(48);
      }
    });

    for (const width of [768, 1023]) {
      test(`a ${width} px las tarjetas grandes van apiladas, a todo el ancho`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(`/${locale}`);
        const cards = await page.locator('#projects .card-big').evaluateAll((els) =>
          els.map((el) => {
            const [cover, text] = [...el.children].map((c) => c.getBoundingClientRect());
            return {
              stacked: cover.bottom <= text.top,
              full: Math.abs(cover.width - el.getBoundingClientRect().width) < 1,
            };
          }),
        );
        expect(cards).toEqual([
          { stacked: true, full: true },
          { stacked: true, full: true },
        ]);
      });
    }

    test('"comprobante-cr" no se parte en el guion', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      // Inicio, su caso, el caso anterior ("Next project" lo nombra) y QA Lab.
      for (const path of ['', '/projects/comprobante-cr', '/projects/turismo-cr', '/qa']) {
        await page.goto(`/${locale}${path}`);
        for (const width of [320, 375, 768, 1024, 1440]) {
          await page.setViewportSize({ width, height: 900 });
          await page.evaluate(() => document.fonts.ready);
          const broken = await page.evaluate(() => {
            const found: string[] = [];
            const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              const at = node.textContent!.indexOf('comprobante-cr');
              if (at < 0 || node.parentElement!.closest('script, style, title')) continue;
              const range = document.createRange();
              range.setStart(node, at);
              range.setEnd(node, at + 'comprobante-cr'.length);
              const tops = [...range.getClientRects()].map((r) => Math.round(r.top));
              if (new Set(tops).size > 1) found.push(node.parentElement!.outerHTML.slice(0, 120));
            }
            return found;
          });
          expect(broken, `${path || '/'} a ${width}`).toEqual([]);
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - window.innerWidth,
          );
          expect(overflow, `scroll horizontal en ${path || '/'} a ${width}`).toBeLessThanOrEqual(0);
        }
      }
    });

    test('risk-calculator ya no aparece', async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(page.getByText(/risk.calculator|calculadora de riesgos/i)).toHaveCount(0);
      await expect(page.locator('a[href*="risk-calculator"]')).toHaveCount(0);
    });

    test('About me muestra los tres datos', async ({ page }) => {
      await page.goto(`/${locale}`);
      await expect(page.getByRole('term')).toHaveText(TEXT[locale].facts);
      await expect(page.getByRole('definition').first()).toContainText('Spring Boot');
    });

    for (const width of [375, 768, 1024, 1440]) {
      test(`cada etiqueta de proyecto cabe en una línea a ${width} px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/${locale}`);
        await page.evaluate(() => document.fonts.ready);
        const labels = await page.locator('[data-project-label]').evaluateAll((els) =>
          els.map((el) => ({
            text: el.textContent,
            lines: Math.round(el.clientHeight / parseFloat(getComputedStyle(el).lineHeight)),
          })),
        );
        expect(labels).toHaveLength(4);
        expect(labels.filter((l) => l.lines !== 1)).toEqual([]);
      });
    }

    test('no hay scroll horizontal', async ({ page }) => {
      await page.goto(`/${locale}`);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
    });

    // Los anchos donde el header y la sección de contacto se desbordaban (issues #1 y #2 de QA).
    for (const width of [320, 375, 768, 1024, 1440]) {
      test(`no hay scroll horizontal a ${width} px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/${locale}`);
        await page.evaluate(() => document.fonts.ready);
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
        // El botón del menú (o el de Download CV en escritorio) queda dentro de la pantalla.
        const right = await page.evaluate(() => {
          const el = document.querySelector('header .wrap > div:last-child');
          return el ? el.getBoundingClientRect().right : 0;
        });
        expect(right).toBeLessThanOrEqual(width);
      });
    }

    test('a 320 px el widget de Turnstile (compacto) no se sale del contenedor', async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 900 });
      await page.goto(`/${locale}`, { waitUntil: 'load' });
      const slot = page.locator('[data-turnstile-slot]');
      await slot.scrollIntoViewIfNeeded();
      // El widget de prueba termina de montarse cuando deja su token en el campo oculto.
      await page.waitForFunction(
        () =>
          Boolean(document.querySelector<HTMLInputElement>('input[name="cf-turnstile-response"]')),
        undefined,
        { timeout: 30_000 },
      );
      // Con 272 px disponibles se usa el tamaño compacto (150×140), no el de 300×65.
      await expect(slot).toHaveCSS('height', '140px');
      const medidas = await slot.evaluate((el) => {
        const caja = el.getBoundingClientRect();
        const hijos = [...el.querySelectorAll('*')].map((h) => h.getBoundingClientRect().right);
        return { derecha: caja.right, ancho: caja.width, maxHijo: Math.max(0, ...hijos) };
      });
      expect(medidas.ancho).toBeLessThanOrEqual(300);
      expect(medidas.maxHijo).toBeLessThanOrEqual(medidas.derecha + 0.5);
      expect(medidas.derecha).toBeLessThanOrEqual(320);
    });
  });
}
