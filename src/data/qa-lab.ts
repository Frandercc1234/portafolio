// Datos del QA Lab (/qa). Todo sale del repo Frandercc1234/portafolio-qa-cypress: README.md,
// docs/plan-de-pruebas.md, docs/hallazgos-2026-12-15.md y los issues #1 y #2. No agregar nada que
// no esté ahí. Las cifras son las de la última corrida, no las del sitio de hoy.
// El texto entre `acentos graves` se muestra como código.

export type Localized = Record<'en' | 'es', string>;

export const QA_REPO = 'https://github.com/Frandercc1234/portafolio-qa-cypress';
export const QA_PLAN_URL = `${QA_REPO}/blob/main/docs/plan-de-pruebas.md`;
const QA_FINDINGS_URL = `${QA_REPO}/blob/main/docs/hallazgos-2026-12-15.md`;
const SITE_PULL = 'https://github.com/Frandercc1234/portafolio/pull';

export const LAST_RUN = {
  date: '2026-12-29',
  total: 125,
  api: 8,
  mobile: 57,
  desktop: 60,
} as const;

export const SUMMARY: Localized = {
  en: 'A Cypress 16 and TypeScript suite that tests this portfolio in production.',
  es: 'Una suite de Cypress 16 y TypeScript que prueba este portafolio en producción.',
};

export const HOW_IT_WORKS: Localized[] = [
  {
    en: 'A written test plan, `docs/plan-de-pruebas.md`, sets the scope and the 29 test cases.',
    es: 'Un plan de pruebas escrito, `docs/plan-de-pruebas.md`, fija el alcance y los 29 casos de prueba.',
  },
  {
    en: 'E2E tests run on mobile (375×812) and desktop (1440×900).',
    es: 'Las pruebas E2E corren en móvil (375×812) y en escritorio (1440×900).',
  },
  {
    en: 'API tests use `cy.request`.',
    es: 'Las pruebas de API usan `cy.request`.',
  },
  {
    en: 'GitHub Actions runs lint, API and E2E on every push, and once a day at 06:00 UTC against production.',
    es: 'GitHub Actions corre lint, API y E2E en cada push, y una vez al día a las 06:00 UTC contra producción.',
  },
  {
    en: 'On a failure, CI uploads screenshots and videos.',
    es: 'Si algo falla, la CI sube capturas y videos.',
  },
  {
    en: 'The suite does not change the site. Findings are reported as issues with a bug template.',
    es: 'La suite no modifica el sitio. Los hallazgos se reportan como issues con una plantilla de bug.',
  },
];

export type CaseType = 'e2e' | 'regression' | 'a11y' | 'api';

export type TestCase = { id: string; type: CaseType; name: Localized; note?: Localized };

function testCase(id: number, type: CaseType, en: string, es: string, note?: Localized): TestCase {
  return { id: `CP-${String(id).padStart(2, '0')}`, type, name: { en, es }, note };
}

