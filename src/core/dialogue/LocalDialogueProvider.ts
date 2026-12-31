import type { L, TopicDef } from '../types';
import { hash } from '../rng';
import type { DialogueOption, DialogueProvider, DialogueTurn, NpcContext } from './provider';

/**
 * Handcrafted dialogue: topic trees written in the city modules, plus keyword
 * matching for typed questions. Runs entirely in the browser.
 */
export class LocalDialogueProvider implements DialogueProvider {
  readonly id = 'local';
  readonly enabled = true;

  private find(topics: TopicDef[], path: string[]): TopicDef | undefined {
    let list = topics;
    let t: TopicDef | undefined;
    for (const id of path) {
      t = list.find((x) => x.id === id);
      if (!t) return undefined;
      list = t.follow ?? [];
    }
    return t;
  }

  private usable(ctx: NpcContext, t: TopicDef, path: string): boolean {
    if (!ctx.test(t.if)) return false;
    return !(t.once && ctx.memory.seen.includes(path));
  }

  private options(ctx: NpcContext, topics: TopicDef[], prefix: string, limit: number): DialogueOption[] {
    const all = topics
      .map((t) => ({ t, path: prefix ? `${prefix}/${t.id}` : t.id }))
      .filter(({ t, path }) => this.usable(ctx, t, path))
      .map(({ t, path }) => ({ id: path, label: t.ask, seen: ctx.memory.seen.includes(path) }));
    // new things to talk about first; conditional (contextual) topics float up
    all.sort((a, b) => Number(a.seen) - Number(b.seen));
    return all.slice(0, limit);
  }

  private top(ctx: NpcContext): DialogueOption[] {
    return this.options(ctx, ctx.npc.topics, '', 5);
  }

  async greet(ctx: NpcContext): Promise<DialogueTurn> {
    const g = ctx.npc.greet;
    let line: L;
    if (ctx.metBefore === 0) line = g.first;
    else if (ctx.weather === 'rain' && g.rain && ctx.metBefore % 2 === 1) line = g.rain;
    else if (g.bySlot?.[ctx.slot] && ctx.metBefore % 2 === 0) line = g.bySlot[ctx.slot]!;
    else line = g.again[(ctx.metBefore - 1) % g.again.length] ?? g.first;
    return { lines: [line], options: this.top(ctx), effects: [] };
  }

  async select(ctx: NpcContext, optionId: string): Promise<DialogueTurn> {
    const path = optionId.split('/');
    const t = this.find(ctx.npc.topics, path);
    if (!t) return { lines: [], options: this.top(ctx), effects: [] };
    return this.answer(ctx, t, optionId);
  }

  private answer(ctx: NpcContext, t: TopicDef, path: string): DialogueTurn {
    const follow = this.options(ctx, t.follow ?? [], path, 4).filter((o) => !o.seen);
    // After follow-ups run out, return to the wider conversation.
    const rest = this.top(ctx).filter((o) => o.id !== path.split('/')[0] || follow.length === 0);
    const options = follow.length ? [...follow, ...rest.filter((o) => !o.seen).slice(0, 2)] : rest;
    const first = !ctx.memory.seen.includes(path);
    return { lines: t.reply, options, effects: first ? t.effects ?? [] : [], topic: path, quote: first ? t.quote : undefined };
  }

  async ask(ctx: NpcContext, text: string): Promise<DialogueTurn> {
    const q = text.toLowerCase();
    let best: { t: TopicDef; path: string; score: number } | null = null;
    const walk = (list: TopicDef[], prefix: string) => {
      for (const t of list) {
        const path = prefix ? `${prefix}/${t.id}` : t.id;
        if (ctx.test(t.if)) {
          let score = 0;
          for (const k of t.keywords ?? []) if (k && q.includes(k.toLowerCase())) score += k.length > 3 ? 2 : 1;
          if (score > 0 && (!best || score > best.score)) best = { t, path, score };
        }
        if (t.follow) walk(t.follow, path);
      }
    };
    walk(ctx.npc.topics, '');
    if (best) {
      const b = best as { t: TopicDef; path: string };
      return this.answer(ctx, b.t, b.path);
    }
    const fb = ctx.npc.fallback;
    const line = fb[Math.floor(hash(text, ctx.day, ctx.clock) * fb.length)] ?? fb[0];
    return { lines: line ? [line] : [], options: this.top(ctx), effects: [] };
  }

  async farewell(ctx: NpcContext): Promise<L> {
    const f = ctx.npc.farewell;
    return f[Math.floor(hash(ctx.npc.id, ctx.day, ctx.clock) * f.length)] ?? f[0];
  }
}
