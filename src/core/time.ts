import type { Lang, Slot } from './types';

/** Slot boundaries in minutes since midnight. */
export function slotOf(minute: number): Slot {
  const m = ((minute % 1440) + 1440) % 1440;
  if (m < 300) return 'night';
  if (m < 450) return 'dawn';
  if (m < 720) return 'morning';
  if (m < 1020) return 'afternoon';
  if (m < 1140) return 'sunset';
  if (m < 1320) return 'evening';
  return 'night';
}

export const SLOT_START: Record<Slot, number> = {
  dawn: 300, morning: 450, afternoon: 720, sunset: 1020, evening: 1140, night: 1320,
};
export const SLOT_ORDER: Slot[] = ['dawn', 'morning', 'afternoon', 'sunset', 'evening', 'night'];

export function clock(minute: number): string {
  const m = ((Math.round(minute) % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}

/** The journey begins on 3 April. */
const START = Date.UTC(2026, 3, 3);
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEK_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WEEK_ZH = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

export function dateOf(day: number, lang: Lang, withWeekday = false): string {
  const d = new Date(START + (day - 1) * 86400000);
  if (lang === 'zh') {
    return `${d.getUTCMonth() + 1}月${d.getUTCDate()}日${withWeekday ? ' ' + WEEK_ZH[d.getUTCDay()] : ''}`;
  }
  return `${withWeekday ? WEEK_EN[d.getUTCDay()] + ', ' : ''}${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

export function duration(minutes: number, lang: Lang): string {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (lang === 'zh') return h ? (m ? `${h}小时${m}分` : `${h}小时`) : `${m}分钟`;
  return h ? (m ? `${h} h ${m} min` : `${h} h`) : `${m} min`;
}

/** Is decimal-hour window open at this minute? Handles windows that pass midnight. */
export function isOpen(open: { from: number; to: number } | undefined, minute: number): boolean {
  if (!open) return true;
  const h = (((minute % 1440) + 1440) % 1440) / 60;
  return open.from <= open.to ? h >= open.from && h < open.to : h >= open.from || h < open.to;
}

export function hourLabel(h: number): string {
  return clock(Math.round(h * 60));
}
