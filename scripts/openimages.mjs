// Open Images helper for the asset pipeline. Open Images is a public dataset of
// Flickr photographs under CC BY 2.0, with titles, authors and source pages.
// It needs the image index CSVs (about 700 MB, not kept in the repository):
//   https://storage.googleapis.com/openimages/2018_04/train/train-images-boxable-with-rotation.csv
//   https://storage.googleapis.com/openimages/2018_04/validation/validation-images-with-rotation.csv
//   https://storage.googleapis.com/openimages/2018_04/test/test-images-with-rotation.csv
// concatenated into one file whose path is given in OI_INDEX.
//
//   node scripts/openimages.mjs search "fushimi inari|inari shrine" [limit]   list matches (regex on title, case-insensitive)
//   node scripts/openimages.mjs sheet "arashiyama|bamboo" out.jpg [limit] [offset]   contact sheet of matches to look at
//   node scripts/openimages.mjs view train/2ecac85f7dca3ed6 out.jpg           save one image full size
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

export const INDEX = process.env.OI_INDEX ?? '/tmp/claude-0/s/764777360488/scratchpad/oi/all.csv';
const S3 = 'https://open-images-dataset.s3.amazonaws.com';

function parseLine(line) {
  // CSV with optional quoted fields
  const out = []; let cur = ''; let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) { if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true; else if (c === ',') { out.push(cur); cur = ''; } else cur += c;
  }
  out.push(cur);
  const [id, subset, , landing, license, , author, title, size, , , rotation] = out;
  return { id, subset, ref: `${subset}/${id}`, landing, license, author, title, bytes: Number(size) || 0, rotation: Number(rotation) || 0 };
}

export function grep(pattern, extra = []) {
  let txt = '';
  try { txt = execFileSync('grep', ['-i', '-E', ...extra, pattern, INDEX], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }); } catch { return []; }
  return txt.split('\n').filter(Boolean).map(parseLine).filter((r) => r.id && r.subset);
}

export function lookup(ref) {
  const id = ref.split('/')[1];
  return grep(`^${id},`)[0] ?? null;
}

export async function fetchImage(rec) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(`${S3}/${rec.ref}.jpg`).catch(() => null);
    if (res?.ok) {
      let img = sharp(Buffer.from(await res.arrayBuffer()));
      if (rec.rotation) img = img.rotate(rec.rotation); // the index stores the correction as a clockwise turn
      return img;
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
  throw new Error(`could not download ${rec.ref}`);
}

function matches(pattern) {
  const re = new RegExp(pattern, 'i');
  // match on the title only (not author or URL), bigger originals first: they were shot with better cameras
  return grep(pattern).filter((r) => re.test(r.title) && /creativecommons\.org\/licenses\/by\/2\.0/.test(r.license)).sort((a, b) => b.bytes - a.bytes);
}

const [cmd, a, b, c, d] = process.argv.slice(2);
if (cmd === 'search') {
  const rows = matches(a);
  console.log(`${rows.length} matches`);
  for (const r of rows.slice(0, Number(b ?? 40))) console.log(`${r.ref}  ${(r.bytes / 1e6).toFixed(1)}MB  ${r.title.slice(0, 90)}  — ${r.author.slice(0, 30)}`);
} else if (cmd === 'sheet') {
  const limit = Number(c ?? 24), offset = Number(d ?? 0);
  const all = matches(a);
  const rows = all.slice(offset, offset + limit);
  const W = 400, H = 300, cols = 4;
  const tiles = [];
  await Promise.all(rows.map(async (r, i) => {
    try {
      const img = await fetchImage(r);
      const meta = await img.metadata();
      const portrait = (meta.height ?? 0) > (meta.width ?? 0);
      const buf = await img.resize(W, H - 34, { fit: 'contain', background: '#222' }).jpeg({ quality: 78 }).toBuffer();
      const label = Buffer.from(`<svg width="${W}" height="34"><rect width="100%" height="100%" fill="#111"/><text x="6" y="15" font-family="monospace" font-size="13" fill="${portrait ? '#f88' : '#fff'}">${r.ref}${portrait ? ' PORTRAIT' : ''}</text><text x="6" y="29" font-family="sans-serif" font-size="11" fill="#aaa">${r.title.replace(/[<>&]/g, ' ').slice(0, 58)}</text></svg>`);
      tiles[i] = [{ input: buf, left: (i % cols) * W, top: Math.floor(i / cols) * H }, { input: label, left: (i % cols) * W, top: Math.floor(i / cols) * H + H - 34 }];
    } catch { /* skip */ }
  }));
  const rowsN = Math.max(1, Math.ceil(rows.length / cols));
  await sharp({ create: { width: cols * W, height: rowsN * H, channels: 3, background: '#000' } }).composite(tiles.flat().filter(Boolean)).jpeg({ quality: 80 }).toFile(b);
  console.log(`${all.length} matches; sheet shows ${offset + 1}–${offset + rows.length} → ${b}`);
} else if (cmd === 'view') {
  const rec = lookup(a);
  if (!rec) { console.error('not in index'); process.exit(1); }
  const img = await fetchImage(rec);
  const meta = await img.metadata();
  writeFileSync(b, await img.jpeg({ quality: 88 }).toBuffer());
  console.log(`${meta.width}×${meta.height} · ${rec.title} · ${rec.author} → ${b}`);
}
