import { useEffect, useMemo } from 'react';
import { useGame } from '../core/store';
import { useT, MODE_NAMES, SLOT_NAMES, WEATHER_NAMES } from '../core/i18n';
import { check, taxiHome, linksFrom, locOf, locPhoto, money, npcsAt, nowOf, pickBy, usd, venuesAt } from '../core/game';
import { clock, dateOf, duration, hourLabel } from '../core/time';
import { photoKey, preload } from '../core/assets';
import { audio } from '../core/audio';
import { CITY } from '../content/world';
import { Backdrop } from './Backdrop';
import { Icon, ModeIcon } from './Icons';
import { Dialogue } from './Dialogue';
import { Dining } from './Dining';

const INDOOR = new Set(['room', 'cafe', 'restaurant', 'metro', 'train', 'airport']);

export function Scene() {
  const save = useGame((s) => s.save);
  const ui = useGame((s) => s.ui);
  const g = useGame.getState();
  const { t, tr, lang } = useT();
  const city = CITY[save.city!];
  const loc = locOf(city, save.loc) ?? city.locations[0];
  const now = nowOf(save, city);
  const links = useMemo(() => linksFrom(save, city, loc), [save, city, loc]);
  const taxi = useMemo(() => taxiHome(save, city, loc, links), [save, city, loc, links]);
  const people = npcsAt(save, city, loc.id);
  const venues = venuesAt(city, loc.id);
  const hotspots = (loc.hotspots ?? []).filter((h) => check(h.if, save, city));
  const ambience = pickBy(loc.ambience, loc.ambienceBy, now.slot);
  const indoors = INDOOR.has(ambience) || loc.kind === 'lodging';
  const base = locPhoto(loc, now.slot);
  const looking = ui.look?.photo;
  const key = photoKey(city.id, looking ?? base.key);
  const relax = save.settings.style === 'relax';
  const showBudget = !relax && !save.settings.unlimited;
  const busy = !!(ui.dialogue || ui.dining || ui.sequence);

  // sound follows place, hour and weather
  useEffect(() => {
    if (ui.sequence) return;
    audio.setAmbience(ambience, now.weather === 'rain');
    audio.setMusic(ui.dialogue || now.slot === 'night' ? null : city.music);
  }, [ambience, now.weather, now.slot, city.music, ui.sequence, ui.dialogue]);

  // have the neighbours' photographs ready before the player walks there
  useEffect(() => {
    for (const { dest } of links) void preload(photoKey(city.id, locPhoto(dest, now.slot).key));
    for (const h of hotspots) if (h.photo) void preload(photoKey(city.id, h.photo));
  }, [loc.id, now.slot]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
      if (e.key === 'Escape') g.setUI({ look: null, overlay: null, cinematic: false });
      if (e.key === 'c' && !busy) g.setUI({ cinematic: !useGame.getState().ui.cinematic });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [busy]); // eslint-disable-line react-hooks/exhaustive-deps

  const desc = now.weather !== 'clear' && now.weather !== 'cloudy' && loc.descWeather?.[now.weather]
    ? loc.descWeather[now.weather]!
    : pickBy(loc.desc, loc.descBy, now.slot);
  const fav = save.favorites.includes(`${city.id}/${loc.id}`);
  const isLodging = loc.id === city.lodgingLoc;
  const canLeave = loc.kind === 'transit' || loc.id === city.arrivalLoc;

  const tap = () => audio.sfx('tap');
  const hidden = ui.cinematic;

  return (
    <div className={`scene ${hidden ? 'cine' : ''} ${busy ? 'busy' : ''}`} onClick={hidden ? () => g.setUI({ cinematic: false }) : undefined}>
      <Backdrop photoKey={key} slot={now.slot} weather={now.weather} graded={looking ? true : !base.real} fx={loc.fx} indoors={indoors && !looking} label={tr(loc.name)} />
      <div className="scrim" />

      {!hidden && !busy && !ui.event && !ui.look && (
        <div className="hotspots">
          {hotspots.map((h) => (
            <button key={h.id} className="spot" style={{ left: `${h.x}%`, ['--y' as string]: h.y }}
              onClick={() => { tap(); g.setUI({ look: h }); if (h.culture) g.apply([{ t: 'culture', id: h.culture }]); g.apply(h.effects); }}>
              <i /><span>{tr(h.label)}</span>
            </button>
          ))}
          {people.map(({ npc, x, y }) => (
            <button key={npc.id} className="spot person" style={{ left: `${x}%`, ['--y' as string]: y }} onClick={() => { tap(); g.beginTalk(npc.id); }}>
              <i /><span>{tr(npc.name)}</span>
            </button>
          ))}
        </div>
      )}

      {!hidden && (
        <header className="hud">
          <button className="when" onClick={() => { tap(); g.setUI({ overlay: 'time' }); }} title={t('letTimePass')}>
            <b>{clock(save.minute)}</b>
            <span>{tr(SLOT_NAMES[now.slot])} · {tr(WEATHER_NAMES[now.weather])}</span>
            <span className="dim">{dateOf(save.day, lang)} · {lang === 'zh' ? `第${save.day}天` : `Day ${save.day}`}{showBudget ? ` · ${usd(save.walletUsd)}` : ''}</span>
          </button>
          <nav>
            <button onClick={() => { tap(); g.setUI({ overlay: 'map' }); }} aria-label={t('localMap')} title={t('localMap')}><Icon name="map" /></button>
            <button onClick={() => { audio.sfx('page'); g.setUI({ overlay: 'journal' }); }} aria-label={t('journal')} title={t('journal')}><Icon name="journal" /></button>
            <button onClick={() => { tap(); g.setUI({ overlay: 'postcard' }); }} aria-label={t('postcard')} title={t('postcard')}><Icon name="camera" /></button>
            <button onClick={(e) => { e.stopPropagation(); g.setUI({ cinematic: true, look: null }); }} aria-label={t('cinematic')} title={t('cinematic')}><Icon name="eye" /></button>
            <button onClick={() => { tap(); g.setUI({ overlay: 'menu' }); }} aria-label={t('menu')} title={t('menu')}><Icon name="menu" /></button>
          </nav>
        </header>
      )}

      {!hidden && !busy && (
        <footer className="lower" key={`${loc.id}-${ui.look?.id ?? ''}-${ui.event?.def.id ?? ''}-${ui.event?.result ? 'r' : ''}`}>
          {ui.event ? (
            <div className="moment">
              <p className="narr">{tr(ui.event.result ?? ui.event.def.text)}</p>
              <div className="acts">
                {!ui.event.result && ui.event.def.choices?.map((c, i) => (
                  <button key={i} className="act" onClick={() => { tap(); g.chooseEvent(i); }}>{tr(c.label)}</button>
                ))}
                {(ui.event.result || !ui.event.def.choices?.length) && (
                  <button className="act" onClick={() => { tap(); g.closeEvent(); }}>{t('next')}</button>
                )}
              </div>
            </div>
          ) : ui.look ? (
            <div className="moment">
              <div className="eyebrow">{tr(ui.look.label)}</div>
              <p className="narr">{tr(ui.look.text)}</p>
              <div className="acts">
                <button className="act" onClick={() => { tap(); g.setUI({ look: null }); }}>{t('back')}</button>
                {ui.look.photo && <button className="act" onClick={() => g.setUI({ overlay: 'postcard' })}><Icon name="camera" size={15} />{t('postcard')}</button>}
                {ui.look.photo && <button className="act" onClick={(e) => { e.stopPropagation(); g.setUI({ cinematic: true }); }}><Icon name="eye" size={15} />{t('enterView')}</button>}
              </div>
            </div>
          ) : (
            <>
              <div className="eyebrow">{tr(city.name)} · {tr(city.country)}</div>
              <h1>
                {tr(loc.name)}
                <button className={`fav ${fav ? 'on' : ''}`} onClick={() => { tap(); g.toggleFavorite(); }} aria-label={t('favoriteAdd')} title={fav ? t('favorite') : t('favoriteAdd')}><Icon name="heart" size={16} /></button>
              </h1>
              <p className="narr">{tr(desc)}</p>

              {(people.length > 0 || venues.length > 0 || isLodging || canLeave) && (
                <div className="acts here">
                  {people.map(({ npc }) => (
                    <button key={npc.id} className="act person" onClick={() => { tap(); g.beginTalk(npc.id); }}>
                      <Icon name="talk" size={15} />
                      <span>{lang === 'zh' ? `和${tr(npc.name)}聊聊` : `Talk to ${tr(npc.name)}`}{!save.npc[npc.id]?.met && <em>{tr(npc.role)}</em>}</span>
                    </button>
                  ))}
                  {venues.map((v) => (
                    <button key={v.id} className="act" onClick={() => { tap(); g.setUI({ dining: v.id }); }}>
                      <Icon name="eat" size={15} /><span>{lang === 'zh' ? `在${tr(v.name)}坐下` : `Sit down at ${tr(v.name)}`}</span>
                    </button>
                  ))}
                  {isLodging && (
                    <>
                      <button className="act" onClick={() => { tap(); g.setUI({ overlay: 'time' }); }}><Icon name="bed" size={15} /><span>{t('sleep')}</span></button>
                      <button className="act" onClick={() => g.passTime(60, 'wait')}><Icon name="wait" size={15} /><span>{t('rest')}</span></button>
                    </>
                  )}
                  {canLeave && (
                    <button className="act" onClick={() => { tap(); g.setUI({ screen: 'world' }); }}><Icon name="globe" size={15} /><span>{t('leaveCity')}</span></button>
                  )}
                </div>
              )}

              <div className="acts go">
                {links.map(({ link, dest, open }, i) => (
                  <button key={`${link.to}-${link.mode}-${i}`} className={`act path ${open ? '' : 'shut'}`} onClick={() => { if (open) audio.sfx(link.mode === 'walk' ? 'step' : 'tap'); g.go(link); }}>
                    <ModeIcon mode={link.mode} size={15} />
                    <span>
                      {tr(dest.name)}
                      <em>
                        {open ? `${duration(link.minutes, lang)}${link.mode === 'walk' ? '' : ' ' + tr(MODE_NAMES[link.mode])}${link.fare && showBudget ? ' · ' + money(city, link.fare) : ''}`
                          : `${t('closedNow')}${dest.open ? ` · ${hourLabel(dest.open.from)}–${hourLabel(dest.open.to)}` : ''}`}
                      </em>
                    </span>
                    {!save.visits[`${city.id}/${dest.id}`] && open && <i className="new" />}
                  </button>
                ))}
                {taxi && (
                  <button className="act path" onClick={() => { tap(); g.go(taxi); }}>
                    <ModeIcon mode="taxi" size={15} />
                    <span>
                      {lang === 'zh' ? `打车回${tr(locOf(city, city.lodgingLoc)!.name)}` : `Taxi back to ${tr(locOf(city, city.lodgingLoc)!.name)}`}
                      <em>{duration(taxi.minutes, lang)}{showBudget ? ` · ${money(city, taxi.fare!)}` : ''}</em>
                    </span>
                  </button>
                )}
              </div>
            </>
          )}
        </footer>
      )}

      {hidden && <div className="cine-hint">{t('cinematicHint')}</div>}
      {ui.dialogue && <Dialogue key={ui.dialogue} npcId={ui.dialogue} />}
      {ui.dining && <Dining key={ui.dining} venueId={ui.dining} />}

      {ui.transit && (
        <div className={`veil ${ui.transit.mode}`}>
          <div>
            <ModeIcon mode={ui.transit.mode} size={22} />
            <p>
              {ui.transit.mode === 'sleep' ? t('nightPasses') : ui.transit.mode === 'wait' ? t('timePasses') : tr(ui.transit.to)}
            </p>
            {ui.transit.mode !== 'sleep' && ui.transit.mode !== 'wait' && (
              <span>{duration(ui.transit.minutes, lang)} {tr(MODE_NAMES[ui.transit.mode])}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
