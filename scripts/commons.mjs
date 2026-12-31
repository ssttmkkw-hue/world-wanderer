// Wikimedia Commons helper for the asset pipeline. Run with NODE_USE_ENV_PROXY=1 behind a proxy.
//   node scripts/commons.mjs cat "Category:Gion" [limit]               list files in a category
//   node scripts/commons.mjs search "Hanamikoji Gion night" [limit]   list candidate files
//   node scripts/commons.mjs info "File:Name.jpg"                     licence, author, size
//   node scripts/commons.mjs preview "File:Name.jpg" out.jpg          save a 960px preview to look at
import { existsSync, mkdirSync, readFileSync, rmdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// One shared queue for every process using this script: Commons throttles by
// address, so requests are spaced ~1.6 s apart no matter how many are running.
const STATE = join(tmpdir(), 'ww-commons');
mkdirSync(join(STATE, 'cache'), { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function locked(fn) {
  const lock = join(STATE, 'lock');
  for (let i = 0; i < 400; i++) {
    try { mkdirSync(lock); break; } catch { await sleep(40 + Math.random() * 60); if (i === 399) { try { rmdirSync(lock); } catch { /* stale */ } } }
  }
  try { return fn(); } finally { try { rmdirSync(lock); } catch { /* ignore */ } }
}
const nextFile = join(STATE, 'next');
const readNext = () => { try { return Number(readFileSync(nextFile, 'utf8')) || 0; } catch { return 0; } };
async function slot() {
  const at = await locked(() => { const t = Math.max(Date.now(), readNext()); writeFileSync(nextFile, String(t + 1600)); return t; });
  await sleep(Math.max(0, at - Date.now()));
}
/** Everyone waits when the server says slow down. */
async function backoff(ms) {
  await locked(() => writeFileSync(nextFile, String(Math.max(readNext(), Date.now() + ms))));
}
async function get(url) {
  await slot();
  const res = await fetch(url, { headers: { 'User-Agent': UA } }).catch(() => null);
  if (res && res.status === 429) await backoff((Number(res.headers.get('retry-after')) || 10) * 1000 + 2000);
  return res;
}

const API = 'https://commons.wikimedia.org/w/api.php';
const UA = 'WorldWandererBot/0.1 (travel simulator asset fetcher; low volume) node/22';
const OK = /^(cc0|cc[- ]by(-sa)?[- ][0-9.]+|public domain|pd|cc by|cc-by|cc by-sa|cc-by-sa|attribution|fal)/i;

// Commons only serves standard thumbnail widths (…, 500, 960, 1280, 1920); other sizes return 400.

export async function api(params) {
  const url = `${API}?${new URLSearchParams({ format: 'json', origin: '*', ...params })}`;
  const cached = join(STATE, 'cache', createHash('sha1').update(url).digest('hex') + '.json');
  if (existsSync(cached)) return JSON.parse(readFileSync(cached, 'utf8'));
  let last = 'no response';
  for (let i = 0; i < 20; i++) {
    const res = await get(url);
    if (res?.ok) {
      const data = await res.json();
      if (Array.isArray(data) || !data.error) { writeFileSync(cached, JSON.stringify(data)); return data; }
      last = data.error.code;
      await backoff(8000);
    } else last = `HTTP ${res?.status ?? 'failed'}`;
  }
  throw new Error(`Commons API: ${last}`);
}

const strip = (s) => (s ?? '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, ' ').trim();

export function describe(page, width = 1920) {
  const ii = page.imageinfo?.[0];
  if (!ii) return null;
  const m = ii.extmetadata ?? {};
  const license = strip(m.LicenseShortName?.value) || 'unknown';
  return {
    title: page.title, w: ii.width, h: ii.height, mime: ii.mime,
    license, licenseUrl: m.LicenseUrl?.value ?? '', author: strip(m.Artist?.value) || strip(m.Credit?.value) || 'Unknown',
    allowed: OK.test(license) && !/nc|nd/i.test(license.replace(/public domain/i, '')),
    // thumbnails are also served from upload.wikimedia.org; use that host and drop tracking parameters
    thumb: (ii.thumburl ?? ii.url).replace('//thumb.wikimedia.org/', '//upload.wikimedia.org/').split('?')[0], source: ii.descriptionurl, desc: strip(m.ImageDescription?.value).slice(0, 140),
  };
}

export async function info(titles, width = 1920) {
  const data = await api({ action: 'query', titles: titles.join('|'), prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: String(width) });
  const norm = Object.fromEntries((data.query?.normalized ?? []).map((n) => [n.to, n.from]));
  const out = {};
  for (const p of Object.values(data.query?.pages ?? {})) { const d = describe(p, width); if (d) out[norm[p.title] ?? p.title] = d; }
  return out;
}

/** Thumbnail URL computed from the file name alone (no API call). Width must be a standard size. */
export function thumbUrl(title, width) {
  const name = title.replace(/^File:/, '').replace(/ /g, '_');
  const h = createHash('md5').update(name).digest('hex');
  const enc = encodeURIComponent(name);
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${h[0]}/${h.slice(0, 2)}/${enc}/${width}px-${enc}`;
}

export async function download(url) {
  let last = '';
  for (let i = 0; i < 20; i++) {
    const res = await get(url);
    if (res?.ok) return Buffer.from(await res.arrayBuffer());
    last = `HTTP ${res?.status ?? 'failed'}`;
    if (res && (res.status === 404 || res.status === 400)) break;
  }
  throw new Error(`download failed (${last}): ${url}`);
}

const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'search' || cmd === 'cat') {
  // `cat "Category:Gion"` lists a category's files; it does not depend on the search backend
  const gen = cmd === 'search'
    ? { generator: 'search', gsrsearch: `${a} filetype:bitmap`, gsrnamespace: '6', gsrlimit: String(b ?? 20) }
    : { generator: 'categorymembers', gcmtitle: a, gcmtype: 'file', gcmlimit: String(b ?? 50) };
  const data = await api({ action: 'query', ...gen, prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '960' });
  const pages = Object.values(data.query?.pages ?? {}).sort((x, y) => (x.index ?? 0) - (y.index ?? 0));
  for (const p of pages) {
    const d = describe(p);
    if (!d || d.mime !== 'image/jpeg') continue;
    const flag = d.allowed ? (d.w >= 1600 && d.w > d.h ? '✓' : '~') : '✗';
    console.log(`${flag} ${d.title}\n    ${d.w}×${d.h} · ${d.license} · ${d.author.slice(0, 50)} · ${d.desc}`);
  }
} else if (cmd === 'info') {
  console.log(JSON.stringify(await info([a]), null, 2));
} else if (cmd === 'preview') {
  try {
    writeFileSync(b, await download(thumbUrl(a, 960)));
    console.log(`saved ${b}`);
  } catch (e) {
    // images narrower than 960 px have no 960 thumbnail
    writeFileSync(b, await download(thumbUrl(a, 500)));
    console.log(`saved ${b} (500 px)`);
  }
}

// Category discovery (works when full-text search is overloaded):
//   node scripts/commons.mjs cats "Hanamik"            category names starting with this text
//   node scripts/commons.mjs subcats "Category:Gion"   subcategories
if (cmd === 'cats') {
  const data = await api({ action: 'opensearch', search: `Category:${a}`, namespace: '14', limit: String(b ?? 20) });
  console.log((data[1] ?? []).join('\n'));
} else if (cmd === 'subcats') {
  const data = await api({ action: 'query', list: 'categorymembers', cmtitle: a, cmtype: 'subcat', cmlimit: String(b ?? 60) });
  console.log((data.query?.categorymembers ?? []).map((c) => c.title).join('\n'));
}
