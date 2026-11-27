// Share images (Open Graph / Twitter), 1200x630 JPEG, one per page family,
// cut from the photos already in assets/source.
//   node scripts/og-images.mjs
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// [source in assets/source, output in assets/img, sharp "position" for the cover crop]
const jobs = [
  // Group page: the painting of Rua Avanhandava with the houses' facades.
  ['hero-postal@2x.jpg', 'og-rua-avanhandava.jpg', 'centre'],
  // Pizzaria: its salão (photo from the official site).
  ['pizzaria-salao@2x.jpg', 'og-pizzaria.jpg', 'centre'],
  // Il Ristorante: its entrance (photo from the official site).
  ['ristorante-fachada@2x.jpg', 'og-il-ristorante.jpg', 'centre'],
  // The Trattoria keeps og-fachada-noite.jpg (its facade at night).
];

for (const [src, out, position] of jobs) {
  const info = await sharp(join(root, 'assets/source', src))
    .rotate()
    .resize(1200, 630, { fit: 'cover', position, kernel: 'lanczos3' })
    .jpeg({ quality: 84, mozjpeg: true, progressive: true })
    .toFile(join(root, 'assets/img', out));
  console.log(out, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)} KB`);
}
