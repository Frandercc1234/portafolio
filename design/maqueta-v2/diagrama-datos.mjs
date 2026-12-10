// Datos y estilos del diagrama de payments-service: los usan la versión horizontal (portadas.mjs)
// y la vertical para celular (diagrama-vertical.mjs). Versión resumida del diagrama del README:
// la observabilidad va en un solo bloque. El marco encierra lo que despliegan Compose y el chart de Helm.
import fs from 'node:fs';

// Tokens del tema oscuro (DESIGN.md 11.1). Las portadas del tema claro eran las -v2.
export const C = {
  paper: '#0A0A0B', surface: '#121214', ink: '#F5F3EF', soft: '#A8A39A', line: '#26252A', accent: '#FF8A4C',
};
/** Sufijo de los archivos publicados: se cambia el nombre al reemplazar una imagen (caché). */
export const VERSION = 'v4';
export const b64 = (f) => fs.readFileSync(f).toString('base64');
const font = (family, file, weight) =>
  `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/ttf;base64,${b64(`src/assets/fonts/${file}`)})}`;
export const FONTS =
  font('News', 'Newsreader-Medium.ttf', 500) +
  font('Schib', 'SchibstedGrotesk-Regular.ttf', 400) +
  font('Schib', 'SchibstedGrotesk-Medium.ttf', 500);

export const head = (id, color) =>
  `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker>`;

export const TEXT = {
  en: {
    merchant: ['Merchant backend', 'Idempotency-Key'],
    provider: ['Provider', 'simulated, signed webhook'],
    keycloak: ['Keycloak', 'issues the JWT'],
    api: ['payments API', 'Spring Boot'],
    db: ['PostgreSQL', 'payment, ledger, outbox'],
    relay: ['Outbox relay', 'separate process'],
    rabbit: ['RabbitMQ', 'publisher confirms'],
    notif: ['notifications', 'idempotent consumer'],
    notifDb: ['PostgreSQL', 'notifications'],
    dlq: ['Dead-letter queue', 'after retries'],
    obs: ['Observability', 'OpenTelemetry, Tempo, Prometheus and Grafana'],
    frame: 'Compose or Kubernetes (Helm)',
  },
  es: {
    merchant: ['Backend del comercio', 'Idempotency-Key'],
    provider: ['Proveedor', 'simulado, webhook firmado'],
    keycloak: ['Keycloak', 'emite el JWT'],
    api: ['API de pagos', 'Spring Boot'],
    db: ['PostgreSQL', 'pago, libro mayor, outbox'],
    relay: ['Relay del outbox', 'proceso aparte'],
    rabbit: ['RabbitMQ', 'confirma cada envío'],
    notif: ['notificaciones', 'consumidor idempotente'],
    notifDb: ['PostgreSQL', 'notificaciones'],
    dlq: ['DLQ', 'tras los reintentos'],
    obs: ['Observabilidad', 'OpenTelemetry, Tempo, Prometheus y Grafana'],
    frame: 'Compose o Kubernetes (Helm)',
  },
};

// La flecha doble (comercio y Keycloak) usa el marcador `s` en el origen: pedido y entrega del token.
export const DEFS = `<defs>${head('g', C.soft)}${head('a', C.accent)}${head('s', C.soft).replace('orient="auto"', 'orient="auto-start-reverse"')}</defs>`;
export const arrow = (d, accent = false, both = false) =>
  `<path d="${d}" fill="none" stroke="${accent ? C.accent : C.soft}" stroke-width="${accent ? 4 : 2.5}" marker-end="url(#${accent ? 'a' : 'g'})"${both ? ' marker-start="url(#s)"' : ''}/>`;
export const frame = ({ x, y, w, h, label, size, labelX, labelY, anchor }) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="none" stroke="${C.soft}" stroke-width="1.5" stroke-dasharray="8 7"/>
  <text x="${labelX}" y="${labelY}" style="font:500 ${size}px Schib;fill:${C.soft};text-anchor:${anchor}">${label}</text>`;

/** Falla si algún texto se sale de su caja (cada `<g data-w>` es una). */
export async function assertTextFits(page, lang) {
  const wide = await page.evaluate(() =>
    [...document.querySelectorAll('g[data-w]')].flatMap((g) =>
      [...g.querySelectorAll('text')]
        .filter((t) => t.getComputedTextLength() > Number(g.dataset.w) - 12)
        .map((t) => t.textContent),
    ),
  );
  if (wide.length) throw new Error(`Texto fuera de la caja (${lang}): ${wide.join(', ')}`);
}
