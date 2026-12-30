# DESIGN.md: dirección de arte del portafolio

Fijada en el paso 3 con la skill `design-taste-frontend`, usando la sección 10 de `CLAUDE.md` como brief. Manda sobre los valores por defecto de 10.2. Si la maqueta de Figma aprobada (paso 4) difiere, manda la maqueta y este archivo se actualiza.

> **Tema oscuro (sección 11).** Desde diciembre de 2026 el sitio es oscuro y el tema claro se retira. La sección 11 manda sobre las secciones 1 a 10 donde choquen: color, tipografía, layout del inicio y del caso, interacción y lo que no se hace. Lo que la sección 11 no toca (portadas de 10.6, enlace de las filas de 10.8, ancho de lectura, objetivos táctiles) sigue vigente.

## 1. Dirección

Editorial sobrio. Tipo de página según Taste: **servicio** (una persona que se contrata), sin efectos, sin escenas, sin fondos con gradiente. El trabajo es la imagen: capturas reales de los proyectos, una por pantalla como máximo. Un solo acento. Se lee en 30 segundos.

Reglas de Taste que se adoptan:

- El hero va solo en la primera pantalla; no asoma la sección siguiente.
- Bordes izquierdo y derecho iguales: todo vive en el mismo contenedor.
- Una acción principal por pantalla.
- Toda tarjeta o enlace con imagen responde al puntero (sección 6).
- Sin pie de foto bajo las imágenes; el crédito, si hace falta, va en el pie de página.
- Sin violeta, sin gradientes, sin sombras decorativas, sin iconos de colores por tecnología.

Reglas de Taste que **no** se adoptan, porque chocan con el blueprint: secciones de exactamente 1 o 2 pantallas de alto (`100svh`). Aquí mandan los espacios de 10.2 (96 a 160 px en escritorio, 64 a 96 px en móvil) y el contenido decide la altura.

## 2. Color

| Token                   | Valor     | Uso                                             | Contraste                                                      |
| ----------------------- | --------- | ----------------------------------------------- | -------------------------------------------------------------- |
| `--color-paper`         | `#FAF8F5` | fondo                                           | base                                                           |
| `--color-surface`       | `#F2EFEA` | bandas y bloques de apoyo (uso mínimo)          | ink 15.32:1                                                    |
| `--color-ink`           | `#1A1917` | texto                                           | 16.57:1 sobre fondo (AAA)                                      |
| `--color-ink-soft`      | `#5E5A54` | texto secundario, bordes de campos              | 6.46:1 sobre fondo (AA)                                        |
| `--color-line`          | `#E4E0D9` | filetes y separadores (decorativos)             | 1.24:1, nunca lleva texto ni delimita un campo                 |
| `--color-accent`        | `#C2410C` | botón principal, enlaces en hover, foco, estado | 4.89:1 como texto sobre fondo (AA); blanco sobre acento 5.18:1 |
| `--color-accent-strong` | `#9A3412` | hover y press del botón principal               | blanco sobre él 7.31:1                                         |

Reglas: el acento no se usa como fondo de secciones ni en más de un elemento principal por pantalla. Sobre `--color-surface` el acento como texto da 4.52:1, solo en tamaño normal o mayor (AA pasa por 0.02). Los campos del formulario usan `--color-ink-soft` en el borde (mínimo 3:1 para componentes de interfaz).

## 3. Tipografía

Cargadas con `next/font/google`, solo los pesos usados, `display: swap`.

| Rol     | Fuente                                          | Pesos          | Uso                                  |
| ------- | ----------------------------------------------- | -------------- | ------------------------------------ |
| Títulos | **Newsreader** (serif con carácter, eje óptico) | 500 y 600      | h1 a h3, cifras de métricas, citas   |
| Texto   | **Schibsted Grotesk**                           | 400, 500 y 600 | cuerpo, interfaz, botones, etiquetas |

Escala (base 16 px en móvil, 17 px desde 768 px):

| Nivel                          | Móvil                                               | Escritorio  | Interlineado | Tracking           |
| ------------------------------ | --------------------------------------------------- | ----------- | ------------ | ------------------ |
| Hero h1 (nombre)               | `clamp(2.75rem, 1.4rem + 6vw, 5.5rem)` (44 a 88 px) | hasta 88 px | 1.02         | -0.025em           |
| h2 de sección                  | 32 px                                               | 48 px       | 1.1          | -0.02em            |
| h3 (tarjetas, decisiones)      | 24 px                                               | 28 px       | 1.2          | -0.01em            |
| Lead (línea de valor, summary) | 20 px                                               | 24 px       | 1.4          | 0                  |
| Cuerpo                         | 16 px                                               | 17 px       | 1.65         | 0                  |
| Etiqueta (eyebrow, meta)       | 13 px                                               | 14 px       | 1.3          | 0.04em, mayúsculas |

