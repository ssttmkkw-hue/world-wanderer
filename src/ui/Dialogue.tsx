import { useEffect, useMemo, useRef, useState } from 'react';
import { useGame } from '../core/store';
import { useT } from '../core/i18n';
import { check, locOf, nowOf } from '../core/game';
import { clock } from '../core/time';
import { CITY } from '../content/world';
import { dialogueProvider, type DialogueOption, type DialogueTurn, type NpcContext } from '../core/dialogue';
import { audio } from '../core/audio';
import type { L } from '../core/types';

/** A conversation, presented over the photograph like a line of subtitles. */
export function Dialogue({ npcId }: { npcId: string }) {
  const { t, tr } = useT();
  const provider = useMemo(dialogueProvider, []);
  const g = useGame.getState();
  const city = CITY[g.save.city!];
  const npc = city.npcs.find((n) => n.id === npcId)!;
  const metBefore = useRef(g.save.npc[npcId]?.met ?? 0).current;

  const [lines, setLines] = useState<L[]>([]);
  const [beat, setBeat] = useState(0);
  const [options, setOptions] = useState<DialogueOption[]>([]);
  const [asked, setAsked] = useState<string>('');
  const [text, setText] = useState('');
  const [leaving, setLeaving] = useState(false);
  const pending = useRef<DialogueTurn | null>(null);

  const ctx = (): NpcContext => {
    const save = useGame.getState().save;
    const now = nowOf(save, city);
    const memory = save.npc[npcId] ?? { met: 0, seen: [], lastDay: 0 };
    return {
      npc, city, location: locOf(city, save.loc)!, culture: Object.values(city.culture).map((c) => c.title.en),
      slot: now.slot, clock: clock(save.minute), weather: now.weather, day: save.day, lang: save.settings.lang,
      metBefore, memory, travelHistory: save.cities.map((c) => c.city), previousTopics: memory.seen, flags: save.flags,
      availableActions: ['reveal', 'suggest', 'culture', 'note', 'flag'],
      test: (cond) => check(cond, save, city, { metBefore }),
    };
  };

  const show = (turn: DialogueTurn) => {
    pending.current = turn;
    setLines(turn.lines);
    setBeat(0);
    setOptions(turn.options);
  };

  useEffect(() => {
    let live = true;
    provider.greet(ctx()).then((turn) => { if (live) show(turn); });
    return () => { live = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const lastBeat = beat >= lines.length - 1;

  // when the NPC has finished speaking, the consequences of the topic land
  useEffect(() => {
    const turn = pending.current;
    if (!turn || !lastBeat || !lines.length) return;
    pending.current = null;
    const st = useGame.getState();
    if (turn.topic) st.rememberTopic(npcId, turn.topic);
    if (turn.quote) st.log({ k: 'quote', npc: npcId, text: turn.quote });
    st.apply(turn.effects);
    st.set(advanceMinutes(useGame.getState().save, 3));
  }, [lastBeat, lines]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => {
    const st = useGame.getState();
    const mem = st.save.npc[npcId] ?? { met: 0, seen: [], lastDay: 0 };
    st.set({ npc: { ...st.save.npc, [npcId]: { ...mem, met: mem.met + 1, lastDay: st.save.day } } });
    st.setUI({ dialogue: null });
  };

  const advance = () => {
    if (leaving) return close();
    if (!lastBeat) { audio.sfx('tap'); setBeat(beat + 1); }
  };

  const choose = async (o: DialogueOption) => {
    audio.sfx('tap');
    setAsked(tr(o.label));
    show(await provider.select(ctx(), o.id));
  };
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = text.trim();
    if (!q) return;
    setText('');
    setAsked(q);
    show(await provider.ask(ctx(), q));
  };
  const bye = async () => {
    const line = await provider.farewell(ctx());
    setAsked('');
    setLines([line]); setBeat(0); setOptions([]); setLeaving(true);
  };

  const waiting = !lastBeat || leaving;
  return (
    <div className="talk" onClick={waiting ? advance : undefined}>
      <div className="talk-box">
        <div className="who">
          <b>{tr(npc.name)}</b>
          <span>{tr(npc.role)}</span>
        </div>
        {asked && <p className="asked">{asked}</p>}
        <p className="said" key={`${beat}-${lines[beat]?.en.slice(0, 12)}`}>{tr(lines[beat])}</p>
        {waiting ? (
          <button className="more" onClick={(e) => { e.stopPropagation(); advance(); }}>{leaving ? t('close') : t('next')} <i>›</i></button>
        ) : (
          <div className="replies">
            {options.map((o) => (
              <button key={o.id} className={o.seen ? 'seen' : ''} onClick={() => choose(o)}>{tr(o.label)}</button>
            ))}
            <form onSubmit={submit}>
              <input id="ask-npc" value={text} onChange={(e) => setText(e.target.value)} placeholder={t('askPlaceholder')} maxLength={120} autoComplete="off" />
              {text.trim() && <button type="submit">{t('ask')}</button>}
            </form>
            <button className="bye" onClick={bye}>{t('goodbye')}</button>
          </div>
        )}
      </div>
    </div>
  );
}

function advanceMinutes(save: { minute: number; day: number }, m: number) {
  const minute = save.minute + m;
  return minute >= 1440 ? { minute: minute - 1440, day: save.day + 1 } : { minute };
}