export const TEST_CASES: TestCase[] = [
  testCase(
    1,
    'e2e',
    'Home `/en`: name and CV in the header and at the end',
    'Inicio `/en`: nombre y CV en cabecera y al final',
  ),
  testCase(
    2,
    'e2e',
    'Home `/es`: name and CV in the header and at the end',
    'Inicio `/es`: nombre y CV en cabecera y al final',
  ),
  testCase(
    3,
    'e2e',
    'The 4 featured cards open their case',
    '4 tarjetas destacadas navegan a su caso',
  ),
  testCase(
    4,
    'e2e',
    'Cases in English: `h1` and their sections',
    'Casos en inglés: `h1` y sus secciones',
  ),
  testCase(
    5,
    'e2e',
    'Cases in Spanish: `h1` and their sections',
    'Casos en español: `h1` y sus secciones',
  ),
  testCase(
    6,
    'regression',
    'The language switch keeps the path',
    'Selector de idioma conserva la ruta',
  ),
  testCase(7, 'e2e', 'An unknown slug returns 404', 'Slug inexistente devuelve 404'),
  testCase(8, 'a11y', 'Mobile menu and desktop menu', 'Menú móvil y menú de escritorio'),
  testCase(
    9,
    'a11y',
    'The empty form shows an error per field',
    'Formulario vacío muestra errores por campo',
  ),
  testCase(
    10,
    'regression',
    'No horizontal scroll (320 to 1440 px)',
    'Sin scroll horizontal (320 a 1440 px)',
    {
      en: 'Passes after fixing findings 1 and 2 of 2026-12-15 (bugs 3 and 4 below).',
      es: 'Pasa tras corregir los hallazgos 1 y 2 del 2026-12-15 (los bugs 3 y 4 de abajo).',
    },
  ),
  testCase(11, 'api', '`sitemap.xml`: 200 and 20 URLs', '`sitemap.xml`: 200 y 20 URLs'),
  testCase(12, 'api', '`robots.txt` points to the sitemap', '`robots.txt` apunta al sitemap'),
  testCase(13, 'api', 'The home OG is `image/png`', 'OG del inicio es `image/png`'),
  testCase(14, 'api', 'A case OG is `image/png`', 'OG de un caso es `image/png`'),
  testCase(15, 'api', 'CV PDF: 200 and `application/pdf`', 'PDF del CV: 200 y `application/pdf`'),
  testCase(16, 'api', 'Security headers are present', 'Encabezados de seguridad presentes'),
  testCase(
    17,
    'api',
    '`/` opens in English even with `Accept-Language: es`',
    '`/` abre en inglés aunque llegue `Accept-Language: es`',
  ),
  testCase(18, 'e2e', 'Hero: WhatsApp, LinkedIn and GitHub', 'Hero: WhatsApp, LinkedIn y GitHub'),
  testCase(19, 'e2e', 'Home sections in order', 'Secciones del inicio en orden'),
  testCase(20, 'e2e', 'Menu scroll-spy (desktop only)', 'Scroll-spy del menú (solo escritorio)'),
  testCase(
    21,
    'e2e',
    'Featured cases in order, `comprobante-cr` and `purareserva-mobile` first and large',
    'Destacados en orden, `comprobante-cr` y `purareserva-mobile` primero y en grande',
  ),
  testCase(
    22,
    'e2e',
    '"Other projects" lists the right ones',
    '"Other projects" lista los que corresponden',
  ),
  testCase(
    23,
    'e2e',
    'The 4 cases in "Other projects" open their case',
    'Los 4 casos de "Other projects" navegan a su caso',
  ),
  testCase(
    24,
    'e2e',
    'Stack: 5 groups with an icon per technology',
    'Stack: 5 grupos con icono por tecnología',
  ),
  testCase(25, 'e2e', '"FC" intro: once per session', 'Intro "FC": una vez por sesión'),
  testCase(
    26,
    'e2e',
    '"Next project" goes through the 8 cases',
    '"Next project" recorre los 8 casos',
  ),
  testCase(27, 'e2e', '`comprobante-cr`: case figures', '`comprobante-cr`: cifras del caso'),
  testCase(
    28,
    'e2e',
    '`comprobante-cr`: limits block visible',
    '`comprobante-cr`: bloque de límites visible',
  ),
  testCase(
    29,
    'e2e',
    '`comprobante-cr`: demo notice without "30 s"',
    '`comprobante-cr`: aviso del demo sin "30 s"',
  ),
];

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption: Localized;
};

export type Bug = {
  title: Localized;
  where: Localized;
  severity: 'medium' | 'low';
  cause?: Localized;
  note?: Localized;
  /** Dónde quedó escrito: el issue o el documento de hallazgos. */
  source: { href: string; label: Localized };
  fix: { href: string; label: string };
  shots?: Shot[];
};

/** Par antes y después de un bug: recortes de `design/pr-desbordes/`. `at` es el ancho medido. */
function pair(
  bug: number,
  width: number,
  height: number,
  at: number,
  before: [en: string, es: string],
  after: [en: string, es: string],
): Shot[] {
  return [
    { state: 'antes', alt: before, en: 'Before', es: 'Antes' },
    { state: 'despues', alt: after, en: 'After', es: 'Después' },
  ].map(({ state, alt: [altEn, altEs], en, es }) => ({
    src: `/qa/bug-${bug}-${state}.webp`,
    width,
    height,
    alt: { en: altEn, es: altEs },
    caption: { en: `${en}, at ${at} px`, es: `${es}, a ${at} px` },
  }));
}

const PR5 = { href: `${SITE_PULL}/5`, label: 'portafolio#5' };
const PR20 = { href: `${SITE_PULL}/20`, label: 'portafolio#20' };

const FINDINGS = {
  href: QA_FINDINGS_URL,
  label: { en: 'Findings of 2026-12-15', es: 'Hallazgos del 2026-12-15' },
};

