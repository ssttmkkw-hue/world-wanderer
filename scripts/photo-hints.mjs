// Prints the photo keys and hints for one group: node scripts/photo-hints.mjs kyoto | world
import { loadWorld } from './load-content.mjs';
const { CITY, WORLD_PHOTOS } = await loadWorld();
const g = process.argv[2];
const hints = g === 'world' ? WORLD_PHOTOS : CITY[g]?.photos;
if (!hints) { console.error('unknown group'); process.exit(1); }
for (const [k, v] of Object.entries(hints)) console.log(`${k}\n    ${v}`);
