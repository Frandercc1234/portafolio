'use client';

import { useEffect } from 'react';
import { usePathname } from '@/i18n/routing';

/** Cuánto dura la aparición más larga (transición de 800 ms más el escalonado de 5 × 80 ms). */
const REVEAL_MS = 1700;

/**
 * Aparición al hacer scroll: cada `[data-sr]` entra una sola vez cuando llega a la pantalla. Al
 * terminar se le quita el atributo, así que su hover vuelve a funcionar sin retraso. Espera a que
 * la intro termine de salir.
 */
function useScrollReveal(pathname: string) {
  useEffect(() => {
    const html = document.documentElement;
    // Sin el script de la intro (o con movimiento reducido) el CSS ya muestra todo.
    if (!html.dataset.intro || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('[data-sr]').forEach((el) => el.removeAttribute('data-sr'));
      return;
    }
    const els = [...document.querySelectorAll<HTMLElement>('[data-sr]')];
    // Escalonado dentro de cada grupo de hermanos (como en la maqueta, de a 6).
    for (const el of els) {
      const siblings = el.parentElement
        ? [...el.parentElement.children].filter((c) => c.hasAttribute('data-sr'))
        : [el];
      el.style.setProperty('--i', String(siblings.indexOf(el) % 6));
    }

    const timers: number[] = [];
    const reveal = (el: HTMLElement) => {
      io.unobserve(el);
      el.classList.add('sr-in');
      timers.push(
        window.setTimeout(() => {
          el.removeAttribute('data-sr');
          el.classList.remove('sr-in');
          el.style.removeProperty('--i');
        }, REVEAL_MS),
      );
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          // En una tarjeta, texto e imagen entran juntos: mientras el texto sigue desplazado, el
          // enlace que cubre la tarjeta se queda en el texto y tocar la portada no abre el caso.
          const card = el.closest('[data-card]');
          (card ? card.querySelectorAll<HTMLElement>('[data-sr]:not(.sr-in)') : [el]).forEach(
            reveal,
          );
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );
    const start = () => els.forEach((el) => io.observe(el));

    if (html.dataset.intro === 'play') {
      document.addEventListener('fc:introdone', start, { once: true });
    } else {
      start();
    }
    return () => {
      document.removeEventListener('fc:introdone', start);
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [pathname]);
}

/** Brillo que sigue al cursor sobre las portadas de las tarjetas (variables --mx y --my). */
function useCardGlow() {
  useEffect(() => {
    if (!matchMedia('(hover: hover)').matches) return;
    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const ph = target?.closest?.('.card')?.querySelector<HTMLElement>('.ph');
      if (!ph) return;
      const box = ph.getBoundingClientRect();
      ph.style.setProperty('--mx', `${e.clientX - box.left}px`);
      ph.style.setProperty('--my', `${e.clientY - box.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);
}

export function PageEffects() {
  const pathname = usePathname();
  useScrollReveal(pathname);
  useCardGlow();
  return null;
}
