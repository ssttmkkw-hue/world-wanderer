// Contact sheet of a group's converted photographs, labelled by key: node scripts/review-sheet.mjs kyoto out.jpg
import { readdirSync } from 'node:fs';
import sharp from 'sharp';
const [g, out] = process.argv.slice(2);
const dir = `public/assets/photos/${g}`;
const files = readdirSync(dir).filter((f) => f.endsWith('-s.webp')).sort();
const W = 320, H = 230, cols = 6;
const parts = [];
for (const [i, f] of files.entries()) {
  const x = (i % cols) * W, y = Math.floor(i / cols) * H;
  parts.push({ input: await sharp(`${dir}/${f}`).resize(W, H - 22, { fit: 'cover' }).jpeg({ quality: 76 }).toBuffer(), left: x, top: y });
  parts.push({ input: Buffer.from(`<svg width="${W}" height="22"><rect width="100%" height="100%" fill="#111"/><text x="5" y="15" font-family="monospace" font-size="13" fill="#fff">${f.replace('-s.webp', '')}</text></svg>`), left: x, top: y + H - 22 });
}
await sharp({ create: { width: cols * W, height: Math.ceil(files.length / cols) * H, channels: 3, background: '#000' } }).composite(parts).jpeg({ quality: 80 }).toFile(out);
console.log(`${files.length} photos → ${out}`);
