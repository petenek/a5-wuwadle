import { signal } from '@angular/core';
import { loadData, saveData } from './storage';

export const coinBalance = signal(0);

export async function getCoins(): Promise<number> {
  const coins = await loadData('coins');
  return coins ?? 0;
}

export async function addCoins(amount: number): Promise<number> {
  const total = (await getCoins()) + amount;
  await saveData('coins', total);
  coinBalance.set(total);
  return total;
}

export async function spendCoins(amount: number): Promise<boolean> {
  const coins = await getCoins();
  if (coins < amount) {
    return false;
  }
  await saveData('coins', coins - amount);
  coinBalance.set(coins - amount);
  return true;
}