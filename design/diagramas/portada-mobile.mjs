// Portadas de purareserva-mobile con tres capturas reales de la app (repo
// Frandercc1234/purareserva-mobile, design/capturas/app/), sin recortarlas.
// Uso: node design/diagramas/portada-mobile.mjs <carpeta design/capturas/app del repo de la app>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src = process.argv[2];
if (!src) throw new Error('Falta la carpeta de capturas de la app');
const out = path.resolve('public/projects/purareserva-mobile');
fs.mkdirSync(out, { recursive: true });

const SHOTS = ['01-explorar.png', '03-tour.png', 'operador/03-agenda.png'];
const FONDO = '#121214';

/** Una captura como pantalla de teléfono: esquinas redondeadas y un filete. */
async function pantalla(file, width, height) {
  const radius = Math.round(width * 0.08);
  const marco = (attrs) =>
    Buffer.from(
      `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">` +
        `<rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="${radius}" ${attrs}/></svg>`,
    );
  return sharp(path.join(src, file))
    .resize(width, height, { fit: 'fill' })
    .composite([
      { input: marco('fill="#fff"'), blend: 'dest-in' },
      { input: marco('fill="none" stroke="#4a4850" stroke-width="2"') },
    ])
    .png()
    .toBuffer();
}

async function portada(name, width, height, shot, places) {
  const layers = await Promise.all(
    SHOTS.map(async (file, i) => ({
      input: await pantalla(file, shot.width, shot.height),
      left: places[i][0],
      top: places[i][1],
    })),
  );
  const file = path.join(out, name);
  await sharp({ create: { width, height, channels: 3, background: FONDO } })
    .composite(layers)
    .webp({ quality: 86 })
    .toFile(file);
  console.log(name, `${width}x${height}`, `${Math.round(fs.statSync(file).size / 1024)} KB`);
}

// Las capturas miden 750x1624: cada pantalla conserva esa proporción.
// 16:10: las tres en fila, con un 7 % de margen arriba y abajo.
await portada('portada-v1.webp', 1440, 900, { width: 358, height: 774 }, [
  [135, 63],
  [541, 63],
  [947, 63],
]);
// Vertical: Explorar y el tour arriba, la agenda abajo.
await portada('portada-vertical-v1.webp', 732, 1549, { width: 340, height: 736 }, [
  [17, 26],
  [375, 26],
  [196, 787],
]);
