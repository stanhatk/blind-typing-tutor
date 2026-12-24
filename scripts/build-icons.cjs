/**
 * Builds every logo and icon file in public/ from the drawings below.
 * The mark is a key with its eyes closed; the raised bump of the F and J keys
 * is its mouth. Keep src/components/layout/Logo.tsx in step with KEY and FACE.
 *
 * Usage: node scripts/build-icons.cjs
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const OUT = path.join(__dirname, "..", "public");
const KEY_TOP = "#6366f1";
const KEY_SIDE = "#3730a3";
const BUMP = "#fcd34d";

const svg = (size, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${body}</svg>\n`;

const KEY = `<rect x="2" y="2" width="60" height="60" rx="15" fill="${KEY_SIDE}"/><rect x="2" y="2" width="60" height="53" rx="15" fill="${KEY_TOP}"/>`;
const FACE = `<path d="M13 22a7 7 0 0 0 14 0M37 22a7 7 0 0 0 14 0" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/><rect x="24" y="38" width="16" height="6" rx="3" fill="${BUMP}"/>`;

const logo = svg(64, KEY + FACE);

// Drawn on whole pixels: the 64-unit drawing blurs at this size
const tiny = svg(
  16,
  `<rect width="16" height="16" rx="4" fill="${KEY_SIDE}"/><rect width="16" height="14" rx="4" fill="${KEY_TOP}"/>` +
    `<path d="M2 4h1v1h1v1h-1v-1h-1zM3 5h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM10 5h3v1h-3zM13 4h1v1h-1z" fill="#fff"/>` +
    `<rect x="6" y="9" width="4" height="2" fill="${BUMP}"/>`,
);

// Edge to edge, for systems that cut their own icon shape
const fullBleed = svg(
  64,
  `<rect width="64" height="64" fill="${KEY_SIDE}"/><path d="M0 0h64v44q0 14-14 14h-36q-14 0-14-14z" fill="${KEY_TOP}"/>` +
    `<g transform="translate(5.8 5.8) scale(.82)">${FACE}</g>`,
);

const png = (source, viewBox, size) =>
  sharp(Buffer.from(source), { density: (72 * size) / viewBox })
    .resize(size, size)
    .png()
    .toBuffer();

/** An .ico file is a small directory followed by PNG images */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(data.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

async function main() {
  const write = (name, data) => fs.writeFileSync(path.join(OUT, name), data);
  const p16 = await png(tiny, 16, 16);
  const p32 = await png(logo, 64, 32);
  const p48 = await png(logo, 64, 48);

  write("logo.svg", logo);
  write("favicon.svg", logo);
  write("logo.png", await png(logo, 64, 512));
  write("favicon-16x16.png", p16);
  write("favicon-32x32.png", p32);
  write(
    "favicon.ico",
    ico([
      { size: 16, data: p16 },
      { size: 32, data: p32 },
      { size: 48, data: p48 },
    ]),
  );
  write("android-chrome-192x192.png", await png(logo, 64, 192));
  write("android-chrome-512x512.png", await png(logo, 64, 512));
  write("maskable-icon-512x512.png", await png(fullBleed, 64, 512));
  write("apple-touch-icon.png", await png(fullBleed, 64, 180));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
