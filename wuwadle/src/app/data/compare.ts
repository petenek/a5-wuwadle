import { Character } from './character';

function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) {
      return diff;
    }
  }
  return 0;
}

export function compareCharacters(guess: Character, answer: Character) {
  const sharedRoles = guess.roles.filter((r) => answer.roles.includes(r));
  let roleStatus = 'miss';
  if (
    sharedRoles.length === guess.roles.length &&
    guess.roles.length === answer.roles.length
  ) {
    roleStatus = 'match';
  } else if (sharedRoles.length > 0) {
    roleStatus = 'partial';
  }

  const versionDiff = compareVersions(answer.version, guess.version);
  let arrow = '';
  if (versionDiff > 0) {
    arrow = '↑';
  } else if (versionDiff < 0) {
    arrow = '↓';
  }

  return [
    {
      label: 'Rarity',
      value: guess.rarity + '-star',
      status: guess.rarity === answer.rarity ? 'match' : 'miss',
      arrow: '',
    },
    {
      label: 'Gender',
      value: guess.gender,
      status: guess.gender === answer.gender ? 'match' : 'miss',
      arrow: '',
    },
    {
      label: 'Weapon',
      value: guess.weapon,
      status: guess.weapon === answer.weapon ? 'match' : 'miss',
      arrow: '',
    },
    {
      label: 'Element',
      value: guess.element,
      status: guess.element === answer.element ? 'match' : 'miss',
      arrow: '',
    },
    {
      label: 'Role',
      value: guess.roles.join(' / '),
      status: roleStatus,
      arrow: '',
    },
    {
      label: 'Release',
      value: guess.version,
      status: versionDiff === 0 ? 'match' : 'miss',
      arrow: arrow,
    },
  ];
}