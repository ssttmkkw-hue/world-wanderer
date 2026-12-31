import { useEffect, useState } from 'react';
import { useGame } from '../core/store';
import { useT, STYLE_NAMES } from '../core/i18n';
import { CITIES } from '../content/world';
import { PHOTOS, photoKey } from '../core/assets';
import { audio } from '../core/audio';
import { Backdrop } from './Backdrop';
import type { TravelStyle } from '../core/types';

/** A few of the world’s photographs, slowly changing behind the title. */
function useReel(): string {
  const reel = CITIES.flatMap((c) => c.locations.filter((l) => l.kind === 'landmark' || l.kind === 'view' || l.kind === 'nature').slice(0, 2).map((l) => photoKey(c.id, l.photo))).filter((k) => PHOTOS[k]);
  const [i, setI] = useState(() => Math.floor(Math.random() * Math.max(1, reel.length)));
  useEffect(() => {
    const id = setInterval(() => setI((n) => n + 1), 9000);
    return () => clearInterval(id);
  }, []);
  return reel.length ? reel[i % reel.length] : 'world/title';
}

export function Title() {
  const g = useGame.getState();
  const hasSave = useGame((s) => s.hasSave);
  const lang = useGame((s) => s.save.settings.lang);
  const { t } = useT();
  const key = useReel();
  const start = (fn: () => void) => () => { audio.unlock(); audio.sfx('chime'); fn(); };
  return (
    <div className="title">
      <Backdrop photoKey={key} slot="morning" weather="clear" graded={false} label="" />
      <div className="scrim strong" />
      <div className="title-body">
        <p className="eyebrow">V0.1</p>
        <h1>{t('title')}</h1>
        <p className="sub">{t('subtitle')}</p>
        <div className="title-actions">
          {hasSave && <button className="primary" onClick={start(g.continueJourney)}>{t('continue')}</button>}
          <button className={hasSave ? 'quiet' : 'primary'} onClick={start(g.newJourney)}>{hasSave ? t('startOver') : t('begin')}</button>
        </div>
        {hasSave && <p className="fine">{t('startOverWarn')}</p>}
        <div className="seg lang">
          <button className={lang === 'en' ? 'on' : ''} onClick={() => g.setSettings({ lang: 'en' })}>English</button>
          <button className={lang === 'zh' ? 'on' : ''} onClick={() => g.setSettings({ lang: 'zh' })}>简体中文</button>
        </div>
      </div>
    </div>
  );
}

export function Setup() {
  const g = useGame.getState();
  const style = useGame((s) => s.save.settings.style);
  const { t, tr } = useT();
  const key = useReel();
  return (
    <div className="title setup">
      <Backdrop photoKey={key} slot="evening" weather="clear" graded label="" />
      <div className="scrim strong" />
      <div className="title-body">
        <h2>{t('howTravel')}</h2>
        <p className="sub small">{t('howTravelNote')}</p>
        <div className="styles">
          {(Object.keys(STYLE_NAMES) as TravelStyle[]).map((k) => (
            <button key={k} className={style === k ? 'on' : ''} onClick={() => { audio.sfx('tap'); g.setSettings({ style: k }); }}>
              <b>{tr(STYLE_NAMES[k].name)}</b><span>{tr(STYLE_NAMES[k].note)}</span>
            </button>
          ))}
        </div>
        <button className="primary" onClick={() => { audio.sfx('chime'); g.setUI({ screen: 'world' }); }}>{t('next')}</button>
      </div>
    </div>
  );
}
