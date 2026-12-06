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
    cost: 640,
    odds: { rare: 10, superRare: 15, epic: 40, mythic: 25, legendary: 10 },
    guarantee: 'legendary',
  },
};

export const SELL_VALUES: Record<string, number> = {
  rare: 10,
  superRare: 40,
  epic: 80,
  mythic: 200,
  legendary: 800,
};