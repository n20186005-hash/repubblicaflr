// Genera le icone PNG PWA (192, 512, maskable 512) senza dipendenze esterne.
// Disegno minimale coerente con logo.svg: quadrato arrotondato bordeaux,
// colonna avorio e cerchio oro. Uso: node scripts/generate-icons.mjs
import { deflateSync, crc32 } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'icons');
mkdirSync(outDir, { recursive: true });

const WINE = [109, 29, 45]; // #6d1d2d
const PAPER = [243, 231, 211]; // #f3e7d3
const GOLD = [198, 154, 82]; // #c69a52

function blend(dst, src) {
  const a = src[3] / 255;
  dst[0] = Math.round(dst[0] * (1 - a) + src[0] * a);
  dst[1] = Math.round(dst[1] * (1 - a) + src[1] * a);
  dst[2] = Math.round(dst[2] * (1 - a) + src[2] * a);
  dst[3] = Math.max(dst[3], src[3]);
}

function inRoundedRect(x, y, rx, ry, rw, rh, r) {
  if (x < rx || x > rx + rw || y < ry || y > ry + rh) return false;
  const cx = Math.max(rx + r, Math.min(x, rx + rw - r));
  const cy = Math.max(ry + r, Math.min(y, ry + rh - r));
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

function inCircle(x, y, cx, cy, r) {
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

function inCapsule(x, y, ax, ay, bx, by, r) {
  const pdx = x - ax;
  const pdy = y - ay;
  const bdx = bx - ax;
  const bdy = by - ay;
  const len2 = bdx * bdx + bdy * bdy;
  let t = len2 ? (pdx * bdx + pdy * bdy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  const dx = x - (ax + t * bdx);
  const dy = y - (ay + t * bdy);
  return dx * dx + dy * dy <= r * r;
}

function shapeColor(x, y, s) {
  // Sfondo: quadrato arrotondato bordeaux
  if (!inRoundedRect(x, y, 0, 0, s, s, s * 0.105)) return null;
  const px = x / s; // 0..1
  const py = y / s;

  // Base oro (in basso)
  if (inCapsule(x, y, s * 0.3, s * 0.84, s * 0.7, s * 0.84, s * 0.05)) return GOLD;

  // Colonna avorio (capsula verticale)
  if (inCapsule(x, y, s * 0.5, s * 0.36, s * 0.5, s * 0.62, s * 0.13)) return PAPER;

  // Cerchio oro sulla colonna
  if (inCircle(x, y, s * 0.5, s * 0.6, s * 0.145)) return GOLD;

  return WINE;
}

function render(size) {
  const SS = 4; // supersampling lineare
  const buf = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const acc = [0, 0, 0, 0];
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const px = x + (sx + 0.5) / SS;
          const py = y + (sy + 0.5) / SS;
          const c = shapeColor(px, py, size);
          if (c) blend(acc, [...c, 255]);
        }
      }
      const i = (y * size + x) * 4;
      buf[i] = acc[0];
      buf[i + 1] = acc[1];
      buf[i + 2] = acc[2];
      buf[i + 3] = acc[3];
    }
  }
  return buf;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])) >>> 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(rgba, size) {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  // Scanline con filtro 0
  const stride = size * 4;
  const raw = Buffer.alloc((stride + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0))
  ]);
}

const targets = [
  { size: 192, name: 'icon-192.png' },
  { size: 512, name: 'icon-512.png' },
  { size: 512, name: 'icon-maskable-512.png' }
];

for (const t of targets) {
  const rgba = render(t.size);
  const png = encodePng(rgba, t.size);
  writeFileSync(join(outDir, t.name), png);
  console.log(`scritto ${t.name} (${t.size}x${t.size}, ${png.length} byte)`);
}
