// Portada del caso payments-service: recortes de la captura real del dashboard de Grafana
// (docs/img/p6-dashboard-carga.png del repo payments-service, ya copiada como dashboard-carga.webp).
// No se redibuja ni se edita ningún dato: solo se recorta y se acomoda.
// Uso: node design/diagramas/portada-pagos.mjs
import sharp from 'sharp';

const dir = 'public/projects/payments-service';
const source = `${dir}/dashboard-carga.webp`;
const background = '#111217'; // fondo de Grafana

const crop = (left, top, width, height) =>
  sharp(source).extract({ left, top, width, height }).png().toBuffer();

async function compose(file, width, height, pieces) {
  await sharp({ create: { width, height, channels: 3, background } })
    .composite(pieces)
    .webp({ quality: 86 })
    .toFile(`${dir}/${file}`);
}

// Horizontal 16:10: las tres primeras filas, sin la fila de saturación cortada a la mitad.
await compose('portada-v5.webp', 1440, 900, [
  { input: await crop(0, 0, 1440, 828), left: 0, top: 36 },
]);

// Vertical (celular): los paneles que se leen en angosto, uno debajo del otro.
const scaled = async (box, width) => {
  const input = await sharp(await crop(...box))
    .resize({ width })
    .png()
    .toBuffer();
  const { height } = await sharp(input).metadata();
  return { input, height };
};

const margin = 16;
const inner = 700;
const rows = [
  // p95 y mensajes en la DLQ, lado a lado.
  [await scaled([311, 64, 287, 144], 344), await scaled([901, 64, 287, 144], 344)],
  [await scaled([16, 216, 700, 296], inner)],
  [await scaled([724, 216, 700, 296], inner)],
  [await scaled([488, 520, 464, 296], inner)],
  // Pagos por segundo y pendientes en el outbox.
  [await scaled([16, 64, 287, 144], 344), await scaled([606, 64, 287, 144], 344)],
];

// La tarjeta del sitio en celular es 981:2076: se reparte el aire para llenar esa proporción.
const width = inner + margin * 2;
const total = Math.round((width * 2076) / 981);
const content = rows.reduce((sum, row) => sum + row[0].height, 0);
const gap = Math.floor((total - margin * 2 - content) / (rows.length - 1));

let top = margin;
const pieces = [];
for (const row of rows) {
  row.forEach(({ input }, i) => pieces.push({ input, left: margin + i * 356, top }));
  top += row[0].height + gap;
}
await compose('portada-vertical-v5.webp', width, total, pieces);
console.log(`vertical: ${width}x${total}, aire ${gap}`);
