import type { CityDef, Cond, LinkDef, LocationDef, NpcDef, SaveData, Slot, VenueDef, Weather } from './types';
import { CITY } from '../content/world';
import { isOpen, slotOf } from './time';
import { weatherFor } from './weather';

/** Pure helpers that read the world and the save. No side effects here. */

export function cityOf(save: SaveData): CityDef | null {
  return save.city ? CITY[save.city] ?? null : null;
}

export function locOf(city: CityDef, id: string): LocationDef | undefined {
  return city.locations.find((l) => l.id === id);
}

export interface Now { slot: Slot; weather: Weather; day: number; minute: number }

export function nowOf(save: SaveData, city: CityDef): Now {
  return { slot: slotOf(save.minute), weather: weatherFor(save, city, save.day), day: save.day, minute: save.minute };
}

export function check(cond: Cond | undefined, save: SaveData, city: CityDef, extra?: { metBefore?: number }): boolean {
  if (!cond) return true;
  const now = nowOf(save, city);
  if (cond.slots && !cond.slots.includes(now.slot)) return false;
  if (cond.weather && !cond.weather.includes(now.weather)) return false;
  if (cond.flag && !save.flags[cond.flag]) return false;
  if (cond.notFlag && save.flags[cond.notFlag]) return false;
  if (cond.minDay && save.day < cond.minDay) return false;
  if (cond.minMet && (extra?.metBefore ?? 0) < cond.minMet) return false;
  if (cond.visited && !save.visits[`${city.id}/${cond.visited}`]) return false;
  return true;
}

export function isRevealed(save: SaveData, city: CityDef, loc: LocationDef): boolean {
  return !loc.hidden || save.revealed.includes(`${city.id}/${loc.id}`);
}

export function linksFrom(save: SaveData, city: CityDef, loc: LocationDef): { link: LinkDef; dest: LocationDef; open: boolean }[] {
  const out: { link: LinkDef; dest: LocationDef; open: boolean }[] = [];
  for (const link of loc.links) {
    const dest = locOf(city, link.to);
    if (!dest || !isRevealed(save, city, dest) || !check(link.if, save, city)) continue;
    out.push({ link, dest, open: isOpen(dest.open, save.minute + link.minutes) });
  }
  return out;
}

export function npcsAt(save: SaveData, city: CityDef, locId: string): { npc: NpcDef; x: number; y: number }[] {
  const slot = slotOf(save.minute);
  const out: { npc: NpcDef; x: number; y: number }[] = [];
  for (const npc of city.npcs) {
    const w = npc.where.find((p) => p.loc === locId && p.slots.includes(slot));
    if (w) out.push({ npc, x: w.x, y: w.y });
  }
  return out;
}

export function venuesAt(city: CityDef, locId: string): VenueDef[] {
  return city.venues.filter((v) => v.loc === locId);
}

/** Nearest open location of a kind, by walking the graph. */
export function nearestOfKind(save: SaveData, city: CityDef, from: string, kind: string): string | null {
  const seen = new Set([from]);
  let frontier = [from];
  while (frontier.length) {
    const next: string[] = [];
    for (const id of frontier) {
      const loc = locOf(city, id);
      if (!loc) continue;
      for (const l of loc.links) {
        if (seen.has(l.to)) continue;
        seen.add(l.to);
        const d = locOf(city, l.to);
        if (!d || !isRevealed(save, city, d)) continue;
        if (d.kind === kind && isOpen(d.open, save.minute)) return d.id;
        next.push(l.to);
      }
    }
    frontier = next;
  }
  return null;
}

export function toUsd(city: CityDef, local: number): number {
  return local / city.currency.perUsd;
}

export function money(city: CityDef, local: number): string {
  const n = local >= 100 ? Math.round(local).toLocaleString('en-US') : (Math.round(local * 100) / 100).toString();
  return `${city.currency.symbol}${n}`;
}

export function usd(n: number): string {
  return `$${Math.round(n).toLocaleString('en-US')}`;
}

export function pickBy<T>(base: T, by: Partial<Record<string, T>> | undefined, key: string): T {
  return (by && by[key]) || base;
}

/** The photograph for a place at this hour. Evening borrows the night photo if there is one. */
export function locPhoto(loc: LocationDef, slot: Slot): { key: string; real: boolean } {
  const by = loc.photoBy;
  if (by?.[slot]) return { key: by[slot]!, real: true };
  if (by) {
    if ((slot === 'evening' || slot === 'night') && (by.night || by.evening)) return { key: (by.night || by.evening)!, real: true };
    if (slot === 'dawn' && by.sunset) return { key: by.sunset, real: true };
  }
  return { key: loc.photo, real: false };
}

/**
 * A taxi home. Offered in the evening and at night, or whenever every way on
 * is closed, so the player can never be stranded away from their bed.
 */
export function taxiHome(save: SaveData, city: CityDef, loc: LocationDef, links: { link: LinkDef; open: boolean }[]): LinkDef | null {
  if (loc.id === city.lodgingLoc || loc.links.some((l) => l.to === city.lodgingLoc)) return null;
  const slot = slotOf(save.minute);
  const stranded = !links.some((l) => l.open);
  if (!stranded && slot !== 'evening' && slot !== 'night') return null;
  // shortest travel time over the graph, driven a little faster than walked
  const dist = new Map<string, number>([[loc.id, 0]]);
  const queue = [loc.id];
  while (queue.length) {
    const id = queue.shift()!;
    for (const l of locOf(city, id)?.links ?? []) {
      const d = dist.get(id)! + l.minutes;
      if (d < (dist.get(l.to) ?? Infinity)) { dist.set(l.to, d); queue.push(l.to); }
    }
  }
  const minutes = Math.max(8, Math.round(((dist.get(city.lodgingLoc) ?? 30) * 0.6) / 5) * 5);
  const perMinute = city.lodgingRate / 110;
  const raw = minutes * perMinute;
  const step = raw >= 5000 ? 500 : raw >= 500 ? 50 : raw >= 50 ? 5 : 1;
  return { to: city.lodgingLoc, mode: 'taxi', minutes, fare: Math.max(step, Math.round(raw / step) * step) };
}
