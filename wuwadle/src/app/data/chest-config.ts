export const TIER_ORDER = ['rare', 'superRare', 'epic', 'mythic', 'legendary'];

export const CHESTS: Record<
  string,
  { name: string; cost: number; odds: Record<string, number>; guarantee: string }
> = {
  normal: {
    name: 'Normal Chest',
    cost: 160,
    odds: { rare: 40, superRare: 30, epic: 20, mythic: 9, legendary: 1 },
    guarantee: 'mythic',
  },
  ultra: {
    name: 'Ultra Chest',
    cost: 800,
    odds: { rare: 10, superRare: 20, epic: 40, mythic: 20, legendary: 10 },
    guarantee: 'legendary',
  },
};