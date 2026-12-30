import { expect, test } from '@playwright/test';
import { revealAll, skipIntro } from './helpers';

// Piezas del tema oscuro (DESIGN.md 11): intro, scroll-spy, apariciones, stack con iconos y colores.

test.describe('intro "FC"', () => {
  test('sale una vez por sesión y termina sola en unos 4 s', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('html')).toHaveAttribute('data-intro', 'play');
    await expect(page.locator('.intro')).toBeVisible();
    await expect(page.locator('.intro-fc')).toHaveText('FC');
    await expect(page.locator('html')).toHaveAttribute('data-intro', 'done', { timeout: 6000 });
    await expect(page.locator('.intro')).toBeHidden();
    // Segunda página de la misma sesión: sin intro.
    await page.goto('/en/projects/purareserva');
    await expect(page.locator('html')).toHaveAttribute('data-intro', 'skip');
    await expect(page.locator('.intro')).toBeHidden();
  });

  test('no bloquea la navegación: no recibe clics y una tecla la cierra', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('html')).toHaveAttribute('data-intro', 'play');
    await expect(page.locator('.intro')).toHaveCSS('pointer-events', 'none');
    await page.keyboard.press('Tab');
    await expect(page.locator('html')).toHaveAttribute('data-intro', 'done');
    await expect(page.locator('.intro')).toBeHidden();
  });

  test('los roles de la intro están en el idioma de la página', async ({ page }) => {
    await page.goto('/es');
    await expect(page.locator('.intro-roles-track span')).toHaveText([
      'Desarrollador Full Stack',
      'Desarrollador móvil',
      'Automatización QA',
      'Analista de datos',
    ]);
  });
});

test('el tema es oscuro con el acento naranja', async ({ page }) => {
  await skipIntro(page);
  await page.goto('/en');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(10, 10, 11)');
  await expect(page.locator('body')).toHaveCSS('color', 'rgb(245, 243, 239)');
  await expect(page.locator('.hero .btn-primary')).toHaveCSS(
    'background-color',
    'rgb(255, 138, 76)',
  );
});

test('scroll-spy: el menú subraya la sección que está en pantalla', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'el menú completo está desde 1024');
  await skipIntro(page);
  await page.goto('/en');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  for (const [id, name] of [
    ['stack', 'Stack'],
    ['experience', 'Experience'],
    ['about', 'About me'],
  ]) {
    await page.locator(`#${id}`).evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await expect(nav.getByRole('link', { name })).toHaveAttribute('aria-current', 'true');
    await expect(nav.locator('[aria-current]')).toHaveCount(1);
  }
});

test('las apariciones entran una vez y después sueltan la clase', async ({ page }) => {
  await skipIntro(page);
  await page.goto('/en');
  const tile = page.locator('#stack li.tile').first();
  await expect(tile).toHaveAttribute('data-sr', 'pop');
  await revealAll(page);
  await expect(page.locator('[data-sr]')).toHaveCount(0);
  await expect(tile).toHaveCSS('opacity', '1');
});

test('cada tecnología del stack lleva su icono servido desde el sitio', async ({ page }) => {
  await skipIntro(page);
  await page.goto('/en');
  const tiles = page.locator('#stack li.tile');
  await expect(tiles).toHaveCount(29);
  const icons = await tiles.evaluateAll((els) =>
    els.map((el) => {
      const icon = el.querySelector('.tile-icon, .tile-rest');
      const mask = icon ? getComputedStyle(icon).maskImage : '';
      return { name: el.textContent, mask, rest: Boolean(el.querySelector('.tile-rest')) };
    }),
  );
  for (const { name, mask, rest } of icons) {
    if (rest) continue;
    expect(mask, name ?? '').toMatch(/\/icons\/stack\/[a-z]+\.svg/);
  }
  expect(icons.filter((i) => i.rest).map((i) => i.name)).toEqual(['REST', 'Maestro']);
  const res = await page.request.get('/icons/stack/playwright.svg');
  expect(res.status()).toBe(200);
});
