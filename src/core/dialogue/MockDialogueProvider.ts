import type { L } from '../types';
import type { DialogueProvider, DialogueTurn, NpcContext } from './provider';

/**
 * A stand-in used to test the conversation UI and the provider contract
 * without any content. It echoes the context it was given.
 */
export class MockDialogueProvider implements DialogueProvider {
  readonly id = 'mock';
  readonly enabled = true;

  private turn(text: string): DialogueTurn {
    return {
      lines: [{ en: text, zh: text }],
      options: [{ id: 'more', label: { en: 'Tell me more', zh: '再说说' }, seen: false }],
      effects: [],
    };
  }
  async greet(ctx: NpcContext): Promise<DialogueTurn> {
    return this.turn(`[mock] ${ctx.npc.name.en} at ${ctx.location.name.en}, ${ctx.clock}, ${ctx.weather}. Met before: ${ctx.metBefore}.`);
  }
  async select(_ctx: NpcContext, optionId: string): Promise<DialogueTurn> {
    return this.turn(`[mock] You chose “${optionId}”.`);
  }
  async ask(_ctx: NpcContext, text: string): Promise<DialogueTurn> {
    return this.turn(`[mock] You asked: “${text}”.`);
  }
  async farewell(): Promise<L> {
    return { en: '[mock] Goodbye.', zh: '[mock] 再见。' };
  }
}
