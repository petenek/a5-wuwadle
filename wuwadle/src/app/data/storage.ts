import { get, set } from 'idb-keyval';

export async function saveData(key: string, value: any) {
  await set(key, value);
}

export async function loadData(key: string) {
  return await get(key);
}