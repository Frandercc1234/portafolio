# Repaso de diseño con Impeccable: rediseño v2 de la home

Objetivos: el inicio (`/en` y `/es`) y los casos, sobre el código del PR #10, ya mergeado (`2c63118`). Los puntajes se pusieron el 2026-11-27, contra el build de producción local (`next start`).

Método: ⚠️ DEGRADED: single-context (los sub-agentes solo se usan si se piden de forma explícita). Además:

- Los puntajes se pusieron **después** de corregir los hallazgos y después de ver el detector en 0 del día anterior, así que la revisión de diseño no es independiente del detector.
- No se puntuó la v2 antes de las correcciones. El "antes" es el informe del paso 11 (más abajo), del 2026-11-18, sobre **la home anterior**. Ese informe no guarda el puntaje de cada heurística, así que las diferencias de 1 o 2 puntos no se pueden atribuir a un cambio concreto: pueden ser de criterio.
- No hay `PRODUCT.md`. No se usó la superposición del detector en el navegador ni se probó con un lector de pantalla.

## Puntajes

| Medida                                                  | Antes (home anterior, 2026-11-18) | Después (v2)        |
| ------------------------------------------------------- | --------------------------------- | ------------------- |
| Crítica del inicio (Nielsen, 8 heurísticas; 7 y 10 n/a) | 26/32 (81 %, Bueno)               | 25/32 (78 %, Bueno) |
| Crítica del caso (mismas 8)                             | 28/32 (88 %, Bueno)               | 26/32 (81 %, Bueno) |
| Auditoría técnica                                       | 17/20 (Bueno)                     | 16/20 (Bueno)       |

Los puntajes no subieron. El rediseño cumple lo pedido (grilla, 4 niveles en el inicio, filas iguales), pero esta pasada no da base para afirmar que mejoró en estas escalas.

### Heurísticas

| Heurística                            | Inicio | Caso   | Motivo principal                                                                                                            |
| ------------------------------------- | ------ | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| 1. Visibilidad del estado             | 3      | 3      | El idioma activo y los estados del formulario se ven; la navegación no marca la sección actual                              |
| 2. Relación con el mundo real         | 3      | 3      | Texto llano; el diagrama y el stack usan términos que un reclutador no técnico no conoce                                    |
| 3. Control y libertad                 | 3      | 4      | Anclas y menú que cierra con Escape; el caso tiene volver al inicio y siguiente proyecto                                    |
| 4. Consistencia y estándares          | 3      | 3      | Inicio: las filas con portada enlazan enteras y las compactas solo por sus enlaces. Caso: no sigue los 4 niveles de texto   |
| 5. Prevención de errores              | 3      | 3      | Campos con `maxlength` y tipo de correo; la validación aparece al enviar                                                    |
| 6. Reconocer antes que recordar       | 4      | 4      | Todo visible y con texto; en móvil, solo la navegación queda detrás de "Menu"                                               |
| 8. Diseño estético y minimalista      | 3      | 3      | "Download CV" dos veces en la primera pantalla de escritorio; en 375 los tres datos alejan el primer proyecto               |
| 9. Reconocer y recuperarse de errores | 3      | 3      | Mensaje por campo con el rango esperado y foco en el primero, sin borrar lo escrito (en el caso, solo aplica la página 404) |
| **Total**                             | **25** | **26** |                                                                                                                             |

Carga cognitiva del inicio: 1 de 8 puntos falla (agrupación: Backend lista 7 tecnologías y las certificaciones van en un solo párrafo). Carga baja.

### Auditoría por dimensión (0 a 4)

| Dimensión                       | Antes     | Después   | Hallazgo principal                                                                                                  |
| ------------------------------- | --------- | --------- | ------------------------------------------------------------------------------------------------------------------- |
| Accesibilidad                   | 4         | 3         | axe en 0. No se probó con lector de pantalla y cada fila de proyecto es un enlace con un nombre accesible muy largo |
| Rendimiento                     | 3         | 3         | Medianas de 96 o más en móvil; el LCP del inicio en móvil es 2,7 s, sobre el umbral de 2,5 s                        |
| Temas                           | 3         | 3         | Quedan un `text-white` en `Button.tsx` y los colores de `og.tsx`, que no puede usar variables CSS                   |
| Diseño adaptable                | 4         | 4         | Sin desbordes de 320 a 1440 y sin objetivos táctiles menores de 44 px                                               |
| Integridad de la implementación | 3         | 3         | Detector en 0; los casos no adoptan la escala v2 y el diagrama no se lee en 375                                     |
| **Total**                       | **17/20** | **16/20** |                                                                                                                     |

