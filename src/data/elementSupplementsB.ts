import type { ElementSupplement } from '../types';

export const elementSupplementsB: Record<number, ElementSupplement> = {
  21: {
    isotopes: [
      { name: '钪-45', symbol: '⁴⁵Sc', note: '唯一稳定同位素' },
      { name: '钪-46', symbol: '⁴⁶Sc', note: '放射性示踪' },
    ],
    keyReactions: [
      'Sc₂O₃ + 6HCl → 2ScCl₃ + 3H₂O',
      '2Sc + 6HCl → 2ScCl₃ + 3H₂↑',
      'Sc₂O₃ + 3H₂ →(高温) 2Sc + 3H₂O',
    ],
  },
  22: {
    isotopes: [
      { name: '钛-48', symbol: '⁴⁸Ti', note: '丰度约74%' },
      { name: '钛-46', symbol: '⁴⁶Ti', note: '稳定同位素' },
      { name: '钛-44', symbol: '⁴⁴Ti', note: '放射性核素' },
    ],
    keyReactions: [
      'TiO₂ + 2C + 2Cl₂ →(高温) TiCl₄ + 2CO',
      'TiCl₄ + 2Mg →(高温) Ti + 2MgCl₂',
      'Ti + 2Cl₂ →(点燃) TiCl₄',
      'TiO₂ + 2H₂SO₄(浓) →(加热) Ti(SO₄)₂ + 2H₂O',
    ],
  },
  23: {
    isotopes: [
      { name: '钒-51', symbol: '⁵¹V', note: '丰度约99.8%' },
      { name: '钒-50', symbol: '⁵⁰V', note: '弱放射性' },
    ],
    keyReactions: [
      '2V₂O₅ + 5C →(高温) 4V + 5CO₂↑',
      'V₂O₅ + 2NaOH → 2NaVO₃ + H₂O',
      '2SO₂ + O₂ ⇌(V₂O₅催化,450℃) 2SO₃',
    ],
  },
  24: {
    isotopes: [
      { name: '铬-52', symbol: '⁵²Cr', note: '丰度约83.8%' },
      { name: '铬-53', symbol: '⁵³Cr', note: '稳定同位素' },
      { name: '铬-51', symbol: '⁵¹Cr', note: '医用放射性' },
    ],
    keyReactions: [
      'Cr₂O₃ + 2Al →(高温) 2Cr + Al₂O₃',
      'Cr₂O₇²⁻ + 14H⁺ + 6Fe²⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O',
      '2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O',
      'Cr₂O₇²⁻ + 3SO₂ + 2H⁺ → 2Cr³⁺ + 3SO₄²⁻ + H₂O',
    ],
  },
  25: {
    isotopes: [
      { name: '锰-55', symbol: '⁵⁵Mn', note: '唯一稳定同位素' },
      { name: '锰-54', symbol: '⁵⁴Mn', note: '放射性示踪' },
    ],
    keyReactions: [
      '2KMnO₄ →(加热) K₂MnO₄ + MnO₂ + O₂↑',
      'MnO₂ + 4HCl(浓) →(加热) MnCl₂ + Cl₂↑ + 2H₂O',
      '2MnO₄⁻ + 5H₂C₂O₄ + 6H⁺ → 2Mn²⁺ + 10CO₂↑ + 8H₂O',
      '2H₂O₂ →(MnO₂催化) 2H₂O + O₂↑',
    ],
  },
  26: {
    isotopes: [
      { name: '铁-56', symbol: '⁵⁶Fe', note: '丰度约91.8%' },
      { name: '铁-54', symbol: '⁵⁴Fe', note: '稳定同位素' },
      { name: '铁-55', symbol: '⁵⁵Fe', note: '放射性核素' },
    ],
    keyReactions: [
      'Fe + CuSO₄ → FeSO₄ + Cu',
      '3Fe + 4H₂O(g) →(高温) Fe₃O₄ + 4H₂',
      'Fe₂O₃ + 3CO →(高温) 2Fe + 3CO₂',
      '2FeCl₃ + Fe → 3FeCl₂',
    ],
  },
  27: {
    isotopes: [
      { name: '钴-59', symbol: '⁵⁹Co', note: '唯一稳定同位素' },
      { name: '钴-60', symbol: '⁶⁰Co', note: '放疗放射源' },
    ],
    keyReactions: [
      'Co + 2HCl → CoCl₂ + H₂↑',
      '2Co + O₂ →(加热) 2CoO',
      'CoCl₂ + 2NaOH → Co(OH)₂↓ + 2NaCl',
    ],
  },
  28: {
    isotopes: [
      { name: '镍-58', symbol: '⁵⁸Ni', note: '丰度约68%' },
      { name: '镍-60', symbol: '⁶⁰Ni', note: '稳定同位素' },
    ],
    keyReactions: [
      'Ni + H₂SO₄(稀) → NiSO₄ + H₂↑',
      'Ni + 4CO →(50-80℃) Ni(CO)₄',
      'Ni(OH)₂ + 2HCl → NiCl₂ + 2H₂O',
    ],
  },
  29: {
    isotopes: [
      { name: '铜-63', symbol: '⁶³Cu', note: '丰度约69%' },
      { name: '铜-65', symbol: '⁶⁵Cu', note: '稳定同位素' },
    ],
    keyReactions: [
      'Cu + 2H₂SO₄(浓) →(加热) CuSO₄ + SO₂↑ + 2H₂O',
      '3Cu + 8HNO₃(稀) → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O',
      'Cu + 4HNO₃(浓) → Cu(NO₃)₂ + 2NO₂↑ + 2H₂O',
      '2Cu + O₂ + CO₂ + H₂O → Cu₂(OH)₂CO₃',
    ],
  },
  30: {
    isotopes: [
      { name: '锌-64', symbol: '⁶⁴Zn', note: '丰度约49%' },
      { name: '锌-66', symbol: '⁶⁶Zn', note: '稳定同位素' },
    ],
    keyReactions: [
      'Zn + H₂SO₄(稀) → ZnSO₄ + H₂↑',
      'Zn + 2NaOH → Na₂ZnO₂ + H₂↑',
      'Zn + CuSO₄ → ZnSO₄ + Cu',
      'ZnO + 2HCl → ZnCl₂ + H₂O',
    ],
  },
  31: {
    isotopes: [
      { name: '镓-69', symbol: '⁶⁹Ga', note: '丰度约60%' },
      { name: '镓-71', symbol: '⁷¹Ga', note: '稳定同位素' },
    ],
    keyReactions: [
      '2Ga + 6HCl → 2GaCl₃ + 3H₂↑',
      '2Ga + 2NaOH + 2H₂O → 2NaGaO₂ + 3H₂↑',
      'GaAs →(高温分解) Ga + As',
    ],
  },
  32: {
    isotopes: [
      { name: '锗-74', symbol: '⁷⁴Ge', note: '丰度约36%' },
      { name: '锗-72', symbol: '⁷²Ge', note: '稳定同位素' },
    ],
    keyReactions: [
      'GeO₂ + 2H₂ →(高温) Ge + 2H₂O',
      'Ge + 2Cl₂ →(加热) GeCl₄',
      'GeCl₄ + 2H₂O → GeO₂ + 4HCl',
    ],
  },
  33: {
    isotopes: [
      { name: '砷-75', symbol: '⁷⁵As', note: '唯一稳定同位素' },
      { name: '砷-74', symbol: '⁷⁴As', note: '放射性示踪' },
    ],
    keyReactions: [
      'As₂O₃ + 6Zn + 6H₂SO₄ → 2AsH₃↑ + 6ZnSO₄ + 3H₂O',
      '2As + 3Cl₂ →(加热) 2AsCl₃',
      'As₂O₃ + 6NaOH → 2Na₃AsO₃ + 3H₂O',
    ],
  },
  34: {
    isotopes: [
      { name: '硒-80', symbol: '⁸⁰Se', note: '丰度约50%' },
      { name: '硒-78', symbol: '⁷⁸Se', note: '稳定同位素' },
    ],
    keyReactions: [
      'Se + O₂ →(点燃) SeO₂',
      'H₂ + Se ⇌(加热) H₂Se',
      'SeO₂ + 2SO₂ + 2H₂O → Se + 2H₂SO₄',
    ],
  },
  35: {
    isotopes: [
      { name: '溴-79', symbol: '⁷⁹Br', note: '丰度约50.7%' },
      { name: '溴-81', symbol: '⁸¹Br', note: '稳定同位素' },
    ],
    keyReactions: [
      'Cl₂ + 2NaBr → 2NaCl + Br₂',
      'Br₂ + H₂O ⇌ HBr + HBrO',
      'Br₂ + 2NaOH → NaBr + NaBrO + H₂O',
      'Ag⁺ + Br⁻ → AgBr↓(淡黄色)',
    ],
  },
  36: {
    isotopes: [
      { name: '氪-84', symbol: '⁸⁴Kr', note: '丰度约57%' },
      { name: '氪-86', symbol: '⁸⁶Kr', note: '曾定义米基准' },
    ],
    keyReactions: [
      'Kr + F₂ →(放电) KrF₂',
      'KrF₂ + H₂O → Kr + 2HF + ½O₂',
    ],
  },
  37: {
    isotopes: [
      { name: '铷-85', symbol: '⁸⁵Rb', note: '丰度约72%' },
      { name: '铷-87', symbol: '⁸⁷Rb', note: '弱放射性' },
    ],
    keyReactions: [
      '2Rb + 2H₂O → 2RbOH + H₂↑',
      'Rb + O₂ →(点燃) RbO₂',
      '2RbCl →(熔融电解) 2Rb + Cl₂↑',
    ],
  },
  38: {
    isotopes: [
      { name: '锶-88', symbol: '⁸⁸Sr', note: '丰度约82.6%' },
      { name: '锶-90', symbol: '⁹⁰Sr', note: '裂变放射性' },
    ],
    keyReactions: [
      'Sr + 2H₂O → Sr(OH)₂ + H₂↑',
      '2Sr + O₂ →(点燃) 2SrO',
      'SrCO₃ →(高温) SrO + CO₂↑',
    ],
  },
  39: {
    isotopes: [
      { name: '钇-89', symbol: '⁸⁹Y', note: '唯一稳定同位素' },
      { name: '钇-90', symbol: '⁹⁰Y', note: '医用放射源' },
    ],
    keyReactions: [
      'Y₂O₃ + 6HCl → 2YCl₃ + 3H₂O',
      '2Y + 6HCl → 2YCl₃ + 3H₂↑',
      'Y₂O₃ + 3H₂ →(高温) 2Y + 3H₂O',
    ],
  },
  40: {
    isotopes: [
      { name: '锆-90', symbol: '⁹⁰Zr', note: '丰度约51%' },
      { name: '锆-91', symbol: '⁹¹Zr', note: '稳定同位素' },
    ],
    keyReactions: [
      'ZrSiO₄ + 4NaOH →(高温) Na₂ZrO₃ + Na₂SiO₃ + 2H₂O',
      'ZrO₂ + 2C + 2Cl₂ →(高温) ZrCl₄ + 2CO',
      'ZrCl₄ + 2Mg →(高温) Zr + 2MgCl₂',
    ],
  },
};
