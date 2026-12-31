import { create } from 'zustand';
import type {
  CityDef, DishDef, Effect, EventDef, HotspotDef, JournalEntry, L, LinkDef, Mode, Postcard,
  SaveData, Settings, VenueDef,
} from './types';
import { CITY, travelSequence, type SeqFrame, type TravelOption } from '../content/world';
import { clearSave, defaultSettings, freshSave, loadSave, writeSave } from './save';
import { cityOf, locOf, locPhoto, nearestOfKind, nowOf, toUsd } from './game';
import { eventKey, pickEvent } from './events';
import { isOpen, slotOf } from './time';
import { photoKey } from './assets';

export type Screen = 'title' | 'setup' | 'world' | 'scene';
export type Overlay = null | 'journal' | 'map' | 'menu' | 'postcard' | 'credits' | 'time';

export interface Sequence { frames: SeqFrame[]; done: () => void }
export interface Transit { mode: Mode | 'sleep' | 'wait'; minutes: number; to: L }

interface UI {
  screen: Screen;
  overlay: Overlay;
  dialogue: string | null;
  dining: string | null;
  look: HotspotDef | null;
  event: { def: EventDef; result?: L } | null;
  sequence: Sequence | null;
  transit: Transit | null;
  cinematic: boolean;
  toast: { text: L; n: number } | null;
}

interface Store {
  save: SaveData;
  hasSave: boolean;
  ui: UI;
  set: (patch: Partial<SaveData>) => void;
  setUI: (patch: Partial<UI>) => void;
  setSettings: (patch: Partial<Settings>) => void;
  toast: (text: L) => void;
  newJourney: () => void;
  continueJourney: () => void;
  resetJourney: () => void;
  depart: (cityId: string, opt: TravelOption) => void;
  go: (link: LinkDef) => void;
  passTime: (minutes: number, kind: 'wait' | 'sleep') => void;
  sleep: (wakeMinute: number) => void;
  apply: (effects: Effect[] | undefined) => void;
  log: (entry: DistributiveOmit<JournalEntry, 'day' | 'minute' | 'city'>) => void;
  spend: (local: number) => boolean;
  beginTalk: (npcId: string) => void;
  rememberTopic: (npcId: string, topic: string) => void;
  eat: (venue: VenueDef, dish: DishDef) => void;
  chooseEvent: (index: number) => void;
  closeEvent: () => void;
  savePostcard: (message: string, photoOverride?: string) => void;
  toggleFavorite: () => void;
  togglePlan: (cityId: string) => void;
}

type DistributiveOmit<T, K extends keyof any> = T extends unknown ? Omit<T, K> : never;

const initial = loadSave();
const T = (en: string, zh: string): L => ({ en, zh });
let toastN = 0;
let eventTimer: ReturnType<typeof setTimeout> | undefined;

