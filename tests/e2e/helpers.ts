import type { Page } from '@playwright/test';

/** Marca la intro como vista en esta sesión: la página carga sin la pantalla "FC". */
export async function skipIntro(page: Page) {
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem('fc-intro', '1');
    } catch {
      // Sin sessionStorage la intro se muestra; no afecta a la prueba.
    }
  });
}

/** Baja por toda la página para que aparezca cada bloque y vuelve arriba. */
export async function revealAll(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
    // La aparición más larga dura 1.7 s; después se le quita el atributo.
    await new Promise((r) => setTimeout(r, 1900));
    window.scrollTo(0, 0);
  });
}

/** Espera a que terminen las animaciones finitas (la cinta del hero es infinita y no cuenta). */
export async function finishAnimations(page: Page) {
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect?.getTiming().iterations !== Infinity)
        .map((a) => a.finished.catch(() => undefined)),
    ),
  );
}