function issue(n: number) {
  return { href: `${QA_REPO}/issues/${n}`, label: { en: `Issue #${n}`, es: `Issue #${n}` } };
}

/** En orden cronológico: los issues #1 y #2 y después los tres hallazgos del 2026-12-15. */
export const BUGS: Bug[] = [
  {
    title: {
      en: 'The header overflowed at 320 and 768 px',
      es: 'La cabecera se desbordaba a 320 y 768 px',
    },
    where: { en: 'Header, at 320 and 768 px', es: 'Cabecera, a 320 y 768 px' },
    severity: 'medium',
    source: issue(1),
    fix: PR5,
    shots: pair(
      1,
      320,
      68,
      320,
      [
        'Header at 320 px, light theme: the Menu button is cut off at the right edge.',
        'Cabecera a 320 px, tema claro e interfaz en inglés: el botón Menu queda cortado en el borde derecho.',
      ],
      [
        'The same header after the fix: the name takes two lines and the whole Menu button fits.',
        'La misma cabecera ya corregida: el nombre ocupa dos líneas y el botón Menu entra completo.',
      ],
    ),
  },
  {
    title: {
      en: 'The home contact section scrolled sideways',
      es: 'La sección de contacto del inicio tenía scroll horizontal',
    },
    where: {
      en: 'Home, contact section, at 1024 px',
      es: 'Inicio, sección de contacto, a 1024 px',
    },
    severity: 'medium',
    source: issue(2),
    fix: PR5,
    shots: pair(
      2,
      504,
      254,
      1024,
      [
        'Contact section at 1024 px, light theme: the email address is cut off at the right edge of the screen.',
        'Sección de contacto a 1024 px, tema claro e interfaz en inglés: el correo queda cortado en el borde derecho de la pantalla.',
      ],
      [
        'The same section after the fix: the whole email address fits on screen.',
        'La misma sección ya corregida: el correo se ve completo.',
      ],
    ),
  },
  {
    title: {
      en: 'The home scrolled 8 px sideways',
      es: 'El inicio se desplazaba 8 px en horizontal',
    },
    where: {
      en: 'Home, with a classic scrollbar',
      es: 'Inicio, con barra de scroll clásica',
    },
    severity: 'medium',
    cause: {
      en: '`.hero::before` used `50vw`, which includes the scrollbar.',
      es: '`.hero::before` usaba `50vw`, que incluye la barra.',
    },
    source: FINDINGS,
    fix: PR20,
    shots: pair(
      3,
      375,
      160,
      375,
      [
        'Bottom of the home page in a 375 px window: there is a horizontal scrollbar.',
        'Parte de abajo del inicio en una ventana de 375 px, interfaz en inglés: hay una barra de scroll horizontal.',
      ],
      [
        'The same view after the fix: there is no horizontal scrollbar.',
        'La misma vista ya corregida: no hay barra de scroll horizontal.',
      ],
    ),
  },
  {
    title: {
      en: 'The header overflowed around 360 px',
      es: 'La cabecera se desbordaba cerca de 360 px',
    },
    where: { en: 'Header, around 360 px', es: 'Cabecera, cerca de 360 px' },
    severity: 'low',
    cause: {
      en: 'The header row (name, language switch and Menu button) did not fit. The rule that lets the name wrap looks at the window width, not the usable width.',
      es: 'La fila de la cabecera (nombre, selector de idioma y botón Menu) no cabía. La regla que deja partir el nombre mira el ancho de la ventana y no el útil.',
    },
    source: FINDINGS,
    fix: PR20,
    shots: pair(
      4,
      360,
      104,
      360,
      [
        'Header at 360 px: the Menu button is cut off at the right edge.',
        'Cabecera a 360 px, interfaz en inglés: el botón Menu queda cortado en el borde derecho.',
      ],
      [
        'The same header after the fix: the whole Menu button fits on screen.',
        'La misma cabecera ya corregida: el botón Menu entra completo en la pantalla.',
      ],
    ),
  },
  {
    title: {
      en: 'The CV button wrapped into two lines',
      es: 'El botón de CV se partía en dos líneas',
    },
    where: { en: 'Header, at 1024 px', es: 'Cabecera, a 1024 px' },
    severity: 'low',
    note: {
      en: 'I found it by measuring: no test covered it.',
      es: 'Lo encontré midiendo: ninguna prueba lo cubría.',
    },
    source: FINDINGS,
    fix: PR20,
    shots: pair(
      5,
      360,
      88,
      1024,
      [
        'Header at 1024 px: the Download CV button is split into two lines.',
        'Cabecera a 1024 px, interfaz en inglés: el botón Download CV está partido en dos líneas.',
      ],
      [
        'The same header after the fix: the Download CV button fits on one line.',
        'La misma cabecera ya corregida: el botón Download CV entra en una línea.',
      ],
    ),
  },
];

export const DECISIONS: { title: Localized; text: Localized }[] = [
  {
    title: {
      en: 'The form is never sent with valid data',
      es: 'El formulario nunca se envía con datos válidos',
    },
    text: {
      en: 'A valid message would reach my inbox, and I do not try to solve or skip Turnstile. The test sends the form empty. The server rejects it with `VALIDATION`, and the test fails if the response ever contains `"ok":true`. I could have sent a real test message, but that means mail in my inbox on every run.',
      es: 'Un mensaje válido llegaría a mi correo, y no intento resolver ni saltar Turnstile. La prueba envía el formulario vacío. El servidor lo rechaza con `VALIDATION`, y la prueba falla si la respuesta llega a contener `"ok":true`. Pude enviar un mensaje de prueba real, pero eso significa un correo en mi bandeja en cada corrida.',
    },
  },
  {
    title: { en: 'Analytics requests are blocked', es: 'Las peticiones de analítica se bloquean' },
    text: {
      en: 'A support file blocks the requests to `/_vercel/insights/` in every test. I could have left them alone, but then every CI run and the daily check would count as a visit in Vercel Analytics.',
      es: 'Un archivo de soporte bloquea las peticiones a `/_vercel/insights/` en todas las pruebas. Pude dejarlas pasar, pero entonces cada corrida de CI y la revisión diaria contarían como una visita en Vercel Analytics.',
    },
  },
  {
    title: {
      en: 'Overflow is measured with `scrollWidth` against `clientWidth`',
      es: 'El desborde se mide con `scrollWidth` contra `clientWidth`',
    },
    text: {
      en: 'The headless browser in Cypress reserves a classic scrollbar of 15 px. At first I compared against `window.innerWidth`, and that hid up to 15 px of overflow. Now I compare against `clientWidth`, which is the width the page really has.',
      es: 'El navegador headless de Cypress reserva un scrollbar clásico de 15 px. Al principio comparaba contra `window.innerWidth`, y eso escondía hasta 15 px de desborde. Ahora comparo contra `clientWidth`, que es el ancho que de verdad queda para la página.',
    },
  },
  {
    title: { en: 'The suite reports, it does not fix', es: 'La suite reporta, no corrige' },
    text: {
      en: 'The tests repo does not modify the site. Each finding becomes an issue with the bug template. I could have patched the site from the test project, but then the tests would no longer be an independent check.',
      es: 'El repo de pruebas no modifica el sitio. Cada hallazgo queda como un issue con la plantilla de bug. Pude parchear el sitio desde el proyecto de pruebas, pero entonces las pruebas dejarían de ser una revisión independiente.',
    },
  },
];

export const LIMITS: Localized[] = [
  {
    en: 'It does not send the real form and does not try to skip Turnstile.',
    es: 'No envía el formulario real ni intenta saltar Turnstile.',
  },
  {
    en: 'It does not measure performance, and runs no load or security tests.',
    es: 'No mide rendimiento ni hace pruebas de carga o de seguridad.',
  },
  { en: 'It does not compare screenshots.', es: 'No compara capturas.' },
  {
    en: 'It tests no browsers other than the ones Cypress provides.',
    es: 'No prueba otros navegadores que los de Cypress.',
  },
  {
    en: 'It runs against production, so a content change can break assertions.',
    es: 'Corre contra producción, así que un cambio de contenido puede romper aserciones.',
  },
  {
    en: 'GitHub turns off scheduled workflows after 60 days without activity.',
    es: 'GitHub desactiva los workflows programados tras 60 días sin actividad.',
  },
];

/** Del plan de pruebas ("Bugs conocidos"), revisado el día de la última corrida. */
export const OPEN_BUGS: Localized = {
  en: 'The test plan, last reviewed on 2026-12-16, lists no open bugs.',
  es: 'El plan de pruebas, revisado por última vez el 2026-12-16, no registra bugs abiertos.',
};
