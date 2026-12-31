import type { CityDef, Effect, L, Lang, LocationDef, NpcDef, NpcMemory, Slot, Weather } from '../types';

/**
 * Structured context handed to whichever provider is speaking for an NPC.
 * A future AI provider receives exactly this; nothing else leaves the game.
 */
export interface NpcContext {
  npc: NpcDef;
  city: CityDef;
  location: LocationDef;
  /** local cultural context: titles of culture cards for this city */
  culture: string[];
  slot: Slot;
  clock: string;
  weather: Weather;
  day: number;
  lang: Lang;
  /** how many separate times the player has talked to this NPC before now */
  metBefore: number;
  memory: NpcMemory;
  /** cities visited so far, in order */
  travelHistory: string[];
  /** topics already discussed, lines the player kept */
  previousTopics: string[];
  flags: Record<string, true>;
  /** in-game actions the NPC could trigger */
  availableActions: Effect['t'][];
  /** evaluates a content condition against the current game state */
  test: (cond: import('../types').Cond | undefined) => boolean;
}

export interface DialogueOption { id: string; label: L; seen: boolean }

export interface DialogueTurn {
  lines: L[];
  options: DialogueOption[];
  effects: Effect[];
  /** topic id that was just discussed, for memory */
  topic?: string;
  quote?: L;
}

export interface DialogueProvider {
  readonly id: string;
  /** false means the provider is an inactive extension point */
  readonly enabled: boolean;
  greet(ctx: NpcContext): Promise<DialogueTurn>;
  /** the player picked one of the offered options */
  select(ctx: NpcContext, optionId: string): Promise<DialogueTurn>;
  /** the player typed something */
  ask(ctx: NpcContext, text: string): Promise<DialogueTurn>;
  farewell(ctx: NpcContext): Promise<L>;
}
