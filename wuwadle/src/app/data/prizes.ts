export const TIERS: Record<string, string[]> = {
  rare: [
    'Aalto', 'Baizhi', 'Buling', 'Chixia', 'Danjin', 'Lumi',
    'Mortefi', 'Sanhua', 'Taoqi', 'Yangyang', 'Youhu', 'Yuanwu',
  ],
  superRare: ['Calcharo', 'Encore', 'Jianxin', 'Lingyang', 'Verina'],
  epic: [
    'Brant', 'Cantarella', 'Changli', 'Ciaccona', 'Galbrena', 'Jiyan', 'Lucielle',
    'Lucilla', 'Mornye', 'Qiuyuan', 'Rebecca', 'Roccia', 'Suoming',
    'Xiangli Yao', 'Yinlin', 'Zani', 'Zhezhi',
  ],
  mythic: [
    'Anna', 'Augusta', 'Camellya', 'Carlotta', 'Hiyuki', 'Iuno', 'Lily', 'Lucy',
    'Lupa', 'Luuk Herssen', 'Lynae', 'Phoebe', 'Phrolova', 'Qingxiao',
    'Sigrika', 'Suisui', 'Yangyang Xuanling',
  ],
  legendary: [
    'Aemeath', 'Cartethyia', 'Chisa', 'Denia', 'Hsin', 'Jingran',
    'Jinhsi', 'The Shorekeeper',
  ],
};

export function tierOf(name: string): string | null {
  for (const tier of Object.keys(TIERS)) {
    if (TIERS[tier].includes(name)) {
      return tier;
    }
  }
  return null;
}