// Custom minimalist stepped tax-shield icon for nl-30-ruling (#f5f3ec ink on #1f4568 Dutch slate-navy).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.044;
  const dotR = n * 0.056;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Rising net-take-home curve with WNT cap kink vs lower baseline dashed line
      const d1 = distToSegment(u, v, n * 0.18, n * 0.74, n * 0.62, n * 0.30);
      const d2 = distToSegment(u, v, n * 0.62, n * 0.30, n * 0.82, n * 0.22);
      const dBase = distToSegment(u, v, n * 0.18, n * 0.74, n * 0.82, n * 0.44);
      const dFloor = distToSegment(u, v, n * 0.18, n * 0.80, n * 0.82, n * 0.80);
      const dot = Math.hypot(u - n * 0.62, v - n * 0.30);
      const isMain = Math.min(d1, d2) < stroke || dFloor < stroke * 0.7;
      const isBase = dBase < stroke * 0.62;
      const isDot = dot < dotR;
      const color = isDot ? 0xe08b36 : isMain ? 0xf5f3ec : isBase ? 0x9cb3c9 : 0x1f4568;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
