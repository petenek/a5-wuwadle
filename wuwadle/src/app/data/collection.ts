import { loadData, saveData } from './storage';
import { signal } from '@angular/core';

export const profileName = signal('');

export async function getCollection(): Promise<Record<string, number>> {
  const saved = await loadData('collection');
  return saved ?? {};
}

export async function addToCollection(names: string[]) {
  const collection = await getCollection();
  for (const name of names) {
    collection[name] = (collection[name] ?? 0) + 1;
  }
  await saveData('collection', collection);
}

export async function removeFromCollection(name: string): Promise<boolean> {
  const collection = await getCollection();
  if ((collection[name] ?? 0) > 1) {
    collection[name] = collection[name] - 1;
    await saveData('collection', collection);
    return true;
  }
  return false;
}

export async function getProfile(): Promise<string> {
  const saved = await loadData('profile');
  return saved ?? '';
}

export async function setProfile(name: string) {
  await saveData('profile', name);
  profileName.set(name);
}