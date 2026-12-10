'use client';

import { useEffect, useRef } from 'react';

type Role = { name: string; tools: string };

/** Cada cuánto cambia el rol del hero. */
const EVERY_MS = 2600;

/**
 * Rol del hero que rota (DESIGN.md 11.2): una ventana de una línea y una pista que sube. Todos los
 * roles están en el DOM, así que los lectores de pantalla los leen como una lista; con movimiento
 * reducido se queda en el primero.
 */
export function RoleRotator({ roles }: { roles: Role[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let k = 0;
    const id = window.setInterval(() => {
      k = (k + 1) % roles.length;
      el.style.transform = `translateY(-${(k * 100) / roles.length}%)`;
    }, EVERY_MS);
    return () => window.clearInterval(id);
  }, [roles.length]);

  return (
    <div className="role-win">
      <div ref={track} className="role-track">
        {roles.map((role) => (
          <div key={role.name} className="role-item">
            <p className="role-name">{role.name}</p>
            <p className="role-tools">{role.tools}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
