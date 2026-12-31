import type { CityDef, SaveData, Weather } from './types';
import { hash } from './rng';

/** One weather per city per day, decided by the journey seed. */
export function weatherFor(save: Pick<SaveData, 'seed' | 'weatherOverride'>, city: CityDef, day: number): Weather {
  const o = save.weatherOverride;
  if (o && o.city === city.id && o.day === day) return o.w;
  // The first day anywhere is kind: arrive in good light.
  const r = hash(save.seed, city.id, day, 'wx');
  const c = city.climate;
  let acc = c.rain;
  if (r < acc) return 'rain';
  acc += c.snow; if (r < acc) return 'snow';
  acc += c.fog; if (r < acc) return 'fog';
  acc += c.cloudy; if (r < acc) return 'cloudy';
  return 'clear';
}