El 4 anterior en accesibilidad tampoco incluía una prueba con lector de pantalla, y las tarjetas ya eran un solo enlace. La baja de ese punto refleja un criterio más estricto; no se midió una regresión.

## Mediciones

| Medida                                                                             | Resultado                  |
| ---------------------------------------------------------------------------------- | -------------------------- |
| Detector (inicio EN y ES, 3 casos en 4 URL; 1280×800 y 390×844)                    | 0 hallazgos en 12 escaneos |
| axe (WCAG 2.0 a 2.2 AA y buenas prácticas; 4 páginas a 320, 375, 768, 1024 y 1440) | 0 violaciones en 20 vistas |
| Desborde horizontal, mismas 20 vistas                                              | 0                          |
| Objetivos táctiles menores de 44 px (fuera del texto corrido)                      | 0                          |
| Un `h1` por página y sin saltos de nivel en `main`                                 | Cumple                     |

El detector no marcó el único P1 de esta ronda: lo encontró la revisión visual.

### Lighthouse local (2026-11-26, mismo código)

Rendimiento (mediana). Escritorio: 100 en todas las páginas medidas.

| Página (móvil)                  | Rendimiento | Corridas |
| ------------------------------- | ----------- | -------- |
| `/en` y `/es`                   | 96          | 3        |
| `/en/projects/payments-service` | 96          | 7        |
| `/en/projects/qa-cypress`       | 98          | 7        |
| `/en/projects/purareserva`      | 97          | 3        |

Las primeras series de 3 corridas dieron medianas de 83 y 85 en `payments-service` y de 90 en `qa-cypress`, con corridas de 33 a 99 y el tiempo de bloqueo como causa. Al repetir con 7 corridas subieron a las cifras de la tabla. Se atribuye a ruido del equipo, sin haberlo aislado.

Accesibilidad 100, buenas prácticas 96 y SEO 92. Lo que falla: `errors-in-console` (el script de Analytics responde 404 en local) y `canonical` (en local no coincide con la URL medida). **No se midió en producción**, así que no está confirmado que ahí las cuatro categorías lleguen a 95.

## Hallazgos

No hubo P0. No quedan P0 ni P1 abiertos.

### Corregidos

| Severidad | Hallazgo                                                                                                                                                          | Corrección                                                     |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| P1        | La regla global de `h1` a `h3` estaba fuera de las capas y pisaba las clases de Tailwind: etiquetas, cargos y "More projects" salían en serif y con otro tracking | La regla pasó a `@layer base`. Hay una prueba que lo comprueba |
| P2        | El enlace de GitHub del pie medía 42 px de ancho en 768, 1024 y 1440 (venía de antes)                                                                             | `min-w-11` en los enlaces del pie                              |

### Abiertos

| Severidad | Hallazgo                                                                                               | Propuesta                            |
| --------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------ |
| P2        | En 375 el primer proyecto queda a más de una pantalla. Es el orden aprobado                            | Sin cambio salvo que Frander lo pida |
| P3        | La navegación no marca la sección actual                                                               | Sin cambio                           |
| P3        | "Download CV" aparece dos veces en la primera pantalla de escritorio (lo pide el blueprint, 9.1 y 9.2) | Sin cambio                           |

## Actualización 2026-11-27: tres P2 corregidos

Rama `fix/p2-critica-v2`. **Los puntajes de arriba no se volvieron a calcular:** son los de antes de estas correcciones. Capturas de antes y después en `design/pr-p2/`.

| P2 corregido                                    | Corrección                                                                                                                                                                                                               | Cómo se comprueba                                                                               |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Nombre accesible largo en las filas de proyecto | El enlace envuelve solo el título y lo usa como nombre (`aria-labelledby`); su área de clic y su anillo de foco cubren la fila. Envolver la fila con ese nombre rompía WCAG 2.5.3 (`label-content-name-mismatch` de axe) | e2e: nombre igual al título, clic sobre la portada y un solo anillo de foco                     |
| Diagrama de `payments-service` ilegible a 375   | Versión vertical por debajo de 600 px con `<picture>`, en inglés y español, con los mismos datos. A 375: títulos de 16 px y textos de 13 px                                                                              | e2e: qué archivo carga cada ancho, en el inicio y en el caso                                    |
| Casos con tamaños y reparto propios             | Los 4 niveles y la grilla de 12 columnas (`DESIGN.md` 10.7)                                                                                                                                                              | e2e: tamaños a 375, 768, 1024 y 1440 en los 14 casos, desbordes de 320 a 1440 y columnas a 1440 |

