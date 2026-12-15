// Dibuja la arquitectura de payments-service para el caso, con las coordenadas puestas a mano:
// una versión ancha (720 de ancho) y una vertical (360) para menos de 600 px, en inglés y español.
// Uso, desde la raíz: node design/diagramas/arquitectura-pagos.mjs
//
// Datos del repo Frandercc1234/payments-service: los dos diagramas de "Arquitectura" y
// "Observabilidad" del README, docker-compose.yml y observability/prometheus/prometheus.yml
// (Prometheus lee la API, notificaciones y RabbitMQ; el relay no tiene servidor HTTP).
import fs from 'node:fs';

// Tokens del sitio (DESIGN.md 11.1).
const C = {
  paper: '#0A0A0B',
  surface: '#121214',
  ink: '#F5F3EF',
  soft: '#A8A39A',
  line: '#26252A',
  accent: '#FF8A4C',
};

// Un SVG cargado como imagen no ve las fuentes de la página: van embebidas.
const font = (family, file) =>
  `@font-face{font-family:${family};src:url(data:font/ttf;base64,${fs.readFileSync(`src/assets/fonts/${file}`).toString('base64')})}`;
const FONTS = font('News', 'Newsreader-Medium.ttf') + font('Schib', 'SchibstedGrotesk-Regular.ttf');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Caja con título (serif) y líneas debajo (sans). */
function box(x, y, w, h, title, ...subs) {
  const cx = x + w / 2;
  const top = y + h / 2 - (subs.length * 19) / 2 + 6;
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.surface}" stroke="${C.line}" stroke-width="1.5"/>` +
    `<text class="t" x="${cx}" y="${top}">${esc(title)}</text>` +
    subs
      .map((s, i) => `<text class="s" x="${cx}" y="${top + 20 + i * 19}">${esc(s)}</text>`)
      .join('')
  );
}

/** Marco punteado con su nombre arriba a la derecha. */
const group = (x, y, w, h, label, labelX = x + w - 12) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="none" stroke="${C.line}" stroke-width="1.5" stroke-dasharray="6 6"/>` +
  `<text class="g" x="${labelX}" y="${y + 22}">${esc(label)}</text>`;

const arrow = (d) =>
  `<path d="${d}" fill="none" stroke="${C.soft}" stroke-width="1.5" marker-end="url(#h)"/>`;

/** Etiqueta de flecha; la primera línea puede empezar con su número, en acento. */
function label(x, y, lines, { n, anchor = 'start' } = {}) {
  return lines
    .map((line, i) => {
      const num = n && i === 0 ? `<tspan fill="${C.accent}">${n}. </tspan>` : '';
      return `<text class="l" x="${x}" y="${y + i * 19}" text-anchor="${anchor}">${num}${esc(line)}</text>`;
    })
    .join('');
}

const svg = (w, h, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<title>${esc(title)}</title>
<style>${FONTS}
text{font-family:Schib,sans-serif;fill:${C.ink}}
.t{font-family:News,serif;font-size:19px;text-anchor:middle}
.s{font-size:15px;fill:${C.soft};text-anchor:middle}
.g{font-size:15px;fill:${C.soft};text-anchor:end}
.l{font-size:15px}
</style>
<defs><marker id="h" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.soft}"/></marker></defs>
<rect width="${w}" height="${h}" fill="${C.paper}"/>
${body.join('\n')}
</svg>
`;

