// Generate a web portrait without cropping or modifying the original photo.
// Lanczos interpolation increases resolution, not recovered facial detail.
import { writeFile, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = join(ROOT, 'src/assets/Gung Profil.jpeg');
const OUT = join(ROOT, 'src/assets/gung-profil.webp');

async function main() {
  const metadata = await sharp(SOURCE).metadata();
  const longestEdge = Math.min(2000, Math.max(metadata.width, metadata.height) * 2);
  const buffer = await sharp(SOURCE)
    .autoOrient()
    .resize({ width: longestEdge, height: longestEdge, fit: 'inside', kernel: 'lanczos3' })
    .sharpen({ sigma: 0.5, m1: 0.3, m2: 0.8 })
    .webp({ quality: 88, effort: 6 })
    .toBuffer();

  await writeFile(OUT, buffer);

  const before = (await stat(SOURCE)).size;
  const after = buffer.length;
  const result = await sharp(buffer).metadata();
  console.log(`Source: ${metadata.width}x${metadata.height}, ${before} bytes`);
  console.log(`WebP: ${result.width}x${result.height}, ${after} bytes`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