Medido sobre el build local: detector 0 hallazgos en 12 escaneos y axe 0 violaciones en 20 vistas. `auditar.mjs` lista como pequeños los enlaces de título de las filas porque mide solo la caja del texto; el área de clic es la fila.

Lighthouse local, rendimiento en móvil (mediana):

| Página                                                    | Rendimiento | Corridas |
| --------------------------------------------------------- | ----------- | -------- |
| `/en`, rama                                               | 95          | 7        |
| `/en`, `main` (`2c63118`), misma máquina y a continuación | 95          | 7        |
| `/en/projects/payments-service`                           | 95          | 5        |
| `/es/projects/payments-service`                           | 100         | 5        |
| `/en/projects/purareserva`                                | 99          | 5        |

Hay mucha dispersión entre corridas en este equipo (de 66 a 100). Otras dos series de `/en` en la rama dieron 92 (5 corridas) y 77 (7 corridas, justo después de compilar, con un tiempo de bloqueo de 1050 ms). El LCP de `/en` en móvil sigue en 2,8 s, igual que en `main`. No se midió en producción.

Observado y sin cambiar: entre 600 y 767 px y en el inicio a 1024 px se usa el diagrama horizontal, y sus textos pequeños quedan en unos 9 a 12 px.

---

# Informe anterior: paso 11 (home anterior)

Objetivos: el inicio (`/en` y `/es`) y el caso (`purareserva`, más los otros cuatro en las pruebas), a 375 y 1440 px. Orden: `critique`, `audit`, `polish`. Hecho el 2026-11-18 contra el build de producción local (`next start`).

Método: ⚠️ DEGRADED: single-context. La crítica pide dos sub-agentes aislados (revisión de diseño y detector). En esta sesión los sub-agentes solo se usan si se piden de forma explícita, así que la revisión de diseño se terminó y se anotó antes de leer cualquier resultado del detector, y después se corrió el detector (24 escaneos de URL: 12 páginas a 1280×800 y a 390×844) y la auditoría técnica (axe, objetivos táctiles, encabezados, Lighthouse). No se usó la superposición del detector en el navegador, porque no hay una pestaña `[Human]`.

No hay `PRODUCT.md`: son refinamientos acotados sobre la implementación existente, así que no bloqueó. Queda la oferta de correr `/impeccable init` después.

## Puntajes, antes y después

| Medida                                                                                                | Antes                                                                                                               | Después                                              |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Crítica del inicio (Nielsen, 8 de 10 heurísticas: la 7 y la 10 son `n/a` en una página de portafolio) | 25/32 (78 %, Bueno)                                                                                                 | 26/32 (81 %, Bueno)                                  |
| Crítica del caso (mismas 8 heurísticas)                                                               | 26/32 (81 %, Bueno)                                                                                                 | 28/32 (88 %, Bueno)                                  |
| Auditoría técnica                                                                                     | 15/20 (Bueno)                                                                                                       | 17/20 (Bueno)                                        |
| Hallazgos del detector                                                                                | 33 en 8 escaneos iniciales (11 de ancho de línea en los casos; el resto, palabras sueltas y títulos desbalanceados) | 0 en 24 escaneos (12 páginas a 1280×800 y a 390×844) |
| axe (WCAG 2.0 a 2.2 AA y buenas prácticas, 12 vistas)                                                 | 0                                                                                                                   | 0                                                    |
| Objetivos táctiles menores de 44 px (fuera del texto corrido)                                         | 3 (los enlaces de contacto, de 32 a 34 px)                                                                          | 0                                                    |
| Lighthouse escritorio, rendimiento                                                                    | 100                                                                                                                 | 100                                                  |
| Lighthouse móvil, rendimiento (inicio / caso)                                                         | 94 / 96 a 99                                                                                                        | 88 a 94 / 97 a 99                                    |
| Lighthouse accesibilidad, mejores prácticas, SEO                                                      | n/d                                                                                                                 | 100, 96 y 100                                        |

La puntuación del rendimiento móvil del inicio varía entre corridas (TBT de 100 a 310 ms). El cambio entre "antes" y "después" está dentro de ese ruido: este paso no tocó el JavaScript.

### Auditoría por dimensión (0 a 4)

