# Portafolio de Frander Centeno

Sitio estático y bilingüe (inglés y español) con un inicio y un caso de estudio por proyecto.

- Producción: https://frandercenteno.vercel.app
- Plano de construcción: [`CLAUDE.md`](CLAUDE.md). Dirección de arte: [`DESIGN.md`](DESIGN.md).

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind 4, next-intl, MDX (`next-mdx-remote`), Motion, Resend, Cloudflare Turnstile, Vercel Analytics.

## Comandos

```powershell
npm run dev        # servidor de desarrollo
npm run build      # build de producción
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run test       # Vitest
npx playwright test  # e2e: build + start en el puerto 3100, sin envío real de correos
```

Variables de entorno: ver `.env.example`.

## Lighthouse de producción

Medido con `lighthouse` 13.9.1 (CLI) sobre https://frandercenteno.vercel.app el 2026-12-29 (commit `5312fe5`). Cada fila es la mediana de 3 corridas.

| Página                            | Dispositivo | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --------------------------------- | ----------- | ----------- | ------------- | ---------------- | --- |
| `/en`                             | Móvil       | 98          | 100           | 100              | 100 |
| `/en`                             | Escritorio  | 100         | 100           | 100              | 100 |
| `/en/projects/purareserva-mobile` | Móvil       | 100         | 100           | 100              | 100 |
| `/en/projects/purareserva-mobile` | Escritorio  | 100         | 100           | 100              | 100 |

El rendimiento del inicio en móvil fue 92, 98 y 100 en las tres corridas.

## Pendientes

- Migrar a Next 16. `npm audit` marca un aviso de `postcss` dentro de Next 15 y no hay una versión 15 estable corregida. Solo afecta al build.
- Íconos monocromos de tecnologías.
