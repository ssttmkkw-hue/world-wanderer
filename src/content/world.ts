import type { AmbienceId, CityDef, L } from '../core/types';
import kyoto from './cities/kyoto';
import paris from './cities/paris';
import lauterbrunnen from './cities/lauterbrunnen';
import istanbul from './cities/istanbul';
import bangkok from './cities/bangkok';
import reykjavik from './cities/reykjavik';

/** To add a destination: write its module and add it to this list. */
export const CITIES: CityDef[] = [kyoto, paris, lauterbrunnen, istanbul, bangkok, reykjavik];
export const CITY: Record<string, CityDef> = Object.fromEntries(CITIES.map((c) => [c.id, c]));

export interface SeqFrame {
  /** full photo key */
  photo?: string;
  caption: L;
  ambience: AmbienceId;
  seconds?: number;
  /** draw the route on the world map instead of a photograph */
  route?: { from: string | null; to: string };
}

export interface TravelOption {
  mode: 'plane' | 'train';
  minutes: number;
  usd: number;
  km: number;
}

/** Surface routes worth taking for their own sake. */
const RAIL: { a: string; b: string; minutes: number; usd: number }[] = [
  { a: 'paris', b: 'lauterbrunnen', minutes: 345, usd: 135 },
];

export function distanceKm(a: CityDef, b: CityDef): number {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export function travelOptions(from: CityDef | null, to: CityDef): TravelOption[] {
  // The first flight of the journey is long-haul from home.
  const km = from ? distanceKm(from, to) : 6500;
  const air: TravelOption = {
    mode: 'plane',
    km,
    // door to door: check-in, the flight itself, and immigration
    minutes: Math.round((km / 820) * 60 + 150),
    usd: Math.round((70 + km * 0.075) / 5) * 5,
  };
  const rail = from && RAIL.find((r) => (r.a === from.id && r.b === to.id) || (r.b === from.id && r.a === to.id));
  return rail ? [{ mode: 'train', km, minutes: rail.minutes, usd: rail.usd }, air] : [air];
}

export function nearby(from: CityDef): CityDef[] {
  return CITIES.filter((c) => c.id !== from.id).sort((a, b) => distanceKm(from, a) - distanceKm(from, b));
}

/** Photographs shared by every journey. Hints feed the asset pipeline. */
export const WORLD_PHOTOS: Record<string, string> = {
  'departures': 'Airport departure hall with a large flight information board, travellers with luggage, landscape',
  'gate': 'Passenger jet parked at an airport gate seen through terminal windows at dawn or dusk',
  'window': 'View from an airplane window over the wing, above white clouds, blue sky',
  'window-dusk': 'View from an airplane window over the wing at sunset, orange horizon above clouds',
  'window-night': 'City lights at night seen from an airplane window',
  'tgv': 'TGV Lyria high speed train at the platform in Paris Gare de Lyon',
  'train-window': 'View from a train window of Lake Thun or Swiss countryside with mountains',
  'title': 'Winding road or railway through a wide landscape at golden hour, cinematic, landscape',
};

export function travelSequence(from: CityDef | null, to: CityDef, opt: TravelOption): SeqFrame[] {
  const arrival: SeqFrame[] = (to.rides.find((r) => r.id === to.arrivalRide)?.frames ?? []).map((f) => ({
    ...f, photo: `${to.id}/${f.photo}`,
  }));
  if (opt.mode === 'train') {
    return [
      { photo: 'world/tgv', ambience: 'station', caption: { en: 'The departure board flips. Your train is the long grey one at the far platform.', zh: '发车牌翻动。你的车是最远那个站台上那列长长的灰色列车。' } },
      { route: { from: from?.id ?? null, to: to.id }, ambience: 'train', caption: { en: `${from?.name.en ?? ''} to ${to.name.en}, by rail. Fields first, then hills, then something much bigger than hills.`, zh: `从${from?.name.zh ?? ''}到${to.name.zh}，坐火车。先是田野，再是丘陵，然后是比丘陵大得多的东西。` } },
      { photo: 'world/train-window', ambience: 'train', caption: { en: 'Somewhere after the border the lake appears beside the track, the colour of a glass bottle.', zh: '过了边境不知多久，湖出现在铁轨旁，是玻璃瓶的那种颜色。' } },
      ...(to.id === 'lauterbrunnen' ? arrival.slice(-1) : arrival.slice(-1)),
    ];
  }
  const long = opt.km > 4500;
  return [
    { photo: 'world/departures', ambience: 'airport', caption: from
      ? { en: `Leaving ${from.name.en}. You check the board twice, the way everyone does.`, zh: `离开${from.name.zh}。你把航班信息牌看了两遍，谁都会这样。` }
      : { en: 'A passport, one bag, and a boarding pass with a city’s name on it.', zh: '一本护照，一只包，一张印着城市名字的登机牌。' } },
    { photo: 'world/gate', ambience: 'airport', caption: { en: 'Boarding. The aircraft waits at the glass like something patient.', zh: '开始登机。飞机停在玻璃窗外，很有耐心的样子。' } },
    { route: { from: from?.id ?? null, to: to.id }, ambience: 'plane', caption: { en: `${Math.round(opt.km / 10) * 10} km to ${to.name.en}.`, zh: `距${to.name.zh} ${Math.round(opt.km / 10) * 10} 公里。` } },
    { photo: long ? 'world/window-dusk' : 'world/window', ambience: 'plane', caption: long
      ? { en: 'Hours pass. The light outside goes amber, and someone a few rows ahead opens their blind to look.', zh: '几个小时过去。窗外的光变成琥珀色，前面几排有人拉开遮光板往外看。' }
      : { en: 'Above the cloud it is always a clear day.', zh: '云层之上永远是晴天。' } },
    ...arrival,
  ];
}
