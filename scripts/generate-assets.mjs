import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

/* ==========================================================================
   Zero-dependency PNG + ICO generator for YK / ORBIT branded assets:
   - public/og-image.png (1200 x 630)
   - public/apple-touch-icon.png (180 x 180)
   - public/favicon.ico (32 x 32 PNG wrapped in ICO container)
   ========================================================================== */

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) {
    c = (c >>> 8) ^ crcTable[(c ^ buf[i]) & 0xff];
  }
  return (c ^ -1) >>> 0;
}

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, pixels) {
  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    raw[y * (1 + width * 4)] = 0;
    pixels.copy(raw, y * (1 + width * 4) + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function wrapIco(pngBuf, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry[0] = size;
  entry[1] = size;
  entry[2] = 0;
  entry[3] = 0;
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(pngBuf.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, pngBuf]);
}

function mix(a, b, t) {
  const k = Math.max(0, Math.min(1, t));
  return a + (b - a) * k;
}

function renderCanvas(width, height, drawPixel) {
  const buf = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b, a = 255] = drawPixel(x, y, width, height);
      const i = (y * width + x) * 4;
      buf[i] = Math.max(0, Math.min(255, Math.round(r)));
      buf[i + 1] = Math.max(0, Math.min(255, Math.round(g)));
      buf[i + 2] = Math.max(0, Math.min(255, Math.round(b)));
      buf[i + 3] = Math.max(0, Math.min(255, Math.round(a)));
    }
  }
  return buf;
}

function blend(bg, fg, alpha) {
  return [
    mix(bg[0], fg[0], alpha),
    mix(bg[1], fg[1], alpha),
    mix(bg[2], fg[2], alpha),
    255,
  ];
}

// 1) OG Image (1200 x 630) — Royal Burgundy + Antique Gold Orbital Geometry
function drawOg(x, y, w, h) {
  const cx = 190;
  const cy = h / 2;
  const dx = x - cx;
  const dy = y - cy;
  const dist = Math.hypot(dx, dy);

  // Smooth radial burgundy gradient
  const t = Math.min(1, Math.hypot((x - w * 0.25) / (w * 0.9), (y - h * 0.5) / (h * 0.95)));
  let col = [mix(146, 67, t), mix(16, 5, t), mix(25, 10, t), 255];

  const gold = [197, 160, 89];
  const goldBright = [223, 193, 130];
  const cream = [255, 240, 220];

  // Outer editorial border
  const pad = 28;
  const onBorder =
    ((x === pad || x === w - pad - 1) && y >= pad && y < h - pad) ||
    ((y === pad || y === h - pad - 1) && x >= pad && x < w - pad);
  if (onBorder) col = blend(col, gold, 0.42);

  // Main orbital ring
  const ringR = 230;
  const ringDist = Math.abs(dist - ringR);
  if (ringDist < 5.5) {
    col = blend(col, cream, 0.32 * (1 - ringDist / 5.5));
  }
  const innerR = 152;
  if (Math.abs(dist - innerR) < 1.2) col = blend(col, gold, 0.38);
  const outerR = 290;
  if (Math.abs(dist - outerR) < 1.0) col = blend(col, gold, 0.18);

  // 10 decagonal orbital nodes
  for (let i = 0; i < 10; i++) {
    const a = (i * 36 * Math.PI) / 180;
    const nx = cx + ringR * Math.cos(a);
    const ny = cy + ringR * Math.sin(a);
    const nd = Math.hypot(x - nx, y - ny);
    const nr = i === 0 ? 15 : i === 1 || i === 9 ? 11 : 8;
    if (nd < nr && nd > nr - 4.5) {
      col = blend(col, i === 0 ? goldBright : cream, i === 0 ? 0.95 : 0.6);
    } else if (nd <= nr - 4.5) {
      col = blend(col, [67, 5, 10], 0.95);
    }
    if (i === 0 && nd < 42) {
      col = blend(col, goldBright, 0.18 * (1 - nd / 42));
    }
  }

  // Editorial gold horizontal rule on right side
  if (x >= 520 && x <= 1040 && Math.abs(y - 356) < 1.2) {
    col = blend(col, gold, 0.65);
  }
  // Minimal cream/gold identity accent bars symbolizing display typography blocks
  if (x >= 520 && x <= 980 && y >= 220 && y <= 232) {
    col = blend(col, cream, 0.92);
  }
  if (x >= 520 && x <= 840 && y >= 262 && y <= 274) {
    col = blend(col, cream, 0.85);
  }
  if (x >= 520 && x <= 740 && y >= 390 && y <= 398) {
    col = blend(col, goldBright, 0.82);
  }
  if (x >= 520 && x <= 680 && y >= 170 && y <= 176) {
    col = blend(col, gold, 0.72);
  }

  return col;
}

// 2) Icon (square 180x180 & 32x32)
function drawIcon(x, y, w, h) {
  const cx = w / 2;
  const cy = h / 2;
  const dist = Math.hypot(x - cx, y - cy);
  const t = Math.min(1, dist / (w * 0.75));
  let col = [mix(121, 67, t), mix(11, 5, t), mix(19, 10, t), 255];
  const gold = [197, 160, 89];
  const goldBright = [223, 193, 130];
  const cream = [255, 240, 220];

  const ringR = w * 0.36;
  const stroke = Math.max(1.6, w * 0.025);
  if (Math.abs(dist - ringR) < stroke) {
    col = blend(col, gold, 0.9);
  }
  const nd = Math.hypot(x - (cx + ringR), y - cy);
  if (nd < w * 0.065) {
    col = blend(col, goldBright, 1);
  }
  const cd = Math.hypot(x - cx, y - cy);
  if (cd < w * 0.09) {
    col = blend(col, cream, 0.92);
  }
  return col;
}

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

const ogPng = encodePNG(1200, 630, renderCanvas(1200, 630, drawOg));
fs.writeFileSync(path.join(publicDir, 'og-image.png'), ogPng);

const touchPng = encodePNG(180, 180, renderCanvas(180, 180, drawIcon));
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), touchPng);

const icoPng = encodePNG(32, 32, renderCanvas(32, 32, drawIcon));
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), wrapIco(icoPng, 32));

console.log('Generated og-image.png (1200x630), apple-touch-icon.png (180x180), and favicon.ico (32x32).');
