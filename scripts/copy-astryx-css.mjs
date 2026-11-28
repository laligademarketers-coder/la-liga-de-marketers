// Copia los estilos de Astryx a public/astryx/ para que la Radiografía los cargue con <link> fijos.
// Así no entran al CSS del resto del sitio y el HTML prerenderizado ya los trae (sin destello sin estilos).
// Corre antes de `vite` y `vite build` (predev / prebuild en package.json).
import { mkdir, copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public', 'astryx');
const files = {
  'reset.css': 'node_modules/@astryxdesign/core/src/reset.css',
  'astryx.css': 'node_modules/@astryxdesign/core/dist/astryx.css',
  'laliga.css': 'src/themes/laliga/laliga.css',
};

await mkdir(out, { recursive: true });
for (const [name, from] of Object.entries(files)) await copyFile(path.join(root, from), path.join(out, name));
console.log(`astryx: estilos copiados a public/astryx (${Object.keys(files).join(', ')})`);