| Dimensión                       | Antes     | Después   | Hallazgo principal                                                                                                                                              |
| ------------------------------- | --------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accesibilidad                   | 3         | 4         | Antes: objetivos de 32 a 34 px y un bloqueo global de las transiciones con movimiento reducido. Ahora 44 px y se conservan las transiciones de color y opacidad |
| Rendimiento                     | 3         | 3         | Inicio en móvil entre 88 y 94: el elemento del LCP es la portada de PuraReserva (ver abajo)                                                                     |
| Temas                           | 3         | 3         | Tokens en `@theme`. Quedan un `text-white` y los colores de `og.tsx`, que no pueden usar variables CSS. El modo oscuro está fuera de alcance                    |
| Diseño adaptable                | 3         | 4         | Sin desborde horizontal en 12 vistas; los objetivos táctiles ya cumplen 44 px                                                                                   |
| Integridad de la implementación | 3         | 3         | Detector en 0, pero siguen las dos decisiones abiertas de abajo                                                                                                 |
| **Total**                       | **15/20** | **17/20** |                                                                                                                                                                 |

## Hallazgos corregidos (P0 y P1, más los P2 y P3 seguros)

No hubo P0.

| Severidad | Hallazgo                                                                                                                           | Corrección                                                                                           |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| P1        | Ancho de lectura del caso: `68ch` medía unos 87 caracteres por línea (el blueprint pide 68)                                        | `max-width: 54ch`, que son unos 68 caracteres con Schibsted Grotesk                                  |
| P1        | Enlaces de contacto (correo, LinkedIn, GitHub) de 32 a 34 px; el blueprint pide 44 px                                              | `min-h-11` y alineación centrada                                                                     |
| P2        | Con movimiento reducido, una regla global ponía todas las transiciones en 0,01 ms, incluido el cambio de color al pasar el puntero | Se conservan las transiciones de color, fondo, borde y opacidad; solo `transform` cambia al instante |
| P2        | El punto separador de la pila de tecnologías abría una línea ("· React · TypeScript…")                                             | Componente `TagLine`: cada elemento y su punto van unidos con espacios de no separación              |
| P2        | Las capturas claras (Nicoya, turismo) se fundían con el fondo del sitio                                                            | Anillo interior de 1 px (`ink` al 10 %) en las portadas                                              |
| P2        | Palabras sueltas en la última línea y títulos desbalanceados                                                                       | `text-wrap: balance` en h1 a h3 y `text-wrap: pretty` en párrafos, listas y definiciones             |
| P3        | Detalle de relleno "Education." en la línea de tiempo                                                                              | Se quitó; el detalle es opcional                                                                     |
| P3        | `Callout` con filete lateral de 2 px en el acento                                                                                  | 1 px                                                                                                 |
| P3        | Sombra del menú con un `rgb(...)` literal                                                                                          | Se arma con el token de tinta                                                                        |
| P3        | Navegador con valores por defecto                                                                                                  | Selección, cursor, `accent-color` y subrayado con la paleta; cifras tabulares en las métricas        |

## Decisiones de Frander (aplicadas)

La maqueta aprobada en el paso 4 cambia en estos puntos, por decisión de Frander tras la crítica:

1. **[P2, resuelto] Etiquetas sobre un título.** El rol pasa debajo del nombre como subtítulo. En las tarjetas, el contexto va al comienzo de la línea del stack ("Internship · Next.js · Supabase…"). No se pierde ningún dato.
2. **[P2, resuelto] Hero en 1440.** La ubicación y el estado van juntos en un renglón bajo los botones. La altura del hero baja: la primera tarjeta ya se ve en la primera pantalla de 1440×900 (la imagen asoma 240 de 460 px, el 52 %). "Selected work" arranca 80 px bajo el hero, que en esa sección queda por debajo de los 96 px mínimos de escritorio de `DESIGN.md`.
3. **[P3, aceptado] Rendimiento móvil del inicio (88 a 94 contra la meta de 95).** No se mueve la portada. Se mide con producción en el paso 14. Con el hero más corto, la portada de PuraReserva asoma más en el primer viewport móvil (70 % en 412×823); no se revisó cómo cambia Lighthouse.
4. **[P3, sin cambios] "Download CV" dos veces en la primera pantalla** y **tres cifras grandes con etiqueta pequeña** en el caso: los pide el blueprint (9.1 a 9.3).

Verificación tras estos cambios: detector 0 hallazgos en 8 escaneos, `npm run lint`, `npm run typecheck`, 49 pruebas unitarias y 66 pruebas de Playwright (sin reintentos, tres corridas seguidas).