Ancho de lectura del cuerpo MDX: 68 caracteres por línea. Con Schibsted Grotesk eso es `max-width: 54ch` (con `68ch` las líneas medían unos 87 caracteres). Los títulos van con `text-wrap: balance` y los párrafos con `text-wrap: pretty`, para que no quede una palabra sola en la última línea. Nunca Inter, Roboto, Arial ni la fuente del sistema como principal (la pila de respaldo solo sirve mientras carga).

## 4. Espacio, forma y contenedor

- Escala de 4 px. Contenedor máximo 1280 px, márgenes laterales 24 px (móvil), 48 px (768+) y automáticos a 1440 (queda 80 px a cada lado).
- Separación vertical entre secciones: 64 a 96 px en móvil (`clamp`), 96 a 160 px en escritorio. Una sección nunca empieza pegada al borde de la anterior ni deja el h2 colgando.
- Radios: 6 px controles y botones, 10 px imágenes. Sin sombras, salvo el anillo de foco y el panel del menú móvil.
- Filetes de 1 px `--color-line` para separar filas (experiencia, otros proyectos, métricas). Nada de cajas anidadas.
- Objetivos táctiles de 44 px como mínimo.
- Cuadrícula de 12 columnas con 24 px de hueco (16 en móvil).

## 5. Layout por sección

### Cabecera y pie (9.1)

- Cabecera de 72 px (56 en móvil), fondo `--color-paper`, filete inferior. Nombre a la izquierda en Newsreader 600; enlaces centrados; selector EN/ES y botón "Download CV" (secundario, borde ink) a la derecha. En 375: nombre, selector y botón de menú; el panel baja bajo la cabecera, ancho completo, sin sombra salvo la del menú.
- Pie: filete superior, tres enlaces en fila (correo, GitHub, LinkedIn), línea de año y "Built with Next.js, deployed on Vercel". Sin columnas decorativas.

### Inicio (9.2)

1. **Hero (tipográfico, sin foto).** Altura según su contenido. Escritorio: columnas 1 a 9. El h1 con el nombre va a 88 px. Debajo, el rol ("Full stack developer") como subtítulo en Newsreader 500 de 28 px (22 px en móvil) y color suave; ninguna etiqueta va encima del nombre. Después la línea de valor en Lead (`max-width: 36ch`) y los botones: "Download CV" (principal) y "Contact" (secundario). Bajo los botones, en un solo renglón y sin filete, la ubicación a la izquierda y el estado ("Open to full stack roles and freelance projects") con un punto de acento de 8 px. En 1440×900 la primera tarjeta ya asoma en la primera pantalla (la imagen se ve a más de la mitad): por eso "Selected work" empieza 80 px bajo el hero y su título deja 40 px antes de la tarjeta. Si Frander da `foto.webp`, ocupa las columnas 10 a 12, 4:5, radio 10; si no, esas columnas quedan vacías. Móvil: todo en una columna, botones a ancho completo, ubicación y estado apilados.
2. **Casos destacados.** h2 a la izquierda en la primera fila. El primer caso ocupa las 12 columnas: imagen 16:10 en columnas 1 a 7 y texto en 8 a 12 (título h3, `summary` y una línea que empieza por el contexto seguido del stack, por ejemplo "Internship · Next.js · Supabase", sin pastillas de color). Los demás van de a dos (columnas 1 a 6 y 7 a 12), imagen arriba y texto abajo. Toda la tarjeta es un enlace. Móvil: una columna, imagen arriba.
3. **Otros proyectos.** Lista de filas separadas por filetes: nombre en h3, una línea, enlaces "Demo" y "Repository" a la derecha. Sin imagen.
4. **Stack.** Cuatro grupos en 4 columnas (2 en tablet, 1 en móvil). Título de grupo en Newsreader 500, tecnologías como lista de texto, una por línea. Sin logos.
5. **Experiencia y educación.** Línea de tiempo simple: columna izquierda con el periodo (etiqueta), columna derecha con el cargo en h3 y una línea. Filetes entre filas. Certificaciones e idiomas como dos bloques de texto debajo.
6. **Sobre mí.** h2 en columnas 1 a 4; texto en columnas 6 a 12, en Newsreader 500 a 24 px (28 en escritorio), 3 o 4 oraciones, `max-width: 40ch`.
7. **Contacto.** Formulario en columnas 1 a 7 (etiquetas visibles arriba de cada campo, campo con borde `--color-ink-soft`, radio 6, errores bajo el campo en acento) y a la derecha, columnas 9 a 12, correo, LinkedIn y GitHub como enlaces grandes. Entre el campo de mensaje y el botón va un espacio reservado de 300×65 px para el widget de Turnstile (en la maqueta, un recuadro punteado). Botón "Send message" principal.

