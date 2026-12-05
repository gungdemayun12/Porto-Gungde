// Trim only the empty outer background; retain the entire seated portrait.
import { writeFile, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = join(ROOT, 'src/assets/Gung.png');
const OUT = join(ROOT, 'src/assets/gung.webp');
const PORTRAIT_BOUNDS = { left: 280, top: 510, width: 550, height: 900 };

async function main() {
  const metadata = await sharp(SOURCE).metadata();
  const buffer = await sharp(SOURCE)
    .autoOrient()
    .extract(PORTRAIT_BOUNDS)
    .webp({ quality: 95, effort: 6, smartSubsample: true })
    .toBuffer();

  await writeFile(OUT, buffer);

  const before = (await stat(SOURCE)).size;
  const result = await sharp(buffer).metadata();
  console.log(`Source: ${metadata.width}x${metadata.height}, ${before} bytes, alpha: ${metadata.hasAlpha}`);
  console.log(`Crop: ${JSON.stringify(PORTRAIT_BOUNDS)}`);
  console.log(`WebP: ${result.width}x${result.height}, ${buffer.length} bytes`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
