import { FutureAIDialogueProvider } from './FutureAIDialogueProvider';
import { LocalDialogueProvider } from './LocalDialogueProvider';
import { MockDialogueProvider } from './MockDialogueProvider';
import type { DialogueProvider } from './provider';

export const PROVIDERS: Record<string, DialogueProvider> = {
  local: new LocalDialogueProvider(),
  mock: new MockDialogueProvider(),
  'future-ai': new FutureAIDialogueProvider(),
};

/**
 * The active provider. `?dialogue=mock` in the URL switches to the mock for
 * testing; a disabled provider can never be selected.
 */
export function dialogueProvider(): DialogueProvider {
  let want = 'local';
  try { want = new URLSearchParams(location.search).get('dialogue') ?? 'local'; } catch { /* ignore */ }
  const p = PROVIDERS[want];
  return p && p.enabled ? p : PROVIDERS.local;
}

export type { DialogueProvider, DialogueTurn, DialogueOption, NpcContext } from './provider';
