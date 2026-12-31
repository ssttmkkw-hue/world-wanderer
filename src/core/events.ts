import type { CityDef, EventDef, LocationDef, SaveData } from './types';
import { GENERIC_EVENTS } from '../content/events';
import { check } from './game';
import { hash } from './rng';

/**
 * Chooses at most one small event for an arrival. Deterministic for a given
 * journey seed and move count; never fires on consecutive moves.
 */
export function pickEvent(save: SaveData, city: CityDef, loc: LocationDef): EventDef | null {
  const gap = save.settings.style === 'relax' ? 6 : 3;
  if (save.moves - save.lastEventMove < gap) return null;
  const pool: { def: EventDef; key: string; generic: boolean }[] = [
    ...city.events.map((def) => ({ def, key: `${city.id}/${def.id}`, generic: false })),
    ...GENERIC_EVENTS.map((def) => ({ def, key: def.id, generic: true })),
  ];
  const ok = pool.filter(({ def, key, generic }) => {
    const seenDay = save.eventsSeen[key];
    if (seenDay !== undefined && (def.once || save.day - seenDay < (generic ? 2 : 1))) return false;
    if (def.if?.kinds && !def.if.kinds.includes(loc.kind)) return false;
    if (def.if?.locs && !def.if.locs.includes(loc.id)) return false;
    return check(def.if, save, city);
  });
  // City-specific moments get first refusal, then generic ones, in a seeded order.
  ok.sort((a, b) => Number(a.generic) - Number(b.generic) || hash(save.seed, save.moves, a.key) - hash(save.seed, save.moves, b.key));
  for (const { def, key } of ok) {
    if (hash(save.seed, save.moves, key, 'roll') < def.chance) return def;
  }
  return null;
}

export function eventKey(city: CityDef, def: EventDef): string {
  return GENERIC_EVENTS.includes(def) ? def.id : `${city.id}/${def.id}`;
}
