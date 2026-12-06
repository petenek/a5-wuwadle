import { loadData, saveData } from './storage';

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