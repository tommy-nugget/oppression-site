// One-off: resize + compress the provisional Douceur Noire poster into public/images/posters.
import sharp from 'sharp';
import { rename } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'C:/Users/Utilisateur/Downloads/Douceur Noire affiche temporaire.jpg';
const OUT = path.resolve('public/images/posters/douceur-noire-2027-02.jpg');
const TMP = OUT + '.tmp';

await sharp(SRC).rotate()
  .resize({ width: 2048, height: 2048, fit: 'inside', withoutEnlargement: true })
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile(TMP);
await rename(TMP, OUT);
const m = await sharp(OUT).metadata();
console.log('Output:', m.width, 'x', m.height);
