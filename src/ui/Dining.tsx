import { useEffect, useState } from 'react';
import { useGame } from '../core/store';
import { useT } from '../core/i18n';
import { money, nowOf } from '../core/game';
import { CITY } from '../content/world';
import { photo, photoKey, preload } from '../core/assets';
import { audio } from '../core/audio';
import { Backdrop } from './Backdrop';
import type { DishDef } from '../core/types';

/** Sitting down to eat: choose a seat, read the menu, and the dish arrives. */
export function Dining({ venueId }: { venueId: string }) {
  const { t, tr } = useT();
  const g = useGame.getState();
  const save = useGame((s) => s.save);
  const city = CITY[save.city!];
  const venue = city.venues.find((v) => v.id === venueId)!;
  const now = nowOf(save, city);
  const [seat, setSeat] = useState<string | null>(venue.seats?.length ? null : 'none');
  const [dish, setDish] = useState<DishDef | null>(null);
  const [ate, setAte] = useState(false);
  const showPrice = !(save.settings.unlimited || save.settings.style === 'relax');
  const seatDef = venue.seats?.find((s) => s.id === seat);

  useEffect(() => { for (const d of venue.menu) void preload(photoKey(city.id, d.photo)); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const leave = () => g.setUI({ dining: null });
  const order = (d: DishDef) => {
    if (!g.spend(d.price)) return;
    audio.sfx('chime');
    setDish(d);
    g.eat(venue, d);
    setAte(true);
  };

  if (dish) {
    return (
      <div className="dining served">
        <Backdrop photoKey={photoKey(city.id, dish.photo)} slot="morning" weather="clear" graded={false} indoors label={tr(dish.name)} />
        <div className="scrim strong" />
        <div className="plate-text">
          <div className="eyebrow">{tr(venue.name)}</div>
          <h2>{tr(dish.name)}{dish.native && <span lang="und">{dish.native}</span>}</h2>
          <p className="narr">{tr(dish.desc)}</p>
          <p className="note">{tr(dish.note)}</p>
          <div className="acts">
            <button className="act" onClick={leave}>{t('finishMeal')}</button>
            <button className="act" onClick={() => setDish(null)}>{t('anotherDish')}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dining">
      <div className="menu-card" role="dialog" aria-label={tr(venue.name)}>
        <div className="eyebrow">{seat ? t('theMenu') : t('seat')}</div>
        <h2>{tr(venue.name)}</h2>
        {!seat ? (
          <>
            <p className="intro">{tr(venue.intro)}</p>
            <div className="seats">
              {venue.seats!.map((s) => <button key={s.id} onClick={() => { audio.sfx('tap'); setSeat(s.id); }}>{tr(s.label)}</button>)}
            </div>
          </>
        ) : (
          <>
            <p className="intro">{seatDef ? tr(seatDef.line) : tr(venue.intro)}</p>
            <ul className="dishes">
              {venue.menu.map((d) => {
                const ok = !d.slots || d.slots.includes(now.slot);
                const p = photo(photoKey(city.id, d.photo));
                return (
                  <li key={d.id} className={ok ? '' : 'off'}>
                    <button disabled={!ok} onClick={() => order(d)}>
                      {p ? <img src={p.src} alt="" loading="lazy" /> : <span className="noimg" />}
                      <span className="d-main">
                        <b>{tr(d.name)}</b>
                        {d.native && <i lang="und">{d.native}</i>}
                        <small>{ok ? tr(d.note) : t('notServed')}</small>
                      </span>
                      {showPrice && <span className="price">{money(city, d.price)}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
        <button className="leave" onClick={leave}>{ate ? t('finishMeal') : t('notNow')}</button>
      </div>
    </div>
  );
}