### Caso de estudio (9.3)

1. Enlace "Back to home" arriba, texto pequeño con flecha.
2. Encabezado: h1 en Newsreader (hasta 72 px) en columnas 1 a 9; `summary` en Lead debajo. Una lista de definición en 4 columnas (Role, Context, Year, Stack) sobre un filete; botones "View demo" (principal) y "View repository" (secundario) si existen.
3. Portada 16:10 en las 12 columnas, radio 10, sin pie de foto.
4. Métricas (si hay): hasta 3, cifra en Newsreader 600 a 72 px y etiqueta debajo; filetes arriba y abajo. En 375 las tres van en una sola fila, con la cifra a 32 px y la etiqueta a 13 px. Si el proyecto no tiene cifras en su README, el bloque no se muestra.
5. Cuerpo MDX en columna centrada de 68ch. h2 de cada sección en Newsreader 500, con un número pequeño opcional (01 a 06) a la izquierda en escritorio. Las `Figure` pueden ocupar hasta 1000 px de ancho; `Callout` con filete lateral de acento de 2 px; `Columns` en dos columnas desde 768.
6. "Next project": bloque con filete superior, etiqueta y el título del siguiente caso en Newsreader grande como enlace; en hover el título se subraya con una línea que se dibuja.

### 404 (9.5)

Mensaje en h1 serif, una línea, dos enlaces en fila. Centrado a la izquierda del contenedor, no al centro de la pantalla.

## 6. Interacción (la afina el paso 10, con `emil-design-eng`)

- Botón: en hover el fondo pasa a `--color-accent-strong`; en press baja 1 px (`translateY(1px)`). Foco: anillo de 2 px en acento con 2 px de separación.
- Tarjeta de caso: en hover sube 2 px, la imagen hace zoom a 1.02 dentro de su marco con `overflow: hidden`, y el título dibuja un subrayado.
- Enlaces de texto: subrayado que se dibuja de izquierda a derecha.
- Solo `transform` y `opacity`, 150 a 300 ms, easing `cubic-bezier(0.23, 1, 0.32, 1)`. Con `prefers-reduced-motion: reduce` no hay desplazamientos.
- Nada se anima al hacer scroll, salvo la entrada del hero (una vez al cargar).

## 7. Lo que no se hace

- Gradientes, sombras en tarjetas, violeta, iconos de colores por tecnología, emojis, "Hi, I'm…" con mano saludando.
- Pies de foto bajo las imágenes. Capturas inventadas: una portada tipográfica sustituye a la imagen que no existe.
- Más de un acento. Fondo oscuro (queda fuera de alcance).
- Efectos, shaders, escenas, parallax, tilt, carruseles y cursores personalizados.
- Cifras o métricas que no estén en los repos de cada proyecto.
- Imágenes sin `alt` real. Texto en `--color-line`.

## 8. Fuentes de la decisión

- Paleta y tipografía: los valores por defecto de 10.2 se mantienen; la skill ofrecía azules y sans únicas, que chocan con la regla de serif y acento cálido del blueprint.
- Contrastes calculados con la fórmula WCAG 2.x sobre `#FAF8F5`.

## 9. Detalles del navegador y de las imágenes (paso 11)

- Las portadas llevan un anillo interior de 1 px (`ink` al 10 %) para que las capturas claras no se fundan con el fondo.
- La selección de texto usa el acento al 22 % sobre el fondo; el cursor de los campos y el `accent-color` usan el acento; el subrayado de enlaces va a 0,18 em de distancia y 1 px de grosor.
- Las cifras de las métricas usan numerales tabulares.
- Las listas en una línea (etiquetas de stack) unen cada elemento con su punto con espacios de no separación: el punto nunca abre una línea.
- El filete lateral de un `Callout` es de 1 px.
- Objetivos táctiles de 44 px también en los enlaces de contacto.

## 10. Rediseño v2 de la home (aprobado por Frander: 2026-11-26)

Maqueta: `design/maqueta-v2/`. Esta sección reemplaza las escalas de las secciones 3 y 4, el inicio de la sección 5 (puntos 1 a 7) y los tamaños y el reparto del caso de estudio (ver 10.7). La grilla, los márgenes y los 4 niveles de texto valen para el inicio y los casos. La identidad no cambia: Newsreader, Schibsted Grotesk, fondo cálido y un solo acento. La raíz queda en 16 px para que el espaciado sea exacto; lo que cambia con el ancho es el tamaño del texto.

Cinco principios: espacio en blanco, jerarquía, grilla de 12 columnas, contraste y consistencia. Referencias de cofolios.com: Jonathan Lum (filas de proyectos), Grace Ma (datos cortos junto al nombre) y Ethan Chng (el tipo de cada proyecto, que va en su etiqueta y no en grupos). De `design-taste-frontend` 2.5 se toman la alineación, la jerarquía, el contraste y la consistencia. No se usan sus sorteos de paleta y tipografía, su verificador ni la regla de una sección por pantalla: cambiarían la identidad.

### 10.1 Grilla

12 columnas en todos los anchos. Debajo de 768 los bloques ocupan las 12.

| Ancho | Margen | Medianil | Columna | Contenido |
| ----- | ------ | -------- | ------- | --------- |
| 375   | 24     | 12       | 16.25   | 327       |
| 768   | 32     | 16       | 44      | 704       |
| 1024  | 48     | 24       | 55.33   | 928       |
| 1440  | 80     | 24       | 84.67   | 1280      |

| Bloque                             | 768                              | 1024 y 1440                       |
| ---------------------------------- | -------------------------------- | --------------------------------- |
| Hero: nombre, rol, frase y botones | 1 a 12                           | 1 a 7                             |
| Hero: Now, Looking for y Before    | debajo, 4 + 4 + 4                | apiladas en 9 a 12                |
| Fila de proyecto                   | apilada                          | imagen 1 a 7, texto 8 a 12        |
| Fila compacta                      | 1 a 4, 5 a 7, 8 a 12             | igual                             |
| Secciones con título al lado       | título arriba                    | título 1 a 4, contenido 5 a 12    |
| Stack                              | 6 + 6                            | cuatro columnas dentro de 5 a 12  |
| Contacto                           | formulario 1 a 8, enlaces 9 a 12 | formulario 5 a 9, enlaces 10 a 12 |

### 10.2 Tipografía: 4 niveles

| Nivel       | Fuente                                    | 375 | 768 | 1024 | 1440 | Interlineado | Uso                                                                |
| ----------- | ----------------------------------------- | --- | --- | ---- | ---- | ------------ | ------------------------------------------------------------------ |
| 1. Display  | Newsreader 500                            | 44  | 64  | 68   | 88   | 1.02         | solo el `h1`: el nombre en el inicio y el título en cada caso      |
| 2. Título   | Newsreader 500                            | 28  | 32  | 32   | 36   | 1.15         | secciones, proyectos con imagen, rol, sobre mí                     |
| 3. Texto    | Schibsted Grotesk 400 y 500               | 16  | 17  | 17   | 18   | 1.6          | párrafos, interfaz, nombre de fila compacta                        |
| 4. Etiqueta | Schibsted Grotesk 500, mayúsculas, 0.08em | 13  | 13  | 13   | 13   | 1.5          | "TIPO · 2 tecnologías · contexto", datos del hero, "More projects" |

No hay tamaños fuera de estos cuatro. Salen los pesos 600.

### 10.3 Espaciado

Escala: 4, 8, 12, 16, 24, 32, 48, 64, 96 y 128. Entre secciones: 64 (375), 96 (768 y 1024) y 128 (1440). Del hero a "Selected work": 64 en todos los anchos, para que el primer proyecto entre en la primera pantalla. Antes de "More projects": 64. Entre filas de proyecto: 48. De una etiqueta a su contenido: 24. Dentro de un bloque de texto: 8 a 16.

### 10.4 Contraste (WCAG 2.x)

| Texto              | Fondo                   | Contraste | Uso                          |
| ------------------ | ----------------------- | --------- | ---------------------------- |
| ink `#1A1917`      | paper `#FAF8F5`         | 16.57:1   | texto y títulos              |
| ink-soft `#5E5A54` | paper                   | 6.46:1    | texto secundario y etiquetas |
| blanco             | accent `#C2410C`        | 5.18:1    | botón principal              |
| blanco             | accent-strong `#9A3412` | 7.31:1    | hover y press del botón      |
| accent             | paper                   | 4.89:1    | errores y enlaces en hover   |
| ink                | surface `#F2EFEA`       | 15.32:1   | diagrama y código            |
| ink-soft           | surface                 | 5.97:1    | diagrama                     |
| accent             | surface                 | 4.52:1    | no se usa para texto nuevo   |

Todas pasan AA para texto normal (4.5:1). `line` (1.24:1) es solo decorativo. `capturar.mjs` mide cada texto de la maqueta sobre su fondo: en reposo aparecen las tres primeras. Las capturas de pantalla de las portadas son contenido de otros sitios y no se miden.

### 10.5 Inicio

