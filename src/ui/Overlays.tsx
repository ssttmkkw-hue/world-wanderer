import { useState } from 'react';
import { useGame } from '../core/store';
import { useT, MODE_NAMES, SLOT_NAMES, STYLE_NAMES, WEATHER_NAMES } from '../core/i18n';
import { isRevealed, linksFrom, locOf, locPhoto, money, nowOf } from '../core/game';
import { clock, dateOf, duration, SLOT_ORDER, SLOT_START, slotOf } from '../core/time';
import { PHOTOS, photo, photoKey } from '../core/assets';
import { CITY } from '../content/world';
import { audio } from '../core/audio';
import { PROVIDERS } from '../core/dialogue';
import { Icon } from './Icons';
import type { TravelStyle } from '../core/types';

function Sheet({ title, children, wide, onClose, paper }: { title: string; children: React.ReactNode; wide?: boolean; onClose?: () => void; paper?: boolean }) {
  const g = useGame.getState();
  const close = onClose ?? (() => g.setUI({ overlay: null }));
  const { t } = useT();
  return (
    <div className="sheet-wrap" onClick={close}>
      <section className={`sheet ${wide ? 'wide' : ''} ${paper ? 'paper' : ''}`} role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <header><h2>{title}</h2><button onClick={close} aria-label={t('close')}><Icon name="close" /></button></header>
        <div className="sheet-body">{children}</div>
      </section>
    </div>
  );
}

/** Waiting, resting and sleeping. */
export function TimeSheet() {
  const save = useGame((s) => s.save);
  const g = useGame.getState();
  const { t, tr, lang } = useT();
  const city = CITY[save.city!];
  const slot = slotOf(save.minute);
  const nextSlot = SLOT_ORDER[(SLOT_ORDER.indexOf(slot) + 1) % 6];
  let until = SLOT_START[nextSlot] - save.minute;
  if (until <= 0) until += 1440;
  const atLodging = save.loc === city.lodgingLoc;
  const free = save.settings.unlimited || save.settings.style === 'relax';
  return (
    <Sheet title={atLodging ? t('sleepTitle') : t('letTimePass')}>
      <p className="lead">{clock(save.minute)} · {tr(SLOT_NAMES[slot])} · {dateOf(save.day, lang, true)}</p>
      <div className="choices">
        {atLodging && (
          <>
            <button onClick={() => g.sleep(330)}>{t('wakeDawn')}</button>
            <button onClick={() => g.sleep(480)}>{t('wakeMorning')}</button>
            <button onClick={() => g.sleep(630)}>{t('wakeLate')}</button>
            {!free && <p className="fine">{money(city, city.lodgingRate)} {t('perNight')}</p>}
            <hr />
          </>
        )}
        <button onClick={() => g.passTime(30, 'wait')}>{t('wait30')}</button>
        <button onClick={() => g.passTime(60, 'wait')}>{t('wait60')}</button>
        <button onClick={() => g.passTime(until, 'wait')}>{t('waitUntil')} {lang === 'zh' ? '' : tr(SLOT_NAMES[nextSlot]).toLowerCase()}{lang === 'zh' ? tr(SLOT_NAMES[nextSlot]) : ''} · {clock(SLOT_START[nextSlot])}</button>
      </div>
    </Sheet>
  );
}

/** Keeping a moment: a postcard with an optional message. */
export function PostcardSheet() {
  const save = useGame((s) => s.save);
  const look = useGame((s) => s.ui.look);
  const g = useGame.getState();
  const { t, tr, lang } = useT();
  const [msg, setMsg] = useState('');
  const city = CITY[save.city!];
  const loc = locOf(city, save.loc)!;
  const now = nowOf(save, city);
  const key = photoKey(city.id, look?.photo ?? locPhoto(loc, now.slot).key);
  const p = photo(key);
  return (
    <Sheet title={t('postcardTitle')} paper>
      <figure className="postcard big">
        {p ? <img src={p.src} alt="" style={{ objectPosition: p.pos }} /> : <div className="noimg" />}
        <figcaption>
          <b>{tr(loc.name)}</b>
          <span>{tr(city.name)} · {dateOf(save.day, lang)} · {tr(SLOT_NAMES[now.slot])}</span>
        </figcaption>
      </figure>
      <textarea id="postcard-message" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={t('postcardPlaceholder')} maxLength={280} rows={3} />
      <button className="primary" onClick={() => { audio.sfx('shutter'); g.savePostcard(msg, key); g.setUI({ overlay: null }); g.toast({ en: 'The postcard is in your journal.', zh: '明信片已收进手帐。' }); }}>
        <Icon name="camera" size={16} /> {t('postcardSave')}
      </button>
    </Sheet>
  );
}

