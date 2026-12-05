import { loadData, saveData } from './storage';

export async function getStats() {
  const stats = await loadData('stats');
  return stats ?? { dailyWins: 0, unlimitedWins: 0, totalGuesses: 0 };
}

export async function recordWin(mode: string, guessCount: number) {
  const stats = await getStats();
  if (mode === 'daily') {
    stats.dailyWins = stats.dailyWins + 1;
  } else {
    stats.unlimitedWins = stats.unlimitedWins + 1;
  }
  stats.totalGuesses = stats.totalGuesses + guessCount;
  await saveData('stats', stats);
}