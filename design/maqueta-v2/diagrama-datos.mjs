// Datos y estilos del diagrama de payments-service: los usan la versión horizontal (portadas.mjs)
// y la vertical para celular (diagrama-vertical.mjs). Mismos nodos y flechas que el README.
import fs from 'node:fs';

export const C = {
  paper: '#FAF8F5', surface: '#F2EFEA', ink: '#1A1917', soft: '#5E5A54', line: '#E4E0D9', accent: '#C2410C',
};
export const b64 = (f) => fs.readFileSync(f).toString('base64');
const font = (family, file, weight) =>
  `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/ttf;base64,${b64(`src/assets/fonts/${file}`)})}`;
export const FONTS =
  font('News', 'Newsreader-Medium.ttf', 500) +
  font('Schib', 'SchibstedGrotesk-Regular.ttf', 400) +
  font('Schib', 'SchibstedGrotesk-Medium.ttf', 500);

export const head = (id, color) =>
  `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${color}"/></marker>`;

// Orden: cliente, proveedor, API, base de pagos, relay, RabbitMQ, notificaciones, su base y la DLQ.
export const TEXT = {
  en: [
    ['Client', 'Idempotency-Key'], ['Provider', 'simulated, signed webhook'], ['payments API', 'Spring Boot'],
    ['PostgreSQL', 'payment, ledger, outbox'], ['Outbox relay', 'separate process'], ['RabbitMQ', 'publisher confirms'],
    ['notifications', 'idempotent consumer'], ['PostgreSQL', 'notifications'], ['Dead-letter queue', 'after retries'],
  ],
  es: [
    ['Cliente', 'Idempotency-Key'], ['Proveedor', 'simulado, webhook firmado'], ['API de pagos', 'Spring Boot'],
    ['PostgreSQL', 'pago, libro mayor, outbox'], ['Relay del outbox', 'proceso aparte'], ['RabbitMQ', 'confirma cada envío'],
    ['notificaciones', 'consumidor idempotente'], ['PostgreSQL', 'notificaciones'], ['DLQ', 'tras los reintentos'],
  ],
};