1. **Hero:** a la izquierda nombre (Display), rol (Título, ink-soft), línea de valor y dos botones. A la derecha, desde 1024, tres datos apilados con filete ink arriba: Now, Looking for y Before (en español: Ahora, Busco y Antes). La ubicación va en "Now". Debajo de 1024 los datos van bajo los botones.
2. **Selected work:** (hoy son cuatro, ver 11.11) en este orden: `comprobante-cr`, `purareserva-mobile`, `purareserva` y `payments-service`. Cada una: portada, título, una línea (`tagline`) y la etiqueta "TIPO · 2 tecnologías · contexto", en una sola línea a 375, 768, 1024 y 1440 (con el espaciado de letras en 0.02em a 375 y 0.04em desde 768). El tipo es Web, Back-end o Data. El rol queda solo en la página del caso. No hay grupos. A 768 la fila va apilada: al lado, la etiqueta no cabía en una línea.
3. **More projects / Más proyectos:** lista compacta sin imagen con `pipeline-bccr`, `turismo-cr` y la suite de QA (enlaza a `/qa`, no tiene caso): nombre, una línea, etiqueta y enlaces. Reemplaza a "Other projects". `risk-calculator` sale del portafolio.
4. "Next project" sigue el mismo orden: las cinco filas, después `pipeline-bccr`, `turismo-cr` y de vuelta a `comprobante-cr`.
5. Stack, experiencia, sobre mí y contacto usan el reparto de columnas de 10.1.

### 10.6 Portadas

Mismo marco para las 5: lienzo 16:10 en `surface`; pantalla a 1248 de 1440 px, 96 px a cada lado, 120 px arriba, apoyada en el borde inferior, radio 14 arriba y anillo de 1 px (`ink` al 14 %). Se generan con `design/maqueta-v2/portadas.mjs` y viven en `public/projects/<slug>/portada.webp`; la misma portada se usa en la página del caso.

- `payments-service`: sus archivos llevan `-v2` en el nombre (`portada-v2.webp`). Al cambiar una imagen publicada se cambia también el nombre, para que la caché no sirva la anterior. Es un diagrama redibujado y resumido a partir del flowchart de su README (comercio, Keycloak, la observabilidad en un solo bloque y un marco «Compose o Kubernetes (Helm)» con lo que despliega el repo), con los tokens y las fuentes del sitio, en inglés y en español, con dos versiones: la horizontal (16:10) y una vertical (`portada-vertical-v2.webp`, 981×2076) para menos de 600 px, que se sirve con `<picture>`. Las dos salen de los mismos datos (`design/maqueta-v2/diagrama-datos.mjs`). A 375 la vertical se ve a la mitad de su lienzo: títulos de 16 px y textos de 13 px. La genera `design/maqueta-v2/diagrama-vertical.mjs`.
- `nicoya-zmt`: página pública, sin los controles del carrusel.
- `asada-gamalotal`: página pública del sitio publicado, sin sesión ni datos de personas (arriba de la landing: barra de navegación, título y botones). El archivo es `portada-v2.webp`: se cambió el nombre al reemplazar la captura para que la caché de imágenes no sirva la anterior.

### 10.7 Caso de estudio

Reemplaza los tamaños y el reparto de la sección 5, "Caso de estudio". El orden de los bloques no cambia.

| Bloque                    | 375             | 768                | 1024 y 1440                                                 |
| ------------------------- | --------------- | ------------------ | ----------------------------------------------------------- |
| `h1` (Display)            | 1 a 12          | 1 a 12             | 1 a 10                                                      |
| Resumen y botones         | 1 a 12          | 1 a 12             | 1 a 7                                                       |
| Rol, contexto, año, stack | apilados        | cuatro en una fila | apilados en 9 a 12, con filete ink, como los datos del hero |
| Portada                   | 1 a 12          | 1 a 12             | 1 a 12                                                      |
| Métricas                  | 4 + 4 + 4       | 4 + 4 + 4          | 4 + 4 + 4                                                   |
| Sección del MDX           | título arriba   | título arriba      | título 1 a 4, contenido 5 a 12                              |
| Siguiente proyecto        | etiqueta arriba | etiqueta arriba    | etiqueta 1 a 4, título 5 a 12                               |

- **Niveles:** `h1` en Display. Títulos de sección, cifras, `Callout` y siguiente proyecto en Título. Resumen, datos, cuerpo y etiquetas de las métricas en Texto; los `h3` del MDX también, en Schibsted Grotesk 500. Nombres de los datos, pie de las figuras y etiquetas de las métricas en celular en Etiqueta (13 px).
- **Texto corrido:** `max-width: 54ch` (unos 68 caracteres). Las figuras ocupan toda su columna, más anchas que el texto.
- **Métricas a menos de 360 px:** se apilan, porque una cifra como "+50.9%" no cabe en un tercio.
- **Espaciado:** entre secciones, 64 (375), 96 (768 y 1024) y 128 (1440), como en 10.3.

### 10.8 Enlace de las filas de proyecto

El enlace envuelve solo el título y lo usa como nombre accesible (`aria-labelledby`). Su `::after` cubre toda la fila, así que el área de clic y el anillo de foco son los de la fila entera. Envolver la fila entera con ese nombre rompía WCAG 2.5.3, porque el texto visible del enlace incluía la línea y la etiqueta.

