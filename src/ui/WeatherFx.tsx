import { useEffect, useRef } from 'react';
import type { Fx, Weather } from '../core/types';

type Kind = 'rain' | 'snow' | 'petals' | 'leaves';
interface P { x: number; y: number; vx: number; vy: number; s: number; r: number; vr: number; a: number }

/** Canvas particles (rain, snow, petals, leaves) plus CSS layers for mist, light and aurora. */
export function WeatherFx({ weather, fx, indoors, dark }: { weather: Weather; fx: Fx[]; indoors: boolean; dark: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const kinds: Kind[] = [];
  if (!indoors && weather === 'rain') kinds.push('rain');
  if (!indoors && weather === 'snow') kinds.push('snow');
  if (weather !== 'rain' && weather !== 'snow') {
    if (fx.includes('petals')) kinds.push('petals');
    if (fx.includes('leaves')) kinds.push('leaves');
  }
  const sig = kinds.join(',');

  useEffect(() => {
    const cv = ref.current;
    if (!cv || !sig) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0, raf = 0, last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const sets = sig.split(',').map((kind) => {
      const k = kind as Kind;
      const n = Math.round((k === 'rain' ? 190 : k === 'snow' ? 120 : 22) * Math.min(1.4, (w * h) / 900000 + 0.4));
      const make = (init: boolean): P => {
        const depth = 0.4 + Math.random() * 0.6;
        if (k === 'rain') return { x: Math.random() * (w + 200) - 100, y: init ? Math.random() * h : -40, vx: -90 * depth, vy: (900 + Math.random() * 500) * depth, s: depth, r: 0, vr: 0, a: 0.12 + depth * 0.22 };
        if (k === 'snow') return { x: Math.random() * w, y: init ? Math.random() * h : -10, vx: (Math.random() - 0.5) * 30, vy: (30 + Math.random() * 50) * depth, s: 1 + depth * 2.4, r: Math.random() * 6.28, vr: 0.5 + Math.random(), a: 0.4 + depth * 0.5 };
        return { x: init ? Math.random() * w : -20 - Math.random() * 100, y: Math.random() * h * 0.9 - (init ? 0 : h * 0.2), vx: 25 + Math.random() * 45, vy: 18 + Math.random() * 30, s: 3 + depth * 5, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 3, a: 0.55 + depth * 0.4 };
      };
      return { k, make, ps: Array.from({ length: n }, () => make(true)) };
    });
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const set of sets) {
        for (let i = 0; i < set.ps.length; i++) {
          const p = set.ps[i];
          p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
          if (set.k === 'snow' || set.k === 'petals' || set.k === 'leaves') p.x += Math.sin(p.r) * 14 * dt;
          if (p.y > h + 30 || p.x > w + 120 || p.x < -140) { set.ps[i] = set.make(false); continue; }
          if (set.k === 'rain') {
            ctx.strokeStyle = `rgba(220,230,245,${p.a})`;
            ctx.lineWidth = p.s * 1.1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.vx * 0.022, p.y + p.vy * 0.022); ctx.stroke();
          } else if (set.k === 'snow') {
            ctx.fillStyle = `rgba(255,255,255,${p.a})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 6.28); ctx.fill();
          } else {
            ctx.save();
            ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, 0.45 + 0.5 * Math.abs(Math.sin(p.r * 1.3)));
            ctx.fillStyle = set.k === 'petals' ? `rgba(255,${214 + ((i * 7) % 30)},${226 + ((i * 5) % 24)},${p.a})` : `rgba(${196 + ((i * 11) % 50)},${120 + ((i * 7) % 60)},48,${p.a})`;
            ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.62, 0, 0, 6.28); ctx.fill();
            ctx.restore();
          }
        }
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, [sig]);

  const mist = weather === 'fog' || fx.includes('mist') || fx.includes('spray');
  return (
    <div className="fx" aria-hidden="true">
      {fx.includes('aurora') && dark && weather !== 'rain' && weather !== 'snow' && weather !== 'fog' && <div className="fx-aurora" />}
      {fx.includes('sunrays') && !dark && weather === 'clear' && <div className="fx-rays" />}
      {mist && <div className={`fx-mist ${weather === 'fog' ? 'heavy' : ''}`}><i /><i /></div>}
      {fx.includes('steam') && <div className="fx-steam"><i /><i /><i /></div>}
      {sig && <canvas ref={ref} className="fx-canvas" />}
    </div>
  );
}
