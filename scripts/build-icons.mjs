// Package one existing brand SVG consistently for browsers, Search and install icons.
// No downloaded artwork or platform-specific logo variants.
import fs from "node:fs/promises";
import sharp from "sharp";

const source = await fs.readFile("public/favicon.svg");
const sizes = [16, 32, 48, 96, 180, 192, 512];
const images = new Map();
for (const size of sizes) {
  const png = await sharp(source, { density: 768 }).resize(size, size).png().toBuffer();
  images.set(size, png);
  const name = size === 180 ? "apple-touch-icon" : size >= 192 ? `icon-${size}` : `favicon-${size}`;
  await fs.writeFile(`public/${name}.png`, png);
}
const icoSizes = [16, 32, 48, 96];
const header = Buffer.alloc(6 + 16 * icoSizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = header.length;
for (const [i, size] of icoSizes.entries()) {
  const entry = 6 + i * 16;
  header[entry] = header[entry + 1] = size;
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(images.get(size).length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += images.get(size).length;
}
await fs.writeFile("public/favicon.ico", Buffer.concat([header, ...icoSizes.map(size => images.get(size))]));
console.log("Brand icons generated from public/favicon.svg (including Search PNG96 and ICO16–96).");
