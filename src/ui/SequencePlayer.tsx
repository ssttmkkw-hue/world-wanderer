import { useEffect, useState } from 'react';
import { useGame } from '../core/store';
import { useT } from '../core/i18n';
import { audio } from '../core/audio';
import { preload } from '../core/assets';
import { CITIES } from '../content/world';
import { Backdrop } from './Backdrop';
import { MapSvg } from './MapSvg';

/** A short, skippable cinematic: photographs, captions and sound for a journey. */
export function SequencePlayer() {
  const seq = useGame((s) => s.ui.sequence)!;
  const { t, tr } = useT();
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);
  const frame = seq.frames[Math.min(i, seq.frames.length - 1)];

  const finish = () => {
    if (out) return;
    setOut(true);
    setTimeout(() => seq.done(), 700);
  };
  const next = () => (i >= seq.frames.length - 1 ? finish() : setI(i + 1));

  useEffect(() => {
    if (!frame) { finish(); return; }
    audio.setAmbience(frame.ambience);
    audio.setMusic(null);
    const nx = seq.frames[i + 1];
    if (nx?.photo) void preload(nx.photo);
    const timer = setTimeout(next, (frame.seconds ?? (frame.route ? 6.5 : 7.5)) * 1000);
    return () => clearTimeout(timer);
  }, [i]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!frame) return null;
  return (
    <div className={`seq ${out ? 'out' : ''}`} onClick={next}>
      {frame.route ? (
        <div className="seq-map" key={i}>
          <MapSvg animate from={frame.route.from} routeTo={frame.route.to}
            markers={CITIES.filter((c) => c.id === frame.route!.from || c.id === frame.route!.to).map((c) => ({ id: c.id, label: tr(c.name), state: c.id === frame.route!.to ? 'new' : 'here' }))} />
        </div>
      ) : (
        <Backdrop photoKey={frame.photo ?? ''} slot="morning" weather="clear" graded={false} indoors label="" />
      )}
      <div className="scrim" />
      <div className="letterbox top" /><div className="letterbox bottom" />
      <p className="caption" key={i}>{tr(frame.caption)}</p>
      <div className="seq-ui">
        <div className="ticks">{seq.frames.map((_, n) => <i key={n} className={n < i ? 'done' : n === i ? 'on' : ''} style={n === i ? { animationDuration: `${frame.seconds ?? (frame.route ? 6.5 : 7.5)}s` } : undefined} />)}</div>
        <button onClick={(e) => { e.stopPropagation(); finish(); }}>{t('skip')}</button>
      </div>
    </div>
  );
}
