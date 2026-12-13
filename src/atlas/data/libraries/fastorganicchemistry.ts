import type { JsLibrary } from '../../types/atlas';
import { PILLARS_1_TO_3 } from './fastorganicchemistry-part1';
import { PILLARS_4_TO_7 } from './fastorganicchemistry-part2';

const majorGroups = [...PILLARS_1_TO_3, ...PILLARS_4_TO_7];

const groupCount = majorGroups.reduce((sum, mg) => sum + mg.groups.length, 0);
const itemCount = majorGroups.reduce(
  (sum, mg) => sum + mg.groups.reduce((gSum, g) => gSum + g.items.length, 0),
  0,
);

export const fastOrganicChemistryLibrary: JsLibrary = {
  id: 'fastorganicchemistry',
  name: 'FastOrganicChemistry',
  packageName: 'fastorganicchemistry',
  version: '2.0.0',
  description:
    'Thư viện tính toán thuần (pure functional, deterministic, zero runtime deps) và dựng hình SceneIR đa lớp cho toàn bộ Hóa học Hữu cơ (Đại cương & IR/MS, Hydrocarbon, Alcohol–Phenol, Carbonyl–Carboxylic Acid, Ester–Lipid–Xà phòng, Carbohydrate, Nitrogen & Polymer).',
  majorGroups,
  groupCount,
  itemCount,
};