/** The local map: a sketch of the places you know and the ways between them. */
export function LocalMap() {
  const save = useGame((s) => s.save);
  const g = useGame.getState();
  const { t, tr, lang } = useT();
  const city = CITY[save.city!];
  const here = locOf(city, save.loc)!;
  const locs = city.locations.filter((l) => isRevealed(save, city, l));
  const ids = new Set(locs.map((l) => l.id));
  const reach = new Map(linksFrom(save, city, here).map((r) => [r.dest.id, r]));
  const xs = locs.map((l) => l.map.x), ys = locs.map((l) => l.map.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  // Spread the sketch to fill the sheet, then nudge places apart so their names stay readable.
  const pts = new Map(locs.map((l) => [l.id, {
    x: 70 + ((l.map.x - minX) / Math.max(1, maxX - minX)) * 660,
    y: 50 + ((l.map.y - minY) / Math.max(1, maxY - minY)) * 390,
  }]));
  for (let it = 0; it < 60; it++) {
    for (const a of pts.values()) for (const b of pts.values()) {
      if (a === b) continue;
      const dx = (b.x - a.x) / 2.4, dy = b.y - a.y; // names are wide, so keep more room sideways
      const d = Math.hypot(dx, dy) || 1;
      if (d < 78) { const push = (78 - d) / 2 / d; a.x -= dx * push * 2.4; a.y -= dy * push; b.x += dx * push * 2.4; b.y += dy * push; }
    }
    for (const a of pts.values()) { a.x = Math.min(730, Math.max(70, a.x)); a.y = Math.min(450, Math.max(40, a.y)); }
  }
  const seen = new Set<string>();
  const edges: { a: string; b: string; mode: string }[] = [];
  for (const l of locs) for (const k of l.links) {
    const id = [l.id, k.to].sort().join('|');
    if (ids.has(k.to) && !seen.has(id)) { seen.add(id); edges.push({ a: l.id, b: k.to, mode: k.mode }); }
  }
  const at = (id: string) => pts.get(id)!;
  return (
    <Sheet title={`${tr(city.name)} · ${t('localMap')}`} wide paper>
      <div className="localmap">
        <svg viewBox="0 0 800 500" role="img" aria-label={t('localMap')}>
          {edges.map((e) => (
            <line key={e.a + e.b} className={`edge ${e.mode === 'walk' ? '' : 'ride'}`} x1={at(e.a).x} y1={at(e.a).y} x2={at(e.b).x} y2={at(e.b).y} />
          ))}
          {locs.map((l) => {
            const r = reach.get(l.id);
            const visited = !!save.visits[`${city.id}/${l.id}`];
            const { x: cx, y: cy } = at(l.id);
            // write the name on the side with fewer neighbours
            const crowd = (dir: number) => [...pts.values()].filter((o) => Math.abs(o.x - cx) < 150 && (o.y - cy) * dir > 4 && (o.y - cy) * dir < 60).length;
            const up = cy > 420 || (cy > 80 && crowd(1) > crowd(-1));
            const cls = `node ${l.id === here.id ? 'here' : ''} ${r ? 'reach' : ''} ${visited ? 'visited' : ''} ${save.favorites.includes(`${city.id}/${l.id}`) ? 'fav' : ''}`;
            return (
              <g key={l.id} className={cls} transform={`translate(${cx},${cy})`} tabIndex={r ? 0 : undefined} role={r ? 'button' : undefined}
                onClick={r ? () => { g.setUI({ overlay: null }); audio.sfx('step'); g.go(r.link); } : undefined}
                onKeyDown={(e) => { if (r && e.key === 'Enter') { g.setUI({ overlay: null }); g.go(r.link); } }}>
                <circle className="hit" r="24" />
                <circle className="dot" r={l.id === here.id ? 8 : 6} />
                <text y={up ? -14 : 22} textAnchor={cx < 130 ? 'start' : cx > 670 ? 'end' : 'middle'}>{tr(l.name)}</text>
                {r && <text className="sub" y={up ? -30 : 37} textAnchor={cx < 130 ? 'start' : cx > 670 ? 'end' : 'middle'}>{duration(r.link.minutes, lang)} {tr(MODE_NAMES[r.link.mode])}</text>}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="fine">{lang === 'zh' ? '实线是步行路线，虚线是车船。点一下相邻的地点即可前往。' : 'Solid lines are walks; dashed lines are rides. Tap a neighbouring place to go there.'}</p>
    </Sheet>
  );
}

/** Menu: language, travel style, budget, sound, credits. */
export function MenuSheet() {
  const save = useGame((s) => s.save);
  const g = useGame.getState();
  const { t, tr } = useT();
  const s = save.settings;
  const [confirm, setConfirm] = useState(false);
  const slider = (id: string, label: string, key: 'volAmb' | 'volMusic' | 'volSfx') => (
    <label className="slider" htmlFor={id}>
      <span>{label}</span>
      <input id={id} type="range" min="0" max="1" step="0.05" value={s[key]} onChange={(e) => g.setSettings({ [key]: Number(e.target.value) })} />
    </label>
  );
  return (
    <Sheet title={t('menu')}>
      <div className="menu">
        <h3>{t('language')}</h3>
        <div className="seg">
          <button className={s.lang === 'en' ? 'on' : ''} onClick={() => g.setSettings({ lang: 'en' })}>English</button>
          <button className={s.lang === 'zh' ? 'on' : ''} onClick={() => g.setSettings({ lang: 'zh' })}>简体中文</button>
        </div>
        <h3>{t('style')}</h3>
        <div className="styles">
          {(Object.keys(STYLE_NAMES) as TravelStyle[]).map((k) => (
            <button key={k} className={s.style === k ? 'on' : ''} onClick={() => g.setSettings({ style: k })}>
              <b>{tr(STYLE_NAMES[k].name)}</b><span>{tr(STYLE_NAMES[k].note)}</span>
            </button>
          ))}
        </div>
        <label className="check" htmlFor="unlimited">
          <input id="unlimited" type="checkbox" checked={s.unlimited} onChange={(e) => g.setSettings({ unlimited: e.target.checked })} />
          <span><b>{t('unlimited')}</b><small>{t('unlimitedNote')}</small></span>
        </label>
        <h3>{t('sound')}</h3>
        {slider('vol-amb', t('volAmb'), 'volAmb')}
        {slider('vol-music', t('volMusic'), 'volMusic')}
        {slider('vol-sfx', t('volSfx'), 'volSfx')}
        <label className="check" htmlFor="quiet">
          <input id="quiet" type="checkbox" checked={s.quiet} onChange={(e) => g.setSettings({ quiet: e.target.checked })} />
          <span><b>{t('quiet')}</b></span>
        </label>
        <p className="fine">{t('audioNote')}</p>
        <p className="fine">{t('aiNote')} ({Object.values(PROVIDERS).map((p) => `${p.id}: ${p.enabled ? 'on' : 'off'}`).join(' · ')})</p>
        <p className="fine">{t('savedLocally')}</p>
        <div className="menu-links">
          {save.city && <button onClick={() => g.setUI({ overlay: null, screen: 'world' })}><Icon name="globe" size={16} />{t('toWorld')}</button>}
          <button onClick={() => g.setUI({ overlay: 'credits' })}><Icon name="camera" size={16} />{t('credits')}</button>
          <button onClick={() => g.setUI({ overlay: null, screen: 'title' })}>{t('toTitle')}</button>
          {!confirm ? <button onClick={() => setConfirm(true)}>{t('startOver')}</button>
            : <button className="warn" onClick={() => g.resetJourney()}>{t('startOverWarn')} →</button>}
        </div>
      </div>
    </Sheet>
  );
}

export function CreditsSheet() {
  const { t } = useT();
  const g = useGame.getState();
  const keys = Object.keys(PHOTOS).sort();
  return (
    <Sheet title={t('credits')} wide onClose={() => g.setUI({ overlay: g.save.started ? 'menu' : null })}>
      <p className="fine">{t('creditsNote')}</p>
      <ul className="credits">
        {keys.map((k) => {
          const r = PHOTOS[k];
          return (
            <li key={k}>
              <a href={r.source} target="_blank" rel="noreferrer">{r.title}</a>
              <span>{r.author} · {r.license}</span>
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
}

export function Toast() {
  const toast = useGame((s) => s.ui.toast);
  const { tr } = useT();
  if (!toast) return null;
  return <div className="toast" key={toast.n} role="status">{tr(toast.text)}</div>;
}

export { Sheet, WEATHER_NAMES };