## 11. Tema oscuro (aprobado por Frander, maqueta `design/maqueta-oscura-v4/`)

Maqueta: `design/maqueta-oscura-v4/` (`index.html`, `caso.html`, `maqueta.css`), rama `diseno/maqueta-oscura`. Capturas de referencia en `design/capturas/maqueta-oscura-v4/` (las saca `node design/maqueta-oscura-v4/capturar.mjs`). Manda la maqueta: colores, textos y layout no cambian sin preguntarle a Frander. El tema claro se retira; no hay selector de tema.

### 11.1 Color

| Token                   | Valor     | Uso                                                     |
| ----------------------- | --------- | ------------------------------------------------------- |
| `--color-paper`         | `#0A0A0B` | fondo                                                   |
| `--color-surface`       | `#121214` | tarjetas, recuadros del stack, campos, portadas         |
| `--color-ink`           | `#F5F3EF` | texto y títulos; relleno del hover de los botones       |
| `--color-ink-soft`      | `#A8A39A` | texto secundario, bordes de campos                      |
| `--color-line`          | `#26252A` | filetes y bordes de tarjetas (decorativo)               |
| `--color-accent`        | `#FF8A4C` | botón principal, índices `(01)`, herramientas, foco     |
| `--color-accent-strong` | `#FFA574` | variante clara del acento (reservada para estados)      |

Un solo acento, naranja. Nada de azul ni de un segundo color de apoyo. El texto sobre el acento va en `#0A0A0B` (paper).

Contraste (WCAG 2.x, calculado con la fórmula de luminancia relativa):

| Texto                | Fondo                     | Contraste | Uso                                         |
| -------------------- | ------------------------- | --------- | ------------------------------------------- |
| ink `#F5F3EF`        | paper `#0A0A0B`           | 17.86:1   | texto y títulos                             |
| ink                  | surface `#121214`         | 16.88:1   | texto en tarjetas y campos                  |
| ink-soft `#A8A39A`   | paper                     | 7.89:1    | texto secundario                            |
| ink-soft             | surface                   | 7.46:1    | recuadros del stack, borde de campos        |
| accent `#FF8A4C`     | paper                     | 8.47:1    | índices, herramientas, etiquetas, enlaces   |
| accent               | surface                   | 8.01:1    | iconos y textos de acento en tarjetas       |
| paper `#0A0A0B`      | accent                    | 8.47:1    | botón principal                             |
| paper                | accent-strong `#FFA574`   | 10.26:1   | estado claro del acento                     |
| paper                | ink                       | 17.86:1   | texto del botón en hover (relleno de ink)   |

Todo pasa AA para texto normal; de hecho todo supera 7:1 (AAA). `line` (1.30:1) es solo decorativo: nunca lleva texto ni delimita un campo.

### 11.2 Piezas nuevas

1. **Intro "FC".** Pantalla negra (`#050506`) con las letras F (ink) y C (acento) que suben, una línea de acento que se dibuja y debajo los roles que rotan (Full Stack Developer, Mobile Developer, QA Automation, Data Analyst). Dura unos 3 s y sale hacia arriba. Una vez por sesión (`sessionStorage`). No bloquea la navegación: no recibe clics (`pointer-events: none`), la página carga e hidrata debajo, y cualquier tecla, clic o rueda la cierra. Con `prefers-reduced-motion: reduce` no se muestra. Sin JavaScript tampoco.
2. **Header fijo** (sticky, fondo paper al 80 % con desenfoque): nombre, menú About me, Projects, Stack, Experience, Contact y QA Lab (página aparte) con la sección activa subrayada en acento (scroll-spy), selector EN/ES y "Download CV". Debajo de 1024 el menú pasa a un panel desplegable.
3. **Hero:** monograma "FC" calado detrás (solo contorno en `line`), retícula de puntos de acento que se desvanece, nombre, rol que rota cada 2.6 s (Full Stack Developer, QA Automation, Back-End Developer, Data Analyst, Mobile Developer) con sus herramientas en acento, línea de valor y tres botones con icono: WhatsApp (principal), LinkedIn y GitHub. Debajo, ubicación y estado con punto de acento, y la **cinta de tecnologías** (marquee) con filetes arriba y abajo. El CV no va en el hero: va en el header y al final de la página.
4. **About me (01)** justo después del hero: título a la izquierda, párrafo en serif a la derecha y, debajo a todo el ancho, Now / Looking for / Before en tres columnas desde 1024.
5. **Índices** `(01)` a `(06)` en acento sobre cada h2: About (01), Selected work (02), Other projects (03), Stack (04), Experience (05), Contact (06).
6. **Tarjetas de proyecto:** portada con borde `line`, **esquinas** de acento (8 trazos de 14 px a 10 px del borde, opacidad 0.4; en hover se acercan a 6 px y llegan a 1), **brillo que sigue al cursor** (gradiente radial de acento al 16 % en la posición del puntero) y una flecha en círculo de acento que entra en hover. Texto: contexto en etiqueta, título, línea y tecnologías en acento.
7. **Stack con iconos:** recuadros (`surface`, borde `line`, radio 6) con el icono de `simple-icons` delante del nombre, pintado con CSS `mask` en `currentColor`; en hover el icono y el borde pasan a acento. REST usa un SVG propio (`< / >`). Los SVG se copian a `public/icons/stack/` (la CSP solo permite `self`).
8. **Aparición al hacer scroll:** cada bloque entra una vez (subir 36 px, desde la izquierda 48 px o un "pop" de 0.94), escalonado 80 ms dentro de su grupo. Al terminar se le quita la clase para que el hover siga funcionando. Las apariciones esperan a que termine la intro.
9. **Botones:** relleno de ink que sube desde abajo en hover (el texto pasa a paper) y el icono de flecha se desliza; al presionar, `scale(0.97)`.
10. **Cierre:** "Want the full story?" con el botón "Download CV" al final del contacto.

