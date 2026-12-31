import { useEffect, useRef, useState } from 'react';
import type { Fx, Slot, Weather } from '../core/types';
import { photo, preload } from '../core/assets';
import { hash } from '../core/rng';
import { WeatherFx } from './WeatherFx';

interface Layer { key: string; id: number }

/**
 * The photograph. Two stacked layers crossfade when the key changes; each
 * drifts slowly (Ken Burns), and the whole plate shifts a few pixels with the
 * pointer for a sense of depth. Colour grading follows time and weather unless
 * the photo is already a real night/sunset photograph.
 */
export function Backdrop(props: {
  photoKey: string; slot: Slot; weather: Weather; graded: boolean; fx?: Fx[]; indoors?: boolean; label?: string; still?: boolean;
}) {
  const { photoKey, slot, weather, graded, fx = [], indoors = false, label } = props;
  const [layers, setLayers] = useState<Layer[]>([{ key: photoKey, id: 0 }]);
  const n = useRef(0);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let live = true;
    preload(photoKey).then(() => {
      if (!live) return;
      setLayers((cur) => (cur[cur.length - 1].key === photoKey ? cur : [...cur.slice(-1), { key: photoKey, id: ++n.current }]));
    });
    return () => { live = false; };
  }, [photoKey]);

  // drop the old layer once the new one has faded in
  useEffect(() => {
    if (layers.length < 2) return;
    const t = setTimeout(() => setLayers((cur) => cur.slice(-1)), 1700);
    return () => clearTimeout(t);
  }, [layers]);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !window.matchMedia?.('(hover: hover)').matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--px', `${((e.clientX / window.innerWidth) - 0.5) * -14}px`);
        el.style.setProperty('--py', `${((e.clientY / window.innerHeight) - 0.5) * -9}px`);
      });
    };
    window.addEventListener('pointermove', move);
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  const dark = slot === 'evening' || slot === 'night';
  return (
    <div className="backdrop" data-slot={graded ? slot : 'none'} data-weather={weather} data-indoors={indoors}>
      <div className="plate" ref={wrap}>
        {layers.map((l) => {
          const p = photo(l.key);
          const kb = Math.floor(hash(l.key) * 4);
          return p ? (
            <img key={l.id} className={`photo kb${kb} ${props.still ? 'still' : ''}`} src={p.src} alt="" style={{ objectPosition: p.pos }} draggable={false} />
          ) : (
            <div key={l.id} className="photo missing"><span>{label}</span></div>
          );
        })}
      </div>
      <div className="grade" />
      <WeatherFx weather={weather} fx={fx} indoors={indoors} dark={dark} />
      <div className="vignette" />
    </div>
  );
}
