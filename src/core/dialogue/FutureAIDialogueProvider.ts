import type { L } from '../types';
import type { DialogueProvider, DialogueTurn, NpcContext } from './provider';

/**
 * Inactive extension point. V0.1 makes no network requests and needs no API
 * key; this class exists so that a later version can plug a model in behind
 * the same interface without touching the conversation UI.
 *
 * A real implementation would:
 *   1. serialise the NpcContext with `describe()` below,
 *   2. send it to a backend the player has explicitly configured,
 *   3. map the reply to a DialogueTurn (lines, suggested options, and only
 *      effects listed in ctx.availableActions),
 *   4. fall back to LocalDialogueProvider on any failure.
 */
export class FutureAIDialogueProvider implements DialogueProvider {
  readonly id = 'future-ai';
  readonly enabled = false;

  /** The character brief a model would receive. Pure function; sends nothing. */
  static describe(ctx: NpcContext): Record<string, unknown> {
    return {
      character: { name: ctx.npc.name.en, role: ctx.npc.role.en, background: ctx.npc.bio.en, voice: ctx.npc.voice },
      place: { city: ctx.city.name.en, country: ctx.city.country.en, location: ctx.location.name.en, culture: ctx.culture },
      moment: { day: ctx.day, clock: ctx.clock, timeOfDay: ctx.slot, weather: ctx.weather },
      player: { travelHistory: ctx.travelHistory, language: ctx.lang },
      relationship: { timesMet: ctx.metBefore, topicsDiscussed: ctx.previousTopics },
      availableActions: ctx.availableActions,
    };
  }

  private off(): never {
    throw new Error('FutureAIDialogueProvider is disabled in V0.1.');
  }
  async greet(): Promise<DialogueTurn> { return this.off(); }
  async select(): Promise<DialogueTurn> { return this.off(); }
  async ask(): Promise<DialogueTurn> { return this.off(); }
  async farewell(): Promise<L> { return this.off(); }
}
