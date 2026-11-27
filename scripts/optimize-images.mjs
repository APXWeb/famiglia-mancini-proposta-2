// Generates the responsive WebP set in assets/img from the originals in
// assets/source (the photos and artwork supplied with the first proposal).
import { mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = (f) => join(root, 'assets/source', f);
const out = (f) => join(root, 'assets/img', f);

// [source file, output basename, widths, quality, crop?]
// A crop is a region of the source in pixels, cut before resizing.
const jobs = [
  // The Trattoria facade and salão: enlarged 2x with Real-ESRGAN (x4plus, then
  // reduced to 2x), since they fill the screen and open zoomed in.
  ['hero-facade@2x.jpg', 'fachada', [720, 1200, 1800, 2600, 3600], 84],
  // The Trattoria at night (official photo, 907 px square): the group page's entrance.
  ['fachada-noite.jpg', 'fachada-noite', [640, 907], 82],
  ['ambiente-salao@2x.jpg', 'salao', [720, 1200, 1600, 2400, 3200], 84],
  ['ambiente-antepastos.jpg', 'antepastos', [640, 1200], 76],
  ['penne-frutos-do-mar.jpg', 'penne-frutos-do-mar', [560, 960], 76],
  ['canelone-fiorentina.jpg', 'canelone-fiorentina', [560, 960], 76],
  ['fetuccini-polpetone.jpg', 'fetuccini-polpetone', [560, 960], 76],
  ['hero-postal.jpg', 'rua-avanhandava', [1000, 1600], 78],
  // The painting's "Pizza · Pasta · Musica" facade, used on the pizzaria pages.
  ['hero-postal.jpg', 'pintura-pizza', [420], 82, { left: 385, top: 0, width: 420, height: 900 }],
  ['cheesecake.jpg', 'cheesecake', [640], 80],
  // Photos from the official site (famigliamancini.com.br), for the Il Ristorante and Pizzaria pages.
  ['ristorante-fachada.jpg', 'ristorante-fachada', [720, 1200], 78],
  ['pizzaria-salao.jpg', 'pizzaria-salao', [720, 1200], 78],
  ['mascote.png', 'mascote', [260, 520], 86],
  ['logo-medalhao.png', 'medalhao', [160, 320, 500], 88],
];

// Photos taken from the houses' own menu PDFs (Il Ristorante, Pizzaria). The
// PDFs only hold ~400 px originals (assets/source/cardapios); the files in
// assets/source/cardapios-up are those photos enlarged 2x with an AI upscaler.
const menuPhotos = (await readdir(src('cardapios-up'))).filter((f) => f.endsWith('.jpg'));
for (const file of menuPhotos) jobs.push([`cardapios-up/${file}`, `cardapios/${file.replace(/\.jpg$/, '')}`, [960], 80]);

await mkdir(out('cardapios'), { recursive: true });

// `npm run images -- pintura-pizza` regenerates only the named outputs
// (`-- cardapios` regenerates the menu photos).
const only = process.argv.slice(2);

for (const [file, name, widths, quality, crop] of jobs) {
  if (only.length && !only.includes(name) && !only.some((o) => name.startsWith(`${o}/`))) continue;
  for (const width of widths) {
    const target = out(`${name}-${width}.webp`);
    const image = sharp(src(file));
    if (crop) image.extract(crop);
    const info = await image
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6, smartSubsample: true })
      .toFile(target);
    console.log(`img  ${name}-${width}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
}