### 11.3 Tipografía

Las mismas fuentes (Newsreader 500 y 600, Schibsted Grotesk 400, 500 y 600). Los 4 niveles de 10.2 dejan de ser exclusivos: la maqueta usa también el rol del hero (26 a 36 px), el párrafo de About (24 a 30 px), las tecnologías de la cinta (22 px) y los recuadros del stack (15 px).

| Nivel                 | 375                                  | 1440   |
| --------------------- | ------------------------------------ | ------ |
| h1 del hero           | `clamp(2.75rem, 1.4rem + 6vw, 5.5rem)` | 88 px  |
| h2 de sección         | 32 px                                | 48 px  |
| Rol del hero          | 26 px                                | 36 px  |
| h3 de tarjeta         | 28 px                                | 36 (grande) y 28 px |
| Índice y etiquetas    | 13 px, mayúsculas                    | 13 a 14 px |

### 11.4 Movimiento

Solo `transform` y `opacity`, con `motion` o CSS (nada de GSAP ni three.js). Easing `cubic-bezier(0.23, 1, 0.32, 1)`; la salida de la intro usa `cubic-bezier(0.76, 0, 0.24, 1)`. Con `prefers-reduced-motion: reduce`: sin intro, sin rotación de roles, sin cinta en movimiento, sin desplazamientos; las apariciones quedan visibles desde el inicio. Nada se anima más de una vez al hacer scroll.

### 11.5 Caso de estudio y Open Graph

El caso usa el mismo tema oscuro y el mismo header. Las portadas de 10.6 estaban hechas sobre una placa clara (`#F2EFEA`) y se veían como un bloque crema sobre el negro. La primera versión oscura (`-v3`) apoyaba la captura sobre una placa `surface` con margen, pero como casi todas las capturas son blancas quedaba una franja negra alrededor del bloque blanco. Desde `-v4` las capturas van a sangre: llenan el cuadro 16:10 de borde a borde, sin placa ni anillo, y el único borde es el filete `line` de 1 px del marco `.ph`. El diagrama de `payments-service` (horizontal y vertical) usa los tokens oscuros. Se publican como `portada-v4.webp`, `portada-v4.es.webp` y `portada-vertical-v4.webp`, y las versiones anteriores se borran. En la página, cada portada va en el marco `.ph`: borde `line`, esquinas de acento y radio 10. Las capturas de los sitios (claras) son contenido de otros sitios y no se retocan. Las imágenes Open Graph pasan a fondo paper oscuro, texto ink y la barra de acento.

### 11.6 Lo que no se hace (reemplaza a la sección 7 donde choque)

- Segundo color de acento (azul o cualquier otro), gradientes de fondo de sección, violeta.
- Iconos de colores por tecnología: los iconos van en un solo color (ink-soft, acento en hover).
- Cargar iconos o fuentes desde CDNs: todo se sirve desde el propio sitio.
- Copiar código de librerías de componentes animados (forgeui prohíbe copiarlo; VengeanceUI y animate-ui son solo referencia de ideas).
- Scroll-jacking, cursores personalizados, parallax, 3D y WebGL.

### 11.7 Quinto grupo del stack y diagrama de pagos

- Stack: quinto grupo, "Infra y observabilidad" (aprobado por Frander). 3 columnas en 1024 y 5 desde 1280, con filas compartidas (`subgrid`) para que los recuadros arranquen alineados.
- Caso `payments-service`: diagrama SVG propio con los tokens del sitio y las fuentes embebidas; ancho desde 600 px y vertical debajo. El naranja solo marca los números de los pasos. Lo genera `design/diagramas/arquitectura-pagos.mjs`.