export const useGame = create<Store>((set, get) => {
  /** every change to the journey is written to local storage */
  const commit = (patch: Partial<SaveData>) => {
    const save = { ...get().save, ...patch };
    set({ save, hasSave: save.started || get().hasSave });
    if (save.started) writeSave(save);
  };

  const advance = (minutes: number): Partial<SaveData> => {
    const s = get().save;
    let minute = s.minute + minutes;
    let day = s.day;
    let weatherOverride = s.weatherOverride;
    while (minute >= 1440) { minute -= 1440; day += 1; weatherOverride = null; }
    return { minute, day, weatherOverride };
  };

  const arrive = (locId: string, minutes: number) => {
    const s = get().save;
    const city = cityOf(s);
    if (!city) return;
    const key = `${city.id}/${locId}`;
    const first = !s.visits[key];
    const t = advance(minutes);
    const journal = first
      ? [...s.journal, { k: 'visit', day: t.day!, minute: t.minute!, city: city.id, loc: locId } as JournalEntry]
      : s.journal;
    commit({ ...t, loc: locId, visits: { ...s.visits, [key]: (s.visits[key] ?? 0) + 1 }, moves: s.moves + 1, journal });
    set({ ui: { ...get().ui, look: null, transit: null } });
    clearTimeout(eventTimer);
    eventTimer = setTimeout(() => {
      const st = get();
      const c = cityOf(st.save);
      const loc = c && locOf(c, st.save.loc);
      if (!c || !loc || st.ui.dialogue || st.ui.dining || st.ui.overlay || st.ui.sequence || st.ui.transit || st.ui.event) return;
      if (st.ui.screen !== 'scene') return;
      const def = pickEvent(st.save, c, loc);
      if (!def) return;
      commit({ eventsSeen: { ...st.save.eventsSeen, [eventKey(c, def)]: st.save.day }, lastEventMove: st.save.moves });
      set({ ui: { ...get().ui, event: { def }, look: null } });
      // effects without a choice happen as the event is read
      if (!def.choices?.length) get().apply(def.effects);
    }, 3200);
  };

  return {
    save: initial ?? freshSave(),
    hasSave: !!initial?.started,
    ui: {
      screen: 'title', overlay: null, dialogue: null, dining: null, look: null, event: null,
      sequence: null, transit: null, cinematic: false, toast: null,
    },

    set: commit,
    setUI: (patch) => set({ ui: { ...get().ui, ...patch } }),
    setSettings: (patch) => {
      const settings = { ...get().save.settings, ...patch };
      commit({ settings });
      // settings persist even before a journey starts
      if (!get().save.started) { try { localStorage.setItem('world-wanderer.settings', JSON.stringify(settings)); } catch { /* ignore */ } }
    },
    toast: (text) => {
      const n = ++toastN;
      set({ ui: { ...get().ui, toast: { text, n } } });
      setTimeout(() => { if (get().ui.toast?.n === n) set({ ui: { ...get().ui, toast: null } }); }, 3800);
    },

    newJourney: () => {
      const settings = get().save.settings;
      set({ save: { ...freshSave(settings) }, ui: { ...get().ui, screen: 'setup' } });
    },
    continueJourney: () => set({ ui: { ...get().ui, screen: get().save.city ? 'scene' : 'world' } }),
    resetJourney: () => {
      clearSave();
      set({ save: freshSave(get().save.settings), hasSave: false, ui: { ...get().ui, screen: 'title', overlay: null } });
    },

    depart: (cityId, opt) => {
      const s = get().save;
      const from = cityOf(s);
      const to = CITY[cityId];
      if (!to) return;
      const free = s.settings.unlimited || s.settings.style === 'relax';
      if (!free && s.walletUsd < opt.usd) {
        get().toast(T('The fare is more than what is left in your travel fund. Unlimited budget can be switched on in the menu.', '票价超过了旅行基金的余额。可以在菜单里打开“不限预算”。'));
        return;
      }
      const frames = travelSequence(from, to, opt);
      const done = () => {
        const cur = get().save;
        const t = advance(opt.minutes);
        const entry: JournalEntry = { k: 'arrive', day: t.day!, minute: t.minute!, city: to.id, from: from?.id, mode: opt.mode };
        const key = `${to.id}/${to.arrivalLoc}`;
        set({
          save: {
            ...cur, ...t, started: true, city: to.id, loc: to.arrivalLoc,
            walletUsd: free ? cur.walletUsd : cur.walletUsd - opt.usd,
            cities: [...cur.cities, { city: to.id, day: t.day! }],
            suggested: cur.suggested.filter((c) => c !== to.id),
            plan: cur.plan.filter((c) => c !== to.id),
            visits: { ...cur.visits, [key]: (cur.visits[key] ?? 0) + 1 },
            journal: [...cur.journal, entry, { k: 'visit', day: t.day!, minute: t.minute!, city: to.id, loc: to.arrivalLoc }],
            moves: cur.moves + 1, lastEventMove: cur.moves + 1,
          },
          hasSave: true,
          ui: { ...get().ui, screen: 'scene', sequence: null, overlay: null, look: null, event: null },
        });
        writeSave(get().save);
      };
      set({ ui: { ...get().ui, sequence: { frames, done }, overlay: null } });
    },

    go: (link) => {
      const s = get().save;
      const city = cityOf(s);
      const dest = city && locOf(city, link.to);
      if (!city || !dest || get().ui.transit) return;
      if (!isOpen(dest.open, s.minute + link.minutes)) {
        get().toast(dest.open?.closedNote ?? T(`${dest.name.en} is closed at this hour.`, `${dest.name.zh}这个时间不开门。`));
        return;
      }
      if (link.fare && !get().spend(link.fare)) return;
      const ride = link.ride && city.rides.find((r) => r.id === link.ride);
      const scenic = s.settings.style === 'scenic';
      if (ride) {
        const frames: SeqFrame[] = ride.frames.map((f) => ({ ...f, photo: photoKey(city.id, f.photo), seconds: f.seconds ?? (scenic ? 9 : 7) }));
        set({ ui: { ...get().ui, look: null, event: null, sequence: { frames, done: () => { set({ ui: { ...get().ui, sequence: null } }); arrive(link.to, link.minutes); } } } });
        return;
      }
      set({ ui: { ...get().ui, look: null, event: null, transit: { mode: link.mode, minutes: link.minutes, to: dest.name } } });
      setTimeout(() => arrive(link.to, link.minutes), link.mode === 'walk' ? 1100 : 1900);
    },

    passTime: (minutes, kind) => {
      set({ ui: { ...get().ui, overlay: null, look: null, transit: { mode: kind, minutes, to: T('', '') } } });
      setTimeout(() => {
        commit(advance(minutes));
        set({ ui: { ...get().ui, transit: null } });
      }, 1500);
    },

    sleep: (wakeMinute) => {
      const s = get().save;
      const city = cityOf(s);
      if (!city) return;
      if (!get().spend(city.lodgingRate)) return;
      // before 5 a.m. the same calendar day continues; otherwise wake tomorrow
      const sameDay = s.minute < wakeMinute && s.minute < 300;
      const minutes = sameDay ? wakeMinute - s.minute : 1440 - s.minute + wakeMinute;
      get().log({ k: 'sleep' });
      set({ ui: { ...get().ui, overlay: null, look: null, transit: { mode: 'sleep', minutes, to: T('', '') } } });
      setTimeout(() => {
        commit({ ...advance(minutes), weatherOverride: null });
        set({ ui: { ...get().ui, transit: null } });
      }, 3600);
    },

    spend: (local) => {
      const s = get().save;
      const city = cityOf(s);
      if (!city || local <= 0) { if (city && local < 0) commit({ walletUsd: s.walletUsd - toUsd(city, local) }); return true; }
      if (s.settings.unlimited || s.settings.style === 'relax') return true;
      const cost = toUsd(city, local);
      if (s.walletUsd < cost) {
        get().toast(T('Your travel fund does not stretch to that. Unlimited budget can be switched on in the menu.', '旅行基金不够了。可以在菜单里打开“不限预算”。'));
        return false;
      }
      commit({ walletUsd: s.walletUsd - cost });
      return true;
    },

    log: (entry) => {
      const s = get().save;
      if (!s.city) return;
      commit({ journal: [...s.journal, { ...entry, day: s.day, minute: s.minute, city: s.city } as JournalEntry] });
    },

    apply: (effects) => {
      if (!effects) return;
      for (const e of effects) {
        const s = get().save;
        const city = cityOf(s);
        if (!city) return;
        switch (e.t) {
          case 'flag': commit({ flags: { ...s.flags, [e.id]: true } }); break;
          case 'reveal': {
            const key = `${city.id}/${e.loc}`;
            const loc = locOf(city, e.loc);
            if (loc && !s.revealed.includes(key)) {
              commit({ revealed: [...s.revealed, key] });
              get().toast(T(`A new place is on your map: ${loc.name.en}`, `地图上多了一个地方：${loc.name.zh}`));
            }
            break;
          }
          case 'note': get().log({ k: 'note', text: e.text }); break;
          case 'culture': {
            const done = s.journal.some((j) => j.k === 'culture' && j.city === city.id && j.id === e.id);
            const card = city.culture[e.id];
            if (card && !done) {
              get().log({ k: 'culture', id: e.id });
              get().toast(T(`Noted in your journal: ${card.title.en}`, `已记入旅行手帐：${card.title.zh}`));
            }
            break;
          }
          case 'suggest':
            if (CITY[e.city] && e.city !== city.id && !s.suggested.includes(e.city) && !s.cities.some((c) => c.city === e.city)) {
              commit({ suggested: [...s.suggested, e.city] });
              get().toast(T(`${CITY[e.city].name.en} is now marked on your world map.`, `世界地图上标出了${CITY[e.city].name.zh}。`));
            }
            break;
          case 'time': commit(advance(e.minutes)); break;
          case 'spend': get().spend(e.amount); break;
          case 'weather': commit({ weatherOverride: { city: city.id, day: s.day, w: e.w } }); break;
          case 'goto': {
            const target = e.loc.startsWith('@') ? nearestOfKind(s, city, s.loc, e.loc.slice(1)) : e.loc;
            const dest = target && locOf(city, target);
            if (dest && target !== s.loc) {
              if (dest.hidden && !s.revealed.includes(`${city.id}/${dest.id}`)) commit({ revealed: [...s.revealed, `${city.id}/${dest.id}`] });
              set({ ui: { ...get().ui, transit: { mode: 'walk', minutes: 6, to: dest.name } } });
              setTimeout(() => arrive(dest.id, 6), 1100);
            }
            break;
          }
        }
      }
    },

    beginTalk: (npcId) => {
      const s = get().save;
      const mem = s.npc[npcId] ?? { met: 0, seen: [], lastDay: 0 };
      if (mem.met === 0) get().log({ k: 'meet', npc: npcId });
      set({ ui: { ...get().ui, dialogue: npcId, look: null, event: null } });
    },
    rememberTopic: (npcId, topic) => {
      const s = get().save;
      const mem = s.npc[npcId] ?? { met: 0, seen: [], lastDay: 0 };
      if (!mem.seen.includes(topic)) commit({ npc: { ...s.npc, [npcId]: { ...mem, seen: [...mem.seen, topic] } } });
    },

    eat: (venue, dish) => {
      get().log({ k: 'meal', venue: venue.id, dish: dish.id });
      commit(advance(venue.minutes));
    },

    chooseEvent: (index) => {
      const ev = get().ui.event;
      const choice = ev?.def.choices?.[index];
      if (!ev || !choice) return;
      get().apply(ev.def.effects);
      // a goto effect moves the player; apply it after the result has been read
      const goto = choice.effects?.filter((e) => e.t === 'goto');
      get().apply(choice.effects?.filter((e) => e.t !== 'goto'));
      if (choice.result) {
        set({ ui: { ...get().ui, event: { def: { ...ev.def, choices: [], effects: goto }, result: choice.result } } });
      } else {
        set({ ui: { ...get().ui, event: null } });
        get().apply(goto);
      }
    },
    closeEvent: () => {
      const ev = get().ui.event;
      set({ ui: { ...get().ui, event: null } });
      if (ev?.result) get().apply(ev.def.effects);
    },

    savePostcard: (message, photoOverride) => {
      const s = get().save;
      const city = cityOf(s);
      const loc = city && locOf(city, s.loc);
      if (!city || !loc) return;
      const now = nowOf(s, city);
      const card: Postcard = {
        id: `${Date.now().toString(36)}${s.postcards.length}`,
        city: city.id, loc: loc.id,
        photo: photoOverride ?? photoKey(city.id, locPhoto(loc, slotOf(s.minute)).key),
        day: s.day, minute: s.minute, weather: now.weather, message: message.trim().slice(0, 280),
      };
      commit({ postcards: [...s.postcards, card] });
    },
    toggleFavorite: () => {
      const s = get().save;
      if (!s.city) return;
      const key = `${s.city}/${s.loc}`;
      commit({ favorites: s.favorites.includes(key) ? s.favorites.filter((f) => f !== key) : [...s.favorites, key] });
    },
    togglePlan: (cityId) => {
      const s = get().save;
      commit({ plan: s.plan.includes(cityId) ? s.plan.filter((c) => c !== cityId) : [...s.plan, cityId] });
    },
  };
});

// Restore language/volume choices made before any journey existed.
if (!initial) {
  try {
    const raw = localStorage.getItem('world-wanderer.settings');
    if (raw) useGame.setState({ save: { ...useGame.getState().save, settings: { ...defaultSettings(), ...JSON.parse(raw) } } });
  } catch { /* ignore */ }
}

export function useCity(): CityDef | null {
  return useGame((s) => (s.save.city ? CITY[s.save.city] ?? null : null));
}
