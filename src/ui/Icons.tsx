import type { Mode } from '../core/types';

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const PATHS: Record<string, string> = {
  walk: 'M13 4.5a1.2 1.2 0 1 0 0-.01M10 21l2-6-3-3 1-5 3 2 3 1M12 12l3 3 1 6M9 9l-2 3',
  bike: 'M6 17a3.5 3.5 0 1 0 0-.01M18 17a3.5 3.5 0 1 0 0-.01M6 17l4-8h5l3 8M10 9l4 8M9 6h3',
  bus: 'M5 5h14a1 1 0 0 1 1 1v10H4V6a1 1 0 0 1 1-1zM4 11h16M7 16v2M17 16v2M8 14h.01M16 14h.01',
  metro: 'M7 4h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM5 11h14M9 14h.01M15 14h.01M8 17l-2 3M16 17l2 3',
  tram: 'M8 3h8M12 3v3M7 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM5 12h14M8 18l-2 3M16 18l2 3',
  train: 'M8 3h8a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM5 11h14M12 3v8M9 15h.01M15 15h.01M8 18l-2 3M16 18l2 3',
  taxi: 'M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M4 11h16v5H4zM7 16v2M17 16v2M10 3h4v2',
  ferry: 'M3 17c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0M5 14l-1-3h16l-1 3M7 11V7h10v4M12 7V4',
  boat: 'M3 17c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0M5 14l-1-3h16l-1 3M12 11V4l5 5',
  cablecar: 'M3 6l18-3M12 4.5V9M7 9h10a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-7a1 1 0 0 1 1-1zM6 14h12',
  plane: 'M10.5 13.5L3 11l1-2 7 1 4-5c1-1.2 3-.6 2.5 1l-2 6 3 6-2 1-4-5-3 3v3l-1.5.5-1-3.500-3.500-1 .5-1.500h3z',
  sleep: 'M20 14.5A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z',
  wait: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  journal: 'M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6zM6 3v18M10 8h5M10 12h5',
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  close: 'M6 6l12 12M18 6L6 18',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  heart: 'M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z',
  talk: 'M4 5h16v11H9l-5 4z',
  eat: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2 7 0 9v9',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  bed: 'M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.500a1.500 1.500 0 1 0 0-.01',
  sound: 'M4 10v4h3l5 4V6l-5 4zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11',
  mute: 'M4 10v4h3l5 4V6l-5 4zM16 9l5 6M21 9l-5 6',
};

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const d = PATHS[name] ?? PATHS.arrow;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...P}>
      <path d={d} />
    </svg>
  );
}

export function ModeIcon({ mode, size }: { mode: Mode | 'plane' | 'sleep' | 'wait'; size?: number }) {
  return <Icon name={mode} size={size} />;
}
