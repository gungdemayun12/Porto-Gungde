import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

// The SVG is also the navbar mark, keeping every size on one source of truth.
const source = await readFile(new URL('../public/favicon.svg', import.meta.url));
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map(size => sharp(source).resize(size, size).png().toBuffer()));
for (const [index, size] of sizes.entries()) {
  await writeFile(new URL(`../public/favicon-${size}.png`, import.meta.url), pngs[index]);
}
await writeFile(new URL('../public/apple-touch-icon.png', import.meta.url), await sharp(source).resize(180, 180).png().toBuffer());

// ICO supports PNG frames; include native sizes rather than scaling a single bitmap.
const header = Buffer.alloc(6 + sizes.length * 16);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((size, index) => {
  const entry = 6 + index * 16;
  header[entry] = size;
  header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(pngs[index].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += pngs[index].length;
});
await writeFile(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([header, ...pngs]));
console.log('Generated GD favicon PNGs, multi-size ICO, and Apple touch icon.');
