// Checks every city module: references resolve, links are two-way, everything is reachable.
import { loadWorld } from './load-content.mjs';
import { readFileSync } from 'node:fs';

const { CITIES, WORLD_PHOTOS } = await loadWorld();
const manifest = JSON.parse(readFileSync('src/content/photos.json', 'utf8'));
const AMB = new Set(['street-quiet','street-busy','market','cafe','restaurant','temple','forest','river','sea','waterfall','mountain','meadow','station','train','metro','ferry','room','night-city','night-quiet','rooftop','tropical','geothermal','plane','airport','cablecar','wind-open']);
let errors = 0, warns = 0;
const err = (c, m) => { errors++; console.log(`✗ ${c}: ${m}`); };
const warn = (c, m) => { warns++; console.log(`· ${c}: ${m}`); };
const only = process.argv[2];

for (const city of CITIES) {
  if (only && city.id !== only) continue;
  const c = city.id;
  const locs = new Map(city.locations.map((l) => [l.id, l]));
  const used = new Set();
  const ph = (k, where) => { used.add(k); if (!(k in city.photos)) err(c, `photo key "${k}" (${where}) missing from photos`); };
  const L = (l, where) => { if (!l || !l.en || !l.zh) err(c, `missing en/zh text at ${where}`); };
  const fx = (effects, where) => { for (const e of effects ?? []) {
    if ((e.t === 'reveal' || (e.t === 'goto' && !e.loc.startsWith('@'))) && !locs.has(e.loc)) err(c, `${where}: effect ${e.t} → unknown loc ${e.loc}`);
    if (e.t === 'culture' && !city.culture[e.id]) err(c, `${where}: unknown culture ${e.id}`);
    if (e.t === 'suggest' && !CITIES.some((x) => x.id === e.city)) err(c, `${where}: unknown city ${e.city}`);
    if (e.t === 'note') L(e.text, where);
  } };
  for (const id of [city.arrivalLoc, city.lodgingLoc]) if (!locs.has(id)) err(c, `arrival/lodging loc ${id} missing`);
  if (!city.rides.some((r) => r.id === city.arrivalRide)) err(c, `arrivalRide ${city.arrivalRide} missing`);
  const revealed = new Set();
  const collect = (effects) => { for (const e of effects ?? []) if (e.t === 'reveal' || e.t === 'goto') revealed.add(e.loc); };
  for (const l of city.locations) {
    L(l.name, `${l.id}.name`); L(l.desc, `${l.id}.desc`);
    ph(l.photo, l.id); for (const k of Object.values(l.photoBy ?? {})) ph(k, l.id);
    if (!AMB.has(l.ambience)) err(c, `${l.id}: bad ambience ${l.ambience}`);
    for (const a of Object.values(l.ambienceBy ?? {})) if (!AMB.has(a)) err(c, `${l.id}: bad ambience ${a}`);
    for (const k of l.links) {
      const d = locs.get(k.to);
      if (!d) { err(c, `${l.id} → unknown ${k.to}`); continue; }
      if (!d.links.some((b) => b.to === l.id)) err(c, `link ${l.id} → ${k.to} has no way back`);
      if (k.ride && !city.rides.some((r) => r.id === k.ride)) err(c, `${l.id} → ${k.to}: unknown ride ${k.ride}`);
    }
    for (const h of l.hotspots ?? []) {
      L(h.label, `${l.id}/${h.id}`); L(h.text, `${l.id}/${h.id}`);
      if (h.photo) ph(h.photo, `${l.id}/${h.id}`);
      if (h.culture && !city.culture[h.culture]) err(c, `${l.id}/${h.id}: unknown culture ${h.culture}`);
      fx(h.effects, `${l.id}/${h.id}`); collect(h.effects);
    }
  }
  if (!locs.get(city.lodgingLoc)?.hotspots?.some((h) => h.id === 'window' && h.photo)) warn(c, 'lodging has no window hotspot with a photo');
  // reachability
  const seen = new Set([city.arrivalLoc]); let q = [city.arrivalLoc];
  while (q.length) { const n = []; for (const id of q) for (const k of locs.get(id)?.links ?? []) if (!seen.has(k.to)) { seen.add(k.to); n.push(k.to); } q = n; }
  for (const l of city.locations) if (!seen.has(l.id)) err(c, `${l.id} is unreachable`);
  const npcIds = new Set();
  const topic = (n, t, path) => {
    L(t.ask, `${n.id}/${path}`); if (!t.reply?.length) err(c, `${n.id}/${path}: no reply`); for (const r of t.reply ?? []) L(r, `${n.id}/${path}`);
    fx(t.effects, `${n.id}/${path}`); collect(t.effects);
    for (const f of t.follow ?? []) topic(n, f, `${path}/${f.id}`);
  };
  for (const n of city.npcs) {
    if (npcIds.has(n.id)) err(c, `duplicate npc ${n.id}`); npcIds.add(n.id);
    for (const w of n.where) if (!locs.has(w.loc)) err(c, `npc ${n.id} at unknown loc ${w.loc}`);
    if (!n.greet?.first || !n.greet.again?.length) err(c, `npc ${n.id}: greet incomplete`);
    if (!n.fallback?.length || !n.farewell?.length) err(c, `npc ${n.id}: fallback/farewell missing`);
    for (const t of n.topics) topic(n, t, t.id);
  }
  for (const v of city.venues) {
    if (!locs.has(v.loc)) err(c, `venue ${v.id} at unknown loc ${v.loc}`);
    if (v.host && !npcIds.has(v.host)) err(c, `venue ${v.id}: unknown host ${v.host}`);
    for (const s of v.seats ?? []) if (s.photo) ph(s.photo, v.id);
    for (const d of v.menu) { ph(d.photo, `${v.id}/${d.id}`); L(d.name, d.id); L(d.desc, d.id); L(d.note, d.id); }
  }
  for (const r of city.rides) for (const f of r.frames) { ph(f.photo, `ride ${r.id}`); L(f.caption, `ride ${r.id}`); if (!AMB.has(f.ambience)) err(c, `ride ${r.id}: bad ambience ${f.ambience}`); }
  for (const e of city.events) {
    L(e.text, `event ${e.id}`); fx(e.effects, `event ${e.id}`); collect(e.effects);
    for (const l of e.if?.locs ?? []) if (!locs.has(l)) err(c, `event ${e.id}: unknown loc ${l}`);
    for (const ch of e.choices ?? []) { L(ch.label, `event ${e.id}`); fx(ch.effects, `event ${e.id}`); collect(ch.effects); }
  }
  for (const l of city.locations) if (l.hidden && !revealed.has(l.id)) err(c, `hidden location ${l.id} is never revealed`);
  for (const k of Object.keys(city.photos)) if (!used.has(k)) warn(c, `photo "${k}" is listed but unused`);
  const have = [...used].filter((k) => manifest[`${c}/${k}`]).length;
  const topics = city.npcs.reduce((a, n) => { const cnt = (t) => 1 + (t.follow ?? []).reduce((x, f) => x + cnt(f), 0); return a + n.topics.reduce((x, t) => x + cnt(t), 0); }, 0);
  console.log(`${c}: ${city.locations.length} places, ${city.npcs.length} people (${topics} topics), ${city.venues.length} venues (${city.venues.reduce((a, v) => a + v.menu.length, 0)} dishes), ${city.rides.length} rides, ${city.events.length} events, ${Object.keys(city.culture).length} culture cards, photos ${have}/${used.size}`);
}
const wHave = Object.keys(WORLD_PHOTOS).filter((k) => manifest[`world/${k}`]).length;
console.log(`world: photos ${wHave}/${Object.keys(WORLD_PHOTOS).length}`);
console.log(errors ? `\n${errors} error(s), ${warns} note(s)` : `\nAll references resolve. ${warns} note(s).`);
process.exit(errors ? 1 : 0);