const TEXT = {
  en: {
    title: 'payments-service architecture',
    merchant: 'Merchant backend',
    keycloak: ['Keycloak', 'issues the tokens'],
    provider: ['Provider', 'simulated'],
    api: ['API', 'payments-service'],
    relay: ['outbox-relay', 'same code, relay profile'],
    group: 'payments-service',
    db: ['PostgreSQL', 'payments, ledger, outbox'],
    mq: ['RabbitMQ', 'exchange and queue'],
    dlq: ['DLQ', 'dead-letter queue'],
    notif: ['notifications-service', 'idempotent consumer'],
    ndb: ['PostgreSQL', 'notifications'],
    cc: ['client credentials'],
    jwt: ['JWT'],
    post: ['POST /payments', 'JWT + Idempotency-Key'],
    tx: ['one transaction:', 'payment, ledger, event'],
    pending: ['reads pending events', 'FOR UPDATE SKIP LOCKED'],
    publish: ['publishes,', 'with confirm'],
    publishWide: ['publishes with', 'publisher confirms'],
    consume: ['consumes'],
    save: ['saves'],
    webhook: ['webhook', 'HMAC-SHA256'],
    retries: ['retries exhausted'],
    obs: 'Observability',
    traces: ['traces from API,', 'relay, notifications'],
    metrics: ['reads API,', 'notifications, RabbitMQ'],
    tempo: ['Tempo', 'traces'],
    prom: ['Prometheus', 'metrics'],
    grafana: ['Grafana', 'shows both'],
  },
  es: {
    title: 'Arquitectura de payments-service',
    merchant: 'Backend del comercio',
    keycloak: ['Keycloak', 'emite los tokens'],
    provider: ['Proveedor', 'simulado'],
    api: ['API', 'payments-service'],
    relay: ['outbox-relay', 'mismo código, perfil relay'],
    group: 'payments-service',
    db: ['PostgreSQL', 'pagos, libro mayor, outbox'],
    mq: ['RabbitMQ', 'exchange y cola'],
    dlq: ['DLQ', 'mensajes muertos'],
    notif: ['notifications-service', 'consumidor idempotente'],
    ndb: ['PostgreSQL', 'notifications'],
    cc: ['client credentials'],
    jwt: ['JWT'],
    post: ['POST /payments', 'JWT + Idempotency-Key'],
    tx: ['una transacción:', 'pago, asientos, evento'],
    pending: ['lee los pendientes', 'FOR UPDATE SKIP LOCKED'],
    publish: ['publica con', 'confirmación'],
    publishWide: ['publica con', 'confirmación'],
    consume: ['consume'],
    save: ['guarda'],
    webhook: ['webhook', 'HMAC-SHA256'],
    retries: ['reintentos agotados'],
    obs: 'Observabilidad',
    traces: ['trazas de API,', 'relay, notificaciones'],
    metrics: ['lee API,', 'notificaciones, RabbitMQ'],
    tempo: ['Tempo', 'trazas'],
    prom: ['Prometheus', 'métricas'],
    grafana: ['Grafana', 'muestra ambas'],
  },
};

/** 720 × 1024: se ve entero en la columna de lectura. */
const wide = (t) =>
  svg(720, 1024, t.title, [
    group(8, 212, 704, 296, t.group),
    box(24, 16, 232, 68, t.merchant),
    box(464, 16, 232, 68, ...t.keycloak),
    box(464, 120, 232, 62, ...t.provider),
    box(32, 246, 240, 68, ...t.api),
    box(448, 246, 240, 68, ...t.relay),
    box(206, 408, 308, 76, ...t.db),
    box(424, 576, 272, 72, ...t.mq),
    box(424, 718, 272, 56, ...t.dlq),
    box(32, 576, 272, 72, ...t.notif),
    box(32, 718, 272, 56, ...t.ndb),
    arrow('M256 36 H456'),
    label(360, 28, t.cc, { n: 1, anchor: 'middle' }),
    arrow('M464 66 H264'),
    label(360, 58, t.jwt, { n: 2, anchor: 'middle' }),
    arrow('M96 84 V238'),
    label(108, 126, t.post, { n: 3 }),
    arrow('M464 151 H228 V238'),
    label(444, 173, t.webhook, { n: 9, anchor: 'end' }),
    arrow('M96 314 V446 H198'),
    label(108, 356, t.tx, { n: 4 }),
    arrow('M624 314 V446 H522'),
    label(612, 356, t.pending, { n: 5, anchor: 'end' }),
    arrow('M688 280 H704 V542 H640 V568'),
    label(626, 532, t.publishWide, { n: 6, anchor: 'end' }),
    arrow('M424 612 H312'),
    label(364, 600, t.consume, { n: 7, anchor: 'middle' }),
    arrow('M168 648 V710'),
    label(180, 684, t.save, { n: 8 }),
    arrow('M560 648 V710'),
    label(572, 684, t.retries),
    group(8, 796, 704, 220, t.obs),
    box(32, 908, 208, 68, ...t.tempo),
    box(480, 908, 208, 68, ...t.prom),
    box(268, 934, 184, 68, ...t.grafana),
    label(136, 848, t.traces, { anchor: 'middle' }),
    arrow('M136 876 V900'),
    label(584, 848, t.metrics, { anchor: 'middle' }),
    arrow('M584 902 V878'),
    arrow('M268 968 H248'),
    arrow('M452 968 H472'),
  ]);

