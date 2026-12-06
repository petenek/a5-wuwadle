export function iconUrl(name: string): string {
  const file = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  return '/icons/' + file + '.png';
}