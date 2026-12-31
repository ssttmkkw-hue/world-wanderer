import manifest from '../content/photos.json';

/**
 * Asset management. `photos.json` is the attribution manifest written by
 * scripts/fetch-photos.mjs: one record per photo key, with source and licence.
 * A key with no record falls back to a painted sky, so the game never breaks.
 */
export interface PhotoRecord {
  file: string;
  small?: string;
  title: string;
  author: string;
  license: string;
  licenseUrl?: string;
  source: string;
  /** CSS object-position, when the subject is off-centre */
  pos?: string;
}

export const PHOTOS = manifest as unknown as Record<string, PhotoRecord>;

const BASE = './assets/photos/';

export function photoKey(cityId: string, key: string): string {
  return key.includes('/') ? key : `${cityId}/${key}`;
}

export function photo(fullKey: string): { src: string; pos: string; rec: PhotoRecord } | null {
  const rec = PHOTOS[fullKey];
  if (!rec) return null;
  const small = typeof window !== 'undefined' && Math.max(window.innerWidth, window.innerHeight) * Math.min(window.devicePixelRatio || 1, 2) <= 1000;
  return { src: BASE + (small && rec.small ? rec.small : rec.file), pos: rec.pos ?? '50% 50%', rec };
}

const loaded = new Map<string, Promise<void>>();
export function preload(fullKey: string): Promise<void> {
  const p = photo(fullKey);
  if (!p) return Promise.resolve();
  let pr = loaded.get(p.src);
  if (!pr) {
    pr = new Promise<void>((res) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => res();
      img.onerror = () => res();
      img.src = p.src;
    });
    loaded.set(p.src, pr);
  }
  return pr;
}