/** 360 de ancho: a 375 px el texto de 15 queda en unos 13,6 px. */
const narrow = (t) =>
  svg(360, 1320, t.title, [
    group(4, 290, 352, 372, t.group, 270),
    box(24, 8, 312, 62, ...t.keycloak),
    box(8, 150, 196, 56, t.merchant),
    box(226, 150, 126, 56, ...t.provider),
    box(20, 326, 320, 62, ...t.api),
    box(20, 468, 320, 66, ...t.db),
    box(20, 584, 320, 62, ...t.relay),
    box(20, 724, 320, 62, ...t.mq),
    box(8, 862, 200, 62, ...t.notif),
    box(212, 862, 144, 62, ...t.dlq),
    box(8, 982, 208, 62, ...t.ndb),
    arrow('M36 150 V78'),
    label(46, 98, ['client', 'credentials'], { n: 1 }),
    arrow('M176 70 V142'),
    label(186, 126, t.jwt, { n: 2 }),
    arrow('M36 206 V318'),
    label(46, 236, t.post, { n: 3 }),
    arrow('M306 206 V318'),
    label(296, 276, ['webhook, HMAC-SHA256'], { n: 9, anchor: 'end' }),
    arrow('M36 388 V460'),
    label(46, 418, t.tx, { n: 4 }),
    arrow('M36 584 V542'),
    label(46, 556, t.pending, { n: 5 }),
    arrow('M36 646 V716'),
    label(46, 688, [t.publish.join(' ')], { n: 6 }),
    arrow('M36 786 V854'),
    label(46, 826, t.consume, { n: 7 }),
    arrow('M320 786 V854'),
    label(310, 826, t.retries, { anchor: 'end' }),
    arrow('M36 924 V974'),
    label(46, 954, t.save, { n: 8 }),
    group(4, 1062, 352, 254, t.obs),
    label(
      90,
      1108,
      t.traces.map((s) => s),
      { anchor: 'middle' },
    ),
    arrow('M90 1136 V1156'),
    box(12, 1164, 156, 62, ...t.tempo),
    label(268, 1108, t.metrics, { anchor: 'middle' }),
    box(192, 1164, 156, 62, ...t.prom),
    arrow('M268 1164 V1140'),
    box(92, 1242, 176, 62, ...t.grafana),
    arrow('M92 1273 H60 V1234'),
    arrow('M268 1273 H300 V1234'),
  ]);

const out = 'public/projects/payments-service';
for (const [lang, t] of Object.entries(TEXT)) {
  for (const [name, draw] of [
    [`arquitectura-${lang}`, wide],
    [`arquitectura-vertical-${lang}`, narrow],
  ]) {
    const data = draw(t);
    fs.writeFileSync(`${out}/${name}.svg`, data);
    console.log(name, Math.round(Buffer.byteLength(data) / 1024), 'KB');
  }
}
