/**
 * World Wanderer — content & state types.
 * Everything a city needs is described with these types; adding a city means
 * adding one content module, not touching application logic.
 */

export type Lang = 'en' | 'zh';
/** A localized string. Every player-facing text in content uses this. */
export type L = { en: string; zh: string };

export type Slot = 'dawn' | 'morning' | 'afternoon' | 'sunset' | 'evening' | 'night';
export type Weather = 'clear' | 'cloudy' | 'rain' | 'snow' | 'fog';
export type Mode =
  | 'walk' | 'bike' | 'bus' | 'metro' | 'tram' | 'train'
  | 'taxi' | 'ferry' | 'cablecar' | 'boat';

/** Procedural soundscapes available in the audio engine. */
export type AmbienceId =
  | 'street-quiet' | 'street-busy' | 'market' | 'cafe' | 'restaurant'
  | 'temple' | 'forest' | 'river' | 'sea' | 'waterfall' | 'mountain'
  | 'meadow' | 'station' | 'train' | 'metro' | 'ferry' | 'room'
  | 'night-city' | 'night-quiet' | 'rooftop' | 'tropical' | 'geothermal'
  | 'plane' | 'airport' | 'cablecar' | 'wind-open';

/** Gentle visual overlays drawn above the photograph. */
export type Fx = 'petals' | 'leaves' | 'mist' | 'sunrays' | 'steam' | 'aurora' | 'spray';

export type LocationKind =
  | 'lodging' | 'street' | 'landmark' | 'food' | 'shop'
  | 'transit' | 'nature' | 'view' | 'market';

/** A condition; all given fields must hold. */
export interface Cond {
  slots?: Slot[];
  weather?: Weather[];
  /** a flag that must be set */
  flag?: string;
  /** a flag that must NOT be set */
  notFlag?: string;
  /** (NPC topics only) player has met this NPC at least this many times before today’s chat */
  minMet?: number;
  /** day of the whole journey, starting at 1 */
  minDay?: number;
  /** location id (same city) the player has already visited */
  visited?: string;
}

export type Effect =
  | { t: 'flag'; id: string }
  /** make a hidden location appear on the map and in links */
  | { t: 'reveal'; loc: string }
  /** write a line into the travel journal */
  | { t: 'note'; text: L }
  /** unlock one of the city’s culture cards */
  | { t: 'culture'; id: string }
  /** mark another city on the world map as “someone suggested this” */
  | { t: 'suggest'; city: string }
  | { t: 'time'; minutes: number }
  /** spend (positive) or receive (negative) local currency */
  | { t: 'spend'; amount: number }
  /** walk the player to a location in this city */
  | { t: 'goto'; loc: string }
  /** change the weather for the rest of the day */
  | { t: 'weather'; w: Weather };

export interface LinkDef {
  to: string;
  mode: Mode;
  minutes: number;
  /** fare in local currency */
  fare?: number;
  /** id of a RideDef to play as a cinematic sequence */
  ride?: string;
  if?: Cond;
}

/** A small point of interest inside the photograph. */
export interface HotspotDef {
  id: string;
  /** position in % of the screen (0–100) */
  x: number;
  y: number;
  label: L;
  /** what the player notices; 1–3 sentences */
  text: L;
  /** optional full-screen photo shown while looking (a window view, a close-up) */
  photo?: string;
  culture?: string;
  effects?: Effect[];
  if?: Cond;
}

export interface LocationDef {
  id: string;
  name: L;
  kind: LocationKind;
  /** photo key (see CityDef.photos) */
  photo: string;
  /** alternative photo for certain slots, e.g. a real night photograph */
  photoBy?: Partial<Record<Slot, string>>;
  /** narration when arriving; second person, present tense, 1–2 sentences */
  desc: L;
  descBy?: Partial<Record<Slot, L>>;
  descWeather?: Partial<Record<Weather, L>>;
  ambience: AmbienceId;
  ambienceBy?: Partial<Record<Slot, AmbienceId>>;
  fx?: Fx[];
  /** opening hours as decimal hours, e.g. {from: 7.5, to: 22} */
  open?: { from: number; to: number; closedNote?: L };
  /** not on the map until revealed by an Effect */
  hidden?: boolean;
  /** position on the hand-drawn local map, 0–100 */
  map: { x: number; y: number };
  links: LinkDef[];
  hotspots?: HotspotDef[];
}

export interface TopicDef {
  id: string;
  /** what the player says */
  ask: L;
  /** the NPC’s answer, one entry per speech beat (1–4 beats) */
  reply: L[];
  /** lowercase words (English and Chinese) used to match typed questions */
  keywords?: string[];
  if?: Cond;
  /** show only once */
  once?: boolean;
  effects?: Effect[];
  /** follow-up questions that open after this answer */
  follow?: TopicDef[];
  /** a line worth keeping in the journal */
  quote?: L;
}

export interface NpcDef {
  id: string;
  name: L;
  role: L;
  /** shown in the journal after meeting them */
  bio: L;
  /** short description of how they talk; used as character context for future AI providers */
  voice: string;
  /** where they can be found */
  where: { loc: string; slots: Slot[]; x: number; y: number }[];
  greet: {
    first: L;
    /** rotated on later visits; should show they remember the player */
    again: L[];
    bySlot?: Partial<Record<Slot, L>>;
    rain?: L;
  };
  topics: TopicDef[];
  /** replies when a typed question matches nothing */
  fallback: L[];
  farewell: L[];
}

export interface DishDef {
  id: string;
  name: L;
  /** name in the local language/script */
  native?: string;
  /** local currency */
  price: number;
  photo: string;
  /** what arrives at the table; sensory, 1–2 sentences */
  desc: L;
  /** short cultural explanation */
  note: L;
  slots?: Slot[];
}

export interface VenueDef {
  id: string;
  name: L;
  /** location id where this venue is */
  loc: string;
  intro: L;
  /** NPC id who serves here, if any */
  host?: string;
  seats?: { id: string; label: L; line: L; photo?: string }[];
  menu: DishDef[];
  /** how long a meal takes */
  minutes: number;
}

export interface RideDef {
  id: string;
  name: L;
  frames: { photo: string; caption: L; ambience: AmbienceId; seconds?: number }[];
}

export interface EventDef {
  id: string;
  if?: Cond & { kinds?: LocationKind[]; locs?: string[] };
  /** probability each time the conditions hold on arrival, 0–1 */
  chance: number;
  once?: boolean;
  text: L;
  choices?: { label: L; result?: L; effects?: Effect[] }[];
  effects?: Effect[];
}

export interface CultureCard { title: L; text: L }

export interface CityDef {
  id: string;
  name: L;
  country: L;
  /** one evocative line */
  tagline: L;
  /** regional character, shown on the world map; 2–3 sentences */
  intro: L;
  lat: number;
  lon: number;
  currency: { code: string; symbol: string; perUsd: number };
  /** daily weather odds; the remainder is clear */
  climate: { cloudy: number; rain: number; fog: number; snow: number };
  /** mood of the generative background music */
  music: 'koto' | 'waltz' | 'alpine' | 'oud' | 'gamelan' | 'nordic';
  /** name of the airport / station you arrive through */
  hub: L;
  /** where the arrival sequence ends */
  arrivalLoc: string;
  /** ride id played after the flight, from airport into the city */
  arrivalRide: string;
  lodgingLoc: string;
  /** per night, local currency */
  lodgingRate: number;
  locations: LocationDef[];
  npcs: NpcDef[];
  venues: VenueDef[];
  rides: RideDef[];
  events: EventDef[];
  culture: Record<string, CultureCard>;
  /**
   * Every photo key used above, with a search hint for the asset pipeline:
   * what the photograph should show.
   */
  photos: Record<string, string>;
}

/* ───────────────────────── saved state ───────────────────────── */

export type TravelStyle = 'free' | 'local' | 'scenic' | 'culture' | 'relax';

export interface NpcMemory { met: number; seen: string[]; lastDay: number }

export type JournalEntry =
  | { k: 'arrive'; day: number; minute: number; city: string; from?: string; mode?: string }
  | { k: 'visit'; day: number; minute: number; city: string; loc: string }
  | { k: 'meet'; day: number; minute: number; city: string; npc: string }
  | { k: 'quote'; day: number; minute: number; city: string; npc: string; text: L }
  | { k: 'meal'; day: number; minute: number; city: string; venue: string; dish: string }
  | { k: 'note'; day: number; minute: number; city: string; text: L }
  | { k: 'culture'; day: number; minute: number; city: string; id: string }
  | { k: 'sleep'; day: number; minute: number; city: string };

export interface Postcard {
  id: string;
  city: string;
  loc: string;
  photo: string;
  day: number;
  minute: number;
  weather: Weather;
  message: string;
}

export interface Settings {
  lang: Lang;
  style: TravelStyle;
  unlimited: boolean;
  volAmb: number;
  volMusic: number;
  volSfx: number;
  quiet: boolean;
}

export interface SaveData {
  v: 1;
  seed: number;
  started: boolean;
  city: string | null;
  loc: string;
  day: number;
  /** minutes since midnight */
  minute: number;
  walletUsd: number;
  flags: Record<string, true>;
  revealed: string[];
  visits: Record<string, number>;
  cities: { city: string; day: number }[];
  suggested: string[];
  /** cities the player has pencilled in, in order */
  plan: string[];
  npc: Record<string, NpcMemory>;
  weatherOverride: { city: string; day: number; w: Weather } | null;
  eventsSeen: Record<string, number>;
  moves: number;
  lastEventMove: number;
  journal: JournalEntry[];
  postcards: Postcard[];
  favorites: string[];
  notes: string;
  settings: Settings;
}
