export interface Character {
  id: number;
  name: string;
  rarity: 4 | 5;
  gender: 'Female' | 'Male';
  weapon: 'Broadblade' | 'Sword' | 'Pistols' | 'Gauntlets' | 'Rectifier';
  element: 'Glacio' | 'Fusion' | 'Electro' | 'Aero' | 'Spectro' | 'Havoc';
  roles: string[];
  version: string;
}