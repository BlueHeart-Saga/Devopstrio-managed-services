// Regenerates the favicon / app-icon set from public/logo/logo.webp.
// Run: node scripts/generate-favicons.mjs
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const SRC = "public/logo/logo.webp";
const BLACK = { r: 0, g: 0, b: 0, alpha: 1 };
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

/** Logo centred on a square canvas, scaled to `fill` of the canvas height. */
async function icon(size, { bg = CLEAR, fill = 0.9, radius = 0 } = {}) {
  const inner = Math.round(size * fill);
  const logo = await sharp(SRC).resize({ height: inner, width: inner, fit: "inside" }).toBuffer();
  let img = sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: logo, gravity: "center" }]);
  if (radius) {
    const mask = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" ry="${radius}"/></svg>`);
    img = sharp(await img.png().toBuffer()).composite([{ input: mask, blend: "dest-in" }]);
  }
  return img.png({ compressionLevel: 9 }).toBuffer();
}

/** Minimal ICO writer: embeds PNG images (supported by all modern browsers). */
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  const dir = Buffer.alloc(16 * pngs.length);
  let offset = 6 + dir.length;
  pngs.forEach(({ size, buf }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o); dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8); dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...pngs.map((p) => p.buf)]);
}

const out = {
  "public/favicon-16x16.png": await icon(16, { fill: 1 }),
  "public/favicon-32x32.png": await icon(32, { fill: 1 }),
  "public/favicon-48x48.png": await icon(48, { fill: 0.96 }),
  "public/icon-192.png": await icon(192, { fill: 0.86 }),
  "public/icon-512.png": await icon(512, { fill: 0.86 }),
  // Maskable: solid background, logo inside the 80% safe zone
  "public/icon-maskable-512.png": await icon(512, { bg: BLACK, fill: 0.6 }),
  // iOS ignores transparency; give it a black rounded tile
  "public/apple-touch-icon.png": await icon(180, { bg: BLACK, fill: 0.72 }),
};
for (const [file, buf] of Object.entries(out)) await writeFile(file, buf);
await writeFile(
  "public/favicon.ico",
  ico([16, 32, 48].map((s) => ({ size: s, buf: out[`public/favicon-${s}x${s}.png`] })))
);
console.log("Wrote", Object.keys(out).length + 1, "icon files");