### 11.8 Portada de payments-service

- La portada dejó de ser el diagrama resumido (repetía el diagrama del caso). Ahora es la captura real del dashboard de Grafana (`p6-dashboard-carga.png` del repo), igual en los dos idiomas: `portada-v5.webp` (16:10) y `portada-vertical-v5.webp` (menos de 600 px, con los paneles apilados). La genera `design/diagramas/portada-pagos.mjs`; reemplaza lo dicho en 10.6 sobre este caso.

### 11.9 Portada de comprobante-cr

- Captura real del validador (`web/tests/capturas/` del repo), a sangre como en 11.5: `portada-v1.webp` (16:10) y `portada-vertical-v1.webp` (menos de 600 px). La interfaz está en español en los dos idiomas.

### 11.10 QA Lab (`/qa`, aprobado por Frander: 2026-12-16)

Página de ingeniería sobre la suite de Cypress. No agrega colores, tipos, componentes de movimiento. Tiene entrada en el menú de arriba (2026-12-16).

- **Encabezado:** como el de un caso (h1, frase en 20 a 24 px), la fecha de la última corrida con el punto de acento y dos botones: repositorio (principal) y plan de pruebas.
- **Cifras:** el bloque de métricas del caso (121, 29, 5) a todo el ancho y debajo dos barras, lado a lado desde 1024: las 121 pruebas apiladas (API, móvil, escritorio) y los 29 casos como segmentos por tipo. Solo tokens (acento, ink, ink-soft y contorno de acento) y cada valor escrito en la leyenda. Los conteos por tipo salen de los datos (`src/lib/qa.ts`).
- **Primera pantalla:** desde 1024, el encabezado ocupa 5/12 y las cifras con sus barras 7/12, en la misma fila, para que se vea evidencia sin bajar; el diagrama empieza debajo. En celular van apilados.
- **Diagrama:** SVG propio como el de pagos (`public/qa/pipeline-*.svg`), pieza principal a todo el ancho debajo de las barras; bajo 1024 px va la versión vertical. Lint, API y E2E se dibujan en paralelo porque así corren en el workflow.
- **Cuerpo:** cada bloque (cómo funciona, casos, bugs, decisiones, límites) lleva el título a la izquierda y el contenido en dos tercios a la derecha desde 1024; el texto se queda en 68ch. En "cómo funciona" va una captura de la última corrida de Actions.
- **Matriz:** un `<details>` por tipo con su conteo en el encabezado; el primero abierto. Dentro, tabla real de ID y caso. Sin scroll horizontal. El estado no se repite por fila: la corrida va una vez, arriba. Solo CP-10 lleva nota.
- **Bugs:** lista ordenada con filete entre entradas: título, dónde, severidad, causa (solo si está escrita), enlaces al PR y a donde quedó registrado, y el par antes y después al ancho medido (`public/qa/`, recortes de `design/pr-desbordes/`), lado a lado desde 768.
- **Límites:** bloque con filete de acento a la izquierda.
- **Salida:** enlace al inicio. La página se enlaza desde el menú y desde la fila de la suite en "Más proyectos".

### 11.11 Caso purareserva-mobile, dos destacados en grande y hero en pantallas bajas

- **Destacados:** son cuatro. Los dos primeros (`comprobante-cr` y `purareserva-mobile`) van en grande. Por debajo de 1024 van apilados (portada arriba a todo el ancho y texto abajo); desde 1024, lado a lado y alternados: el segundo lleva la portada en las columnas 6 a 12 y el texto en 1 a 5, sin cambiar el orden del DOM, y su entrada llega desde la derecha (también solo desde 1024). El nombre `comprobante-cr` no se parte en el guion (`TitleText`). Los otros dos van en dos columnas. Desde 1024: 128 px entre filas y 48 px entre columnas; en celular, 72 px entre tarjetas y la portada siempre arriba.
- **Otros proyectos:** cinco filas, en este orden: `nicoya-zmt`, `asada-gamalotal`, `pipeline-bccr`, `turismo-cr` y la suite de QA.
- **Portadas de la app:** tres capturas reales sobre `#121214`, sin recortes (`design/diagramas/portada-mobile.mjs`): 16:10 en fila; vertical con Explorar y el tour arriba y la agenda abajo.
- **Botones del caso:** demo principal; repo, video y APK secundarios, y pasan a otra línea si no caben. El video es un enlace, no va incrustado.
- **Hero:** desde 1024 de ancho y hasta 850 de alto, el "FC" se mide contra el alto de la pantalla y se ajustan los márgenes, para que la línea de valor y los botones se vean sin bajar.
- **Iconos:** Maestro no está en simple-icons 12.4.0 y usa un SVG propio, como REST.
