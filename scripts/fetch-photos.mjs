// Downloads the photographs chosen in assets-src/picks/<group>.json, converts
// them to WebP in two sizes, and writes the attribution manifest.
//   node scripts/fetch-photos.mjs kyoto        fetch one group (a city id, or "world")
//   node scripts/fetch-photos.mjs --merge      rebuild src/content/photos.json from all groups
//
// A picks file maps photo keys to Commons files:
//   { "gion": { "file": "File:Hanamikoji.jpg", "pos": "50% 60%" } }
// or to Open Images photographs:
//   { "gion": { "oi": "train/2ecac85f7dca3ed6" } }
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
import { download, info } from './commons.mjs';
import { fetchImage, lookup } from './openimages.mjs';

const arg = process.argv[2];
const MAN = 'assets-src/manifest';

function merge() {
  const all = {};
  for (const f of readdirSync(MAN).filter((x) => x.endsWith('.json')).sort()) Object.assign(all, JSON.parse(readFileSync(`${MAN}/${f}`, 'utf8')));
  writeFileSync('src/content/photos.json', JSON.stringify(all, null, 1) + '\n');
  console.log(`photos.json: ${Object.keys(all).length} photographs`);
}

if (arg === '--merge') { merge(); process.exit(0); }
if (!arg) { console.error('usage: fetch-photos.mjs <group>|--merge'); process.exit(1); }

const picks = JSON.parse(readFileSync(`assets-src/picks/${arg}.json`, 'utf8'));
const manPath = `${MAN}/${arg}.json`;
const man = existsSync(manPath) ? JSON.parse(readFileSync(manPath, 'utf8')) : {};
const dir = `public/assets/photos/${arg}`;
mkdirSync(dir, { recursive: true });

const todo = Object.entries(picks).filter(([key, pick]) => {
  const full = `${arg}/${key}`;
  if (man[full]?.commons === (pick.file ?? pick.oi) && existsSync(`${dir}/${key}.webp`)) {
    // only the framing changed: no download needed
    if (pick.pos) man[full].pos = pick.pos; else delete man[full].pos;
    return false;
  }
  return true;
});
// one licence lookup for many files: API calls are scarce on a shared address
const meta = {};
for (let i = 0; i < todo.length; i += 40) { const files = todo.slice(i, i + 40).map(([, p]) => p.file).filter(Boolean); if (files.length) Object.assign(meta, await info(files)); }

for (const [key, pick] of todo) {
  const full = `${arg}/${key}`;
  try {
    if (pick.oi) {
      const rec = lookup(pick.oi);
      if (!rec) throw new Error('not in the Open Images index');
      const src = await fetchImage(rec);
      const { data, info: dim } = await src.toBuffer({ resolveWithObject: true });
      if (dim.width < dim.height && !pick.allowPortrait) throw new Error('portrait image; choose a landscape one');
      // Open Images copies are 1024 px on the long side: enlarge gently and restore a little edge contrast
      await sharp(data).resize({ width: 1600, kernel: 'lanczos3' }).sharpen({ sigma: 0.9, m1: 0.6, m2: 1.4 }).webp({ quality: 72 }).toFile(`${dir}/${key}.webp`);
      await sharp(data).resize({ width: 900, height: 900, fit: 'cover', withoutEnlargement: true }).webp({ quality: 70 }).toFile(`${dir}/${key}-s.webp`);
      man[full] = {
        file: `${arg}/${key}.webp`, small: `${arg}/${key}-s.webp`, title: rec.title.slice(0, 120) || 'Untitled', author: rec.author.slice(0, 120),
        license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', source: rec.landing, commons: pick.oi, ...(pick.pos ? { pos: pick.pos } : {}),
      };
      console.log(`✓ ${full}  CC BY 2.0  ${rec.author.slice(0, 40)}`);
      writeFileSync(manPath, JSON.stringify(man, null, 1) + '\n');
      continue;
    }
    const d = meta[pick.file];
    if (!d) throw new Error('file not found on Commons');
    if (!d.allowed) throw new Error(`licence not reusable: ${d.license}`);
    const buf = await download(d.thumb);
    const img = sharp(buf).rotate();
    await img.clone().resize({ width: 1600, height: 1100, fit: 'cover', position: pick.gravity ?? 'centre', withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${dir}/${key}.webp`);
    await img.clone().resize({ width: 900, height: 900, fit: 'cover', position: pick.gravity ?? 'centre', withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${dir}/${key}-s.webp`);
    man[full] = {
      file: `${arg}/${key}.webp`, small: `${arg}/${key}-s.webp`,
      title: d.title.replace(/^File:/, '').replace(/\.[a-z]+$/i, ''), author: d.author.slice(0, 120), license: d.license,
      licenseUrl: d.licenseUrl, source: d.source, commons: pick.file, ...(pick.pos ? { pos: pick.pos } : {}),
    };
    console.log(`✓ ${full}  ${d.license}  ${d.author.slice(0, 40)}`);
  } catch (e) {
    console.log(`✗ ${full}: ${e.message}`);
  }
  writeFileSync(manPath, JSON.stringify(man, null, 1) + '\n');
}
for (const k of Object.keys(man)) if (!(k.split('/')[1] in picks)) delete man[k];
writeFileSync(manPath, JSON.stringify(man, null, 1) + '\n');
merge();
