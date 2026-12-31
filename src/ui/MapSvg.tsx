import { useMemo } from 'react';
import { geoGraticule10, geoInterpolate, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import land110 from 'world-atlas/land-110m.json';
import { CITIES, CITY } from '../content/world';

const W = 1000;
const H = 520;

// One projection for every map in the game, framed on the region the cities span.
const projection = geoNaturalEarth1().rotate([-58, 0]).fitExtent([[70, 60], [W - 70, H - 50]], {
  type: 'MultiPoint',
  coordinates: [[-24, 66], [140, 66], [-24, 10], [140, 10]],
});
const path = geoPath(projection);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const LAND = path(feature(land110 as any, (land110 as any).objects.land) as any) ?? '';
const GRAT = path(geoGraticule10()) ?? '';

export function project(lon: number, lat: number): [number, number] {
  return projection([lon, lat]) ?? [0, 0];
}

function arc(a: [number, number], b: [number, number]): string {
  const f = geoInterpolate(a, b);
  const pts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const p = projection(f(i / 48));
    if (p) pts.push(`${p[0].toFixed(1)},${p[1].toFixed(1)}`);
  }
  return 'M' + pts.join('L');
}

export interface Marker { id: string; label: string; state: 'here' | 'visited' | 'suggested' | 'new'; planned?: boolean }

/** The lightweight 2D world map: an SVG of land outlines, a graticule, cities and routes. */
export function MapSvg(props: {
  markers: Marker[]; selected?: string | null; from?: string | null; routeTo?: string | null; trail?: string[]; plan?: string[];
  animate?: boolean; onPick?: (id: string) => void;
}) {
  const { markers, selected, from, routeTo, trail = [], plan = [] } = props;
  const pos = useMemo(() => Object.fromEntries(CITIES.map((c) => [c.id, project(c.lon, c.lat)])), []);
  const ll = (id: string): [number, number] => [CITY[id].lon, CITY[id].lat];
  const trailPaths = trail.slice(1).map((id, i) => arc(ll(trail[i]), ll(id)));
  const planStops = from ? [from, ...plan] : plan;
  const planPaths = planStops.slice(1).map((id, i) => arc(ll(planStops[i]), ll(id)));
  const route = routeTo ? (from && from !== routeTo ? arc(ll(from), ll(routeTo)) : null) : null;

  return (
    <svg className="worldsvg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="World map">
      <path className="grat" d={GRAT} />
      <path className="land" d={LAND} />
      {trailPaths.map((d, i) => <path key={`t${i}`} className="trail" d={d} />)}
      {planPaths.map((d, i) => <path key={`p${i}`} className="planline" d={d} />)}
      {route && <path className={`route ${props.animate ? 'draw' : ''}`} d={route} pathLength={1} />}
      {markers.map((m) => {
        const [x, y] = pos[m.id];
        const crowded = markers.some((o) => { if (o.id === m.id) return false; const [ox, oy] = pos[o.id]; return ox > x && ox - x < 150 && Math.abs(oy - y) < 24; });
        const left = x > W * 0.72 || crowded;
        return (
          <g key={m.id} className={`city ${m.state} ${selected === m.id ? 'sel' : ''} ${routeTo === m.id ? 'dest' : ''}`}
            transform={`translate(${x},${y})`} onClick={props.onPick ? () => props.onPick!(m.id) : undefined}
            tabIndex={props.onPick ? 0 : undefined} role={props.onPick ? 'button' : undefined}
            onKeyDown={(e) => { if (e.key === 'Enter' && props.onPick) props.onPick(m.id); }}>
            <circle className="hit" r="26" />
            <circle className="halo" r="11" />
            <circle className="dot" r="4.200" />
            {m.planned && <circle className="ring" r="8" />}
            <text x={left ? -14 : 14} y="5" textAnchor={left ? 'end' : 'start'}>{m.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
