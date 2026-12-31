import { useState } from 'react';
import { useGame } from '../core/store';
import { useT, MODE_NAMES, SLOT_NAMES } from '../core/i18n';
import { CITY } from '../content/world';
import { locOf, money } from '../core/game';
import { clock, dateOf, slotOf } from '../core/time';
import { photo, photoKey } from '../core/assets';
import { audio } from '../core/audio';
import { Icon } from './Icons';
import type { JournalEntry, Postcard } from '../core/types';

type Tab = 'route' | 'postcards' | 'people' | 'meals' | 'notes';

/** The travel journal: a scrapbook that writes itself as you go. */
export function Journal() {
  const save = useGame((s) => s.save);
  const g = useGame.getState();
  const { t, tr, lang } = useT();
  const [tab, setTab] = useState<Tab>('route');
  const [open, setOpen] = useState<Postcard | null>(null);
  const j = save.journal;
  const cityIds = [...new Set(save.cities.map((c) => c.city))];
  const countries = new Set(cityIds.map((c) => CITY[c]?.country.en));
  const days = [...new Set(j.map((e) => e.day))];
  const locName = (c: string, l: string) => tr(locOf(CITY[c], l)?.name);
  const npcOf = (c: string, id: string) => CITY[c]?.npcs.find((n) => n.id === id);

  const line = (e: JournalEntry) => {
    const c = CITY[e.city];
    switch (e.k) {
      case 'arrive': return <p className="j-arrive"><b>{t('arrivedIn')}{lang === 'zh' ? '' : ' '}{tr(c.name)}</b>{e.from ? `${lang === 'zh' ? '，' : ', '}${t('from')}${lang === 'zh' ? '' : ' '}${tr(CITY[e.from]?.name)}${lang === 'zh' ? '出发，' : ' '}${tr(MODE_NAMES[e.mode === 'train' ? 'train' : 'plane'])}` : ''}{lang === 'zh' ? '。' : '.'}</p>;
      case 'visit': return <p>{t('walkedTo')}{lang === 'zh' ? '' : ' '}{locName(e.city, e.loc)}{lang === 'zh' ? '。' : '.'}</p>;
      case 'meet': { const n = npcOf(e.city, e.npc); return <p>{t('met')}{lang === 'zh' ? '' : ' '}{tr(n?.name)}{lang === 'zh' ? '，' : ', '}{tr(n?.role).replace(/^./, (ch) => ch.toLowerCase())}{lang === 'zh' ? '。' : '.'}</p>; }
      case 'quote': return <blockquote>“{tr(e.text)}”<cite>{tr(npcOf(e.city, e.npc)?.name)}</cite></blockquote>;
      case 'meal': { const v = c.venues.find((x) => x.id === e.venue); const d = v?.menu.find((x) => x.id === e.dish); return <p>{t('ate')}{lang === 'zh' ? '' : ' '}<i>{tr(d?.name)}</i>{lang === 'zh' ? '，' : ' '}{t('at')}{lang === 'zh' ? '' : ' '}{tr(v?.name)}{lang === 'zh' ? '。' : '.'}</p>; }
      case 'note': return <p className="j-note">{tr(e.text)}</p>;
      case 'culture': return <p className="j-learn">✎ {t('learnedAbout')}{lang === 'zh' ? '：' : ': '}{tr(c.culture[e.id]?.title)}</p>;
      case 'sleep': return <p className="dim">{t('slept')}</p>;
    }
  };

  const meals = j.filter((e): e is Extract<JournalEntry, { k: 'meal' }> => e.k === 'meal');
  const people = Object.entries(save.npc).filter(([, m]) => m.met > 0);
  const culture = j.filter((e): e is Extract<JournalEntry, { k: 'culture' }> => e.k === 'culture');
  const TABS: [Tab, string][] = [['route', t('tabRoute')], ['postcards', t('tabPostcards')], ['people', t('tabPeople')], ['meals', t('tabMeals')], ['notes', t('tabNotes')]];

  return (
    <div className="sheet-wrap" onClick={() => g.setUI({ overlay: null })}>
      <section className="journal" role="dialog" aria-label={t('journal')} onClick={(e) => e.stopPropagation()}>
        <header>
          <div>
            <h2>{t('journal')}</h2>
            <p className="stats">{[[countries.size, 'country', 'countries', '个国家'], [cityIds.length, 'city', 'cities', '座城市'], [Object.keys(save.visits).length, 'place', 'places', '个地方'], [save.day, 'day', 'days', '天']].map(([n, one, many, zh]) => lang === 'zh' ? `${n} ${zh}` : `${n} ${n === 1 ? one : many}`).join(' · ')}</p>
          </div>
          <button onClick={() => g.setUI({ overlay: null })} aria-label={t('close')}><Icon name="close" /></button>
        </header>
        <nav className="tabs">
          {TABS.map(([k, label]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => { audio.sfx('page'); setTab(k); }}>{label}</button>)}
        </nav>
        <div className="j-body">
          {tab === 'route' && (
            <>
              {cityIds.length > 0 && <p className="j-routeline">{save.cities.map((c) => tr(CITY[c.city]?.name)).join('  →  ')}</p>}
              {days.length === 0 && <p className="empty">{t('emptyRoute')}</p>}
              {[...days].reverse().map((d) => (
                <article key={d} className="j-day">
                  <h3>{dateOf(d, lang, true)}<span>{lang === 'zh' ? `第${d}天` : `Day ${d}`}</span></h3>
                  {j.filter((e) => e.day === d).map((e, i) => (
                    <div key={i} className="j-line"><time>{clock(e.minute)}</time>{line(e)}</div>
                  ))}
                </article>
              ))}
            </>
          )}
          {tab === 'postcards' && (
            <>
              {save.postcards.length === 0 && <p className="empty">{t('emptyPostcards')}</p>}
              <div className="cards">
                {save.postcards.map((pc, i) => {
                  const p = photo(pc.photo);
                  return (
                    <figure key={pc.id} className="postcard" style={{ transform: `rotate(${((i * 37) % 7) - 3}deg)` }} onClick={() => setOpen(pc)} tabIndex={0} role="button" onKeyDown={(e) => { if (e.key === 'Enter') setOpen(pc); }}>
                      {p ? <img src={p.src} alt="" loading="lazy" /> : <div className="noimg" />}
                      <figcaption><b>{locName(pc.city, pc.loc)}</b><span>{tr(CITY[pc.city]?.name)} · {dateOf(pc.day, lang)}</span>{pc.message && <q>{pc.message}</q>}</figcaption>
                    </figure>
                  );
                })}
              </div>
              {save.favorites.length > 0 && (
                <div className="j-favs"><h3>{t('favorites')}</h3><p>{save.favorites.map((f) => { const [c, l] = f.split('/'); return `${locName(c, l)} (${tr(CITY[c]?.name)})`; }).join(lang === 'zh' ? '、' : ', ')}</p></div>
              )}
            </>
          )}
          {tab === 'people' && (
            <>
              {people.length === 0 && <p className="empty">{t('emptyPeople')}</p>}
              {people.map(([id, m]) => {
                const c = Object.values(CITY).find((x) => x.npcs.some((n) => n.id === id));
                const n = c?.npcs.find((x) => x.id === id);
                if (!c || !n) return null;
                const quotes = j.filter((e) => e.k === 'quote' && e.npc === id && e.city === c.id) as Extract<JournalEntry, { k: 'quote' }>[];
                return (
                  <article key={id} className="j-person">
                    <h3>{tr(n.name)}<span>{tr(n.role)} · {tr(c.name)}</span></h3>
                    <p>{tr(n.bio)}</p>
                    {quotes.map((q, i) => <blockquote key={i}>“{tr(q.text)}”</blockquote>)}
                    <p className="dim">{m.met} {t('metTimes')}</p>
                  </article>
                );
              })}
            </>
          )}
          {tab === 'meals' && (
            <>
              {meals.length === 0 && <p className="empty">{t('emptyMeals')}</p>}
              <div className="j-meals">
                {meals.map((e, i) => {
                  const c = CITY[e.city]; const v = c.venues.find((x) => x.id === e.venue); const d = v?.menu.find((x) => x.id === e.dish);
                  if (!v || !d) return null;
                  const p = photo(photoKey(c.id, d.photo));
                  return (
                    <article key={i} className="j-meal">
                      {p ? <img src={p.src} alt="" loading="lazy" /> : <div className="noimg" />}
                      <div>
                        <h3>{tr(d.name)}{d.native && <span lang="und">{d.native}</span>}</h3>
                        <p className="dim">{tr(v.name)} · {tr(c.name)} · {dateOf(e.day, lang)} · {tr(SLOT_NAMES[slotOf(e.minute)])} · {money(c, d.price)}</p>
                        <p>{tr(d.note)}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
          {tab === 'notes' && (
            <>
              <h3 className="j-h">{t('myNotes')}</h3>
              <textarea id="journal-notes" className="j-notes" value={save.notes} onChange={(e) => g.set({ notes: e.target.value })} placeholder={t('notesPlaceholder')} rows={6} />
              <h3 className="j-h">{t('learned')}</h3>
              {culture.length === 0 && <p className="empty">{t('emptyCulture')}</p>}
              {culture.map((e, i) => {
                const card = CITY[e.city]?.culture[e.id];
                return card ? <article key={i} className="j-card"><h4>{tr(card.title)}<span>{tr(CITY[e.city].name)}</span></h4><p>{tr(card.text)}</p></article> : null;
              })}
            </>
          )}
        </div>
        {open && (() => {
          const p = photo(open.photo);
          return (
            <div className="pc-view" onClick={() => setOpen(null)}>
              <figure className="postcard big">
                {p ? <img src={p.src} alt="" /> : <div className="noimg" />}
                <figcaption><b>{locName(open.city, open.loc)}</b><span>{tr(CITY[open.city]?.name)} · {dateOf(open.day, lang, true)} · {clock(open.minute)} · {tr(SLOT_NAMES[slotOf(open.minute)])}</span>{open.message && <q>{open.message}</q>}</figcaption>
              </figure>
            </div>
          );
        })()}
      </section>
    </div>
  );
}
