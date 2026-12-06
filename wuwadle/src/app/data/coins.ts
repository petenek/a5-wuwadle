import { loadData, saveData } from './storage';

export async function getCoins(): Promise<number> {
  const coins = await loadData('coins');
  return coins ?? 0;
}

export async function addCoins(amount: number): Promise<number> {
  const total = (await getCoins()) + amount;
  await saveData('coins', total);
  return total;
}

export async function spendCoins(amount: number): Promise<boolean> {
  const coins = await getCoins();
  if (coins < amount) {
    return false;
  }
  await saveData('coins', coins - amount);
  return true;
}