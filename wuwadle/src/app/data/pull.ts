import { CHARACTERS } from './characters';
import { Character } from './character';
import { TIERS } from './prizes';
import { CHESTS, TIER_ORDER } from './chest-config';

export interface PullResult {
  tier: string;
  character: Character;
}

function rollTier(odds: Record<string, number>): string {
  const roll = Math.random() * 100;
  let running = 0;
  for (const tier of TIER_ORDER) {
    running = running + odds[tier];
    if (roll < running) {
      return tier;
    }
  }
  return 'rare';
}

function randomCharacterIn(tier: string): Character {
  const names = TIERS[tier];
  const name = names[Math.floor(Math.random() * names.length)];
  return CHARACTERS.find((c) => c.name === name)!;
}

export function openChests(type: string, count: number): PullResult[] {
  const chest = CHESTS[type];
  const results: PullResult[] = [];

  for (let i = 0; i < count; i++) {
    const tier = rollTier(chest.odds);
    results.push({ tier: tier, character: randomCharacterIn(tier) });
  }

  if (count === 10) {
    const needed = TIER_ORDER.indexOf(chest.guarantee);
    const gotIt = results.some((r) => TIER_ORDER.indexOf(r.tier) >= needed);
    if (!gotIt) {
      results[9] = {
        tier: chest.guarantee,
        character: randomCharacterIn(chest.guarantee),
      };
    }
  }

  return results;
}