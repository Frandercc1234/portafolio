'use client';

import { useEffect, useState } from 'react';
import { usePathname } from '@/i18n/routing';

type Item = { id: string; href: string; label: string };

/**
 * Menú principal con scroll-spy: en el inicio, la sección que cruza la franja central de la
 * pantalla queda subrayada (`aria-current`). En las otras páginas no se marca ninguna.
 */
export function MainNav({ items, label }: { items: Item[]; label: string }) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    setActive(null);
    if (pathname !== '/') return;
    // "Other projects" no está en el menú: cuenta como Projects.
    const sections = [...items.map((item) => item.id), 'other']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    // Secciones que cruzan la franja; si ninguna (hero, pie), no se marca nada.
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const on = (id: string) => visible.has(id) || (id === 'projects' && visible.has('other'));
        setActive(items.find((item) => on(item.id))?.id ?? null);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname, items]);

  return (
    <nav
      aria-label={label}
      className="hidden items-center gap-2 lg:flex lg:text-[15px] xl:gap-8 xl:text-[length:inherit]"
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={item.href}
          aria-current={
            item.id === 'qa' && pathname === '/qa'
              ? 'page'
              : active === item.id
                ? 'true'
                : undefined
          }
          className="link-grow nav-link flex min-h-11 items-center font-medium whitespace-nowrap"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
