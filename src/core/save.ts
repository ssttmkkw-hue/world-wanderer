import type { SaveData, Settings } from './types';

const KEY = 'world-wanderer.save.v1';

export function defaultSettings(): Settings {
  const zh = typeof navigator !== 'undefined' && /^zh/i.test(navigator.language || '');
  return { lang: zh ? 'zh' : 'en', style: 'free', unlimited: false, volAmb: 0.7, volMusic: 0.35, volSfx: 0.6, quiet: false };
}

export function freshSave(settings: Settings = defaultSettings()): SaveData {
  return {
    v: 1, seed: Math.floor(Math.random() * 1e9), started: false,
    city: null, loc: '', day: 1, minute: 9 * 60, walletUsd: 4000,
    flags: {}, revealed: [], visits: {}, cities: [], suggested: [], plan: [],
    npc: {}, weatherOverride: null, eventsSeen: {}, moves: 0, lastEventMove: 0,
    journal: [], postcards: [], favorites: [], notes: '', settings,
  };
}

/** Storage can be missing or blocked (private mode, sandboxed frames); the game still runs. */
export function loadSave(): SaveData | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as SaveData;
    if (data?.v !== 1) return null;
    return { ...freshSave(), ...data, settings: { ...defaultSettings(), ...data.settings } };
  } catch {
    return null;
  }
}

let timer: ReturnType<typeof setTimeout> | undefined;
export function writeSave(data: SaveData): void {
  clearTimeout(timer);
  timer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage unavailable */ }
  }, 250);
}

export function clearSave(): void {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
