import { useEffect, useState } from 'react';
import { useGame } from '../core/store';
import { useT, MODE_NAMES } from '../core/i18n';
import { CITIES, CITY, distanceKm, nearby, travelOptions, type TravelOption } from '../content/world';
import { duration } from '../core/time';
import { usd } from '../core/game';
import { photo, photoKey } from '../core/assets';
import { audio } from '../core/audio';
import { MapSvg, type Marker } from './MapSvg';
import { Icon, ModeIcon } from './Icons';

function cover(cityId: string): string | null {
  const c = CITY[cityId];
  const pick = c.locations.find((l) => l.kind === 'landmark') ?? c.locations.find((l) => l.kind === 'view') ?? c.locations[0];
  return photo(photoKey(cityId, pick.photo))?.src ?? null;
}

/** Choosing where to go: the world, the distance, the fare, and who told you about it. */
export function WorldMap() {
  const save = useGame((s) => s.save);
  const g = useGame.getState();
  const { t, tr, lang } = useT();
  const here = save.city ? CITY[save.city] : null;
  const order = here ? nearby(here) : CITIES;
  const [sel, setSel] = useState<string | null>(save.plan[0] ?? save.suggested[0] ?? null);
  const [opt, setOpt] = useState<TravelOption | null>(null);
  const city = sel ? CITY[sel] : null;
  const options = city && city.id !== here?.id ? travelOptions(here, city) : [];
  const free = save.settings.unlimited || save.settings.style === 'relax';

  useEffect(() => { audio.setAmbience('wind-open'); audio.setMusic(here?.music ?? 'nordic'); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setOpt(options[0] ?? null); }, [sel]); // eslint-disable-line react-hooks/exhaustive-deps

  const visited = new Set(save.cities.map((c) => c.city));
  const markers: Marker[] = CITIES.map((c) => ({
    id: c.id, label: tr(c.name), planned: save.plan.includes(c.id),
    state: c.id === here?.id ? 'here' : visited.has(c.id) ? 'visited' : save.suggested.includes(c.id) ? 'suggested' : 'new',
  }));
  const pick = (id: string) => { audio.sfx('tap'); setSel(id); };
  const img = city ? cover(city.id) : null;

  return (
    <div className="world">
      <div className="world-map">
        <MapSvg markers={markers} selected={sel} from={here?.id ?? null} routeTo={sel && sel !== here?.id ? sel : null}
          trail={save.cities.map((c) => c.city)} plan={save.plan} onPick={pick} />
      </div>
      <header className="world-head">
        <div className="eyebrow">{t('worldMap')}{!free ? ` · ${t('travelFund')} ${usd(save.walletUsd)}` : ''}</div>
        <h1>{here ? t('chooseNext') : t('chooseFirst')}</h1>
        {here && <button className="act" onClick={() => g.setUI({ screen: 'scene' })}><Icon name="arrow" size={15} />{t('stayHere')} · {tr(here.name)}</button>}
      </header>

      <nav className="world-list" aria-label={t('regions')}>
        {order.map((c) => (
          <button key={c.id} className={`${sel === c.id ? 'on' : ''}`} onClick={() => pick(c.id)}>
            <b>{tr(c.name)}</b>
            <span>{tr(c.country)}{here ? ` · ${Math.round(distanceKm(here, c) / 10) * 10} ${t('km')}` : ''}</span>
            {(visited.has(c.id) || save.suggested.includes(c.id) || save.plan.includes(c.id)) && (
              <em>{visited.has(c.id) ? t('visited') : save.plan.includes(c.id) ? t('planned') : '✦'}</em>
            )}
          </button>
        ))}
      </nav>

      {city && (
        <aside className="world-card" key={city.id}>
          {img && <div className="cover"><img src={img} alt="" /></div>}
          <div className="wc-body">
            <div className="eyebrow">{tr(city.country)}{city.id === here?.id ? ` · ${t('youAreHere')}` : visited.has(city.id) ? ` · ${t('visited')}` : ''}</div>
            <h2>{tr(city.name)}</h2>
            <p className="tagline">{tr(city.tagline)}</p>
            <p>{tr(city.intro)}</p>
            {save.suggested.includes(city.id) && <p className="hint">✦ {t('suggested')}</p>}
            {city.id !== here?.id && (
              <>
                <div className="options">
                  {options.map((o) => (
                    <button key={o.mode} className={opt?.mode === o.mode ? 'on' : ''} onClick={() => { audio.sfx('tap'); setOpt(o); }}>
                      <ModeIcon mode={o.mode} />
                      <span><b>{tr(MODE_NAMES[o.mode])}</b><small>{duration(o.minutes, lang)} {t('doorToDoor')}{free ? '' : ` · ${usd(o.usd)}`}</small></span>
                    </button>
                  ))}
                </div>
                <div className="wc-actions">
                  <button className="primary" disabled={!opt} onClick={() => { if (opt) { audio.unlock(); audio.sfx('chime'); g.depart(city.id, opt); } }}>
                    {t('depart')} <Icon name="arrow" size={16} />
                  </button>
                  {here && (
                    <button className="quiet" onClick={() => g.togglePlan(city.id)}>{save.plan.includes(city.id) ? t('removePlan') : t('addPlan')}</button>
                  )}
                </div>
              </>
            )}
            <button className="x" onClick={() => setSel(null)} aria-label={t('close')}><Icon name="close" size={16} /></button>
          </div>
        </aside>
      )}
    </div>
  );
}
