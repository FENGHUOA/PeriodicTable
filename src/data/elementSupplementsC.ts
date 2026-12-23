import type { ElementSupplement } from '../types';

export const elementSupplementsC: Record<number, ElementSupplement> = {
  41: {
    isotopes: [
      { name: '铌-93', symbol: '⁹³Nb', note: '唯一稳定同位素' },
      { name: '铌-94', symbol: '⁹⁴Nb', note: '放射性，示踪用' },
    ],
    keyReactions: [
      '2Nb + 5Cl₂ →(加热) 2NbCl₅',
      'Nb₂O₅ + 5H₂ →(高温) 2Nb + 5H₂O',
      'Nb₂O₅ + 7H₂ →(高温) 2Nb + 7H₂O（分步还原）',
    ],
  },
  42: {
    isotopes: [
      { name: '钼-98', symbol: '⁹⁸Mo', note: '丰度最高稳定核素' },
      { name: '钼-99', symbol: '⁹⁹Mo', note: '医用同位素母体' },
    ],
    keyReactions: [
      '2MoS₂ + 7O₂ →(高温) 2MoO₃ + 4SO₂',
      'MoO₃ + 3H₂ →(高温) Mo + 3H₂O',
      'MoO₃ + 2NH₃·H₂O → (NH₄)₂MoO₄ + H₂O',
    ],
  },
  43: {
    isotopes: [
      { name: '锝-99', symbol: '⁹⁹Tc', note: '裂变产物，长寿命' },
      { name: '锝-99m', symbol: '⁹⁹ᵐTc', note: '医学显像常用' },
    ],
    keyReactions: [
      '2Tc + 7O₂ →(加热) 2Tc₂O₇',
      'Tc₂O₇ + H₂O → 2HTcO₄',
      'HTcO₄ + NaOH → NaTcO₄ + H₂O',
    ],
  },
  44: {
    isotopes: [
      { name: '钌-102', symbol: '¹⁰²Ru', note: '丰度最高稳定核素' },
      { name: '钌-106', symbol: '¹⁰⁶Ru', note: '放射性，治疗用' },
    ],
    keyReactions: [
      'Ru + 2O₂ →(高温) RuO₄（气态）',
      'RuO₄ + 2KOH → K₂RuO₄ + H₂O + O₂↑',
      '2RuCl₃ + 3Zn →(高温) 2Ru + 3ZnCl₂',
    ],
  },
  45: {
    isotopes: [
      { name: '铑-103', symbol: '¹⁰³Rh', note: '唯一稳定同位素' },
      { name: '铑-101', symbol: '¹⁰¹Rh', note: '放射性同位素' },
    ],
    keyReactions: [
      '4Rh + 3O₂ →(高温) 2Rh₂O₃',
      '2Rh₂O₃ →(高温) 4Rh + 3O₂↑',
      'Rh₂O₃ + 6HCl →(加热) 2RhCl₃ + 3H₂O',
    ],
  },
  46: {
    isotopes: [
      { name: '钯-106', symbol: '¹⁰⁶Pd', note: '丰度最高稳定核素' },
      { name: '钯-107', symbol: '¹⁰⁷Pd', note: '长寿命放射性' },
    ],
    keyReactions: [
      'Pd + Cl₂ →(加热) PdCl₂',
      'PdCl₂ + CO + H₂O → Pd↓ + CO₂ + 2HCl（检验CO）',
      'Pd + 4HNO₃(浓) →(加热) Pd(NO₃)₂ + 2NO₂↑ + 2H₂O',
    ],
  },
  47: {
    isotopes: [
      { name: '银-107', symbol: '¹⁰⁷Ag', note: '稳定，丰度约52%' },
      { name: '银-109', symbol: '¹⁰⁹Ag', note: '稳定同位素' },
      { name: '银-110m', symbol: '¹¹⁰ᵐAg', note: '放射性示踪' },
    ],
    keyReactions: [
      'Ag⁺ + Cl⁻ → AgCl↓',
      '2AgBr →(光照) 2Ag + Br₂',
      '3Ag + 4HNO₃(稀) → 3AgNO₃ + NO↑ + 2H₂O',
      'CH₃CHO + 2Ag(NH₃)₂OH →(水浴加热) CH₃COONH₄ + 2Ag↓ + 3NH₃ + H₂O',
    ],
  },
  48: {
    isotopes: [
      { name: '镉-114', symbol: '¹¹⁴Cd', note: '丰度最高稳定核素' },
      { name: '镉-113m', symbol: '¹¹³ᵐCd', note: '放射性同位素' },
    ],
    keyReactions: [
      'Cd + S →(加热) CdS',
      'Cd²⁺ + S²⁻ → CdS↓（黄色）',
      'Cd + 2HCl → CdCl₂ + H₂↑',
    ],
  },
  49: {
    isotopes: [
      { name: '铟-115', symbol: '¹¹⁵In', note: '极弱放射性' },
      { name: '铟-113', symbol: '¹¹³In', note: '稳定同位素' },
    ],
    keyReactions: [
      '4In + 3O₂ →(加热) 2In₂O₃',
      '2In + 6HCl →(加热) 2InCl₃ + 3H₂↑',
      'In₂O₃ + 3H₂ →(高温) 2In + 3H₂O',
    ],
  },
  50: {
    isotopes: [
      { name: '锡-120', symbol: '¹²⁰Sn', note: '丰度最高稳定核素' },
      { name: '锡-113', symbol: '¹¹³Sn', note: '医用放射性' },
    ],
    keyReactions: [
      'Sn + 2HCl → SnCl₂ + H₂↑',
      'Sn + 2Cl₂ →(加热) SnCl₄',
      'SnO₂ + 2C →(高温) Sn + 2CO↑',
      'SnCl₂ + 2FeCl₃ → SnCl₄ + 2FeCl₂',
    ],
  },
  51: {
    isotopes: [
      { name: '锑-121', symbol: '¹²¹Sb', note: '稳定，丰度约57%' },
      { name: '锑-123', symbol: '¹²³Sb', note: '稳定同位素' },
    ],
    keyReactions: [
      '2Sb + 3Cl₂ →(加热) 2SbCl₃',
      '2Sb₂S₃ + 9O₂ →(高温) 2Sb₂O₃ + 6SO₂',
      'Sb₂O₃ + 3C →(高温) 2Sb + 3CO↑',
    ],
  },
  52: {
    isotopes: [
      { name: '碲-130', symbol: '¹³⁰Te', note: '丰度最高，极弱放射' },
      { name: '碲-128', symbol: '¹²⁸Te', note: '半衰期极长' },
    ],
    keyReactions: [
      'Te + O₂ →(加热) TeO₂',
      'TeO₂ + 2NaOH → Na₂TeO₃ + H₂O',
      'Te + H₂ →(高温) H₂Te',
    ],
  },
  53: {
    isotopes: [
      { name: '碘-127', symbol: '¹²⁷I', note: '唯一稳定同位素' },
      { name: '碘-131', symbol: '¹³¹I', note: '医用，治疗甲状腺' },
      { name: '碘-125', symbol: '¹²⁵I', note: '放射免疫分析' },
    ],
    keyReactions: [
      'Cl₂ + 2KI → 2KCl + I₂',
      'I₂ + 淀粉 → 蓝色物质（特征检验）',
      'H₂ + I₂ ⇌(加热) 2HI',
      '2NaI + Cl₂ → 2NaCl + I₂（海水提碘）',
    ],
  },
  54: {
    isotopes: [
      { name: '氙-132', symbol: '¹³²Xe', note: '丰度最高稳定核素' },
      { name: '氙-136', symbol: '¹³⁶Xe', note: '稳定同位素' },
    ],
    keyReactions: [
      'Xe + F₂ →(光照) XeF₂',
      'Xe + 2F₂ →(加热加压) XeF₄',
      'XeF₂ + H₂O → Xe↑ + 2HF + ½O₂↑',
    ],
  },
  55: {
    isotopes: [
      { name: '铯-133', symbol: '¹³³Cs', note: '唯一稳定，定义秒' },
      { name: '铯-137', symbol: '¹³⁷Cs', note: '裂变产物，放射源' },
    ],
    keyReactions: [
      '2Cs + 2H₂O → 2CsOH + H₂↑（剧烈爆炸）',
      '4Cs + O₂ → 2Cs₂O',
      '2Cs + Cl₂ → 2CsCl',
    ],
  },
  56: {
    isotopes: [
      { name: '钡-138', symbol: '¹³⁸Ba', note: '丰度最高稳定核素' },
      { name: '钡-137m', symbol: '¹³⁷ᵐBa', note: '教学放射源' },
    ],
    keyReactions: [
      'Ba²⁺ + SO₄²⁻ → BaSO₄↓',
      'BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑',
      '2Ba + O₂ →(加热) 2BaO',
      'Ba(OH)₂ + CO₂ → BaCO₃↓ + H₂O',
    ],
  },
  57: {
    isotopes: [
      { name: '镧-139', symbol: '¹³⁹La', note: '唯一稳定同位素' },
      { name: '镧-140', symbol: '¹⁴⁰La', note: '放射性示踪' },
    ],
    keyReactions: [
      '2La + 6HCl → 2LaCl₃ + 3H₂↑',
      '4La + 3O₂ →(加热) 2La₂O₃',
      'La₂O₃ + 6HCl → 2LaCl₃ + 3H₂O',
    ],
  },
  58: {
    isotopes: [
      { name: '铈-140', symbol: '¹⁴⁰Ce', note: '丰度最高稳定核素' },
      { name: '铈-144', symbol: '¹⁴⁴Ce', note: '裂变产物' },
    ],
    keyReactions: [
      'Ce + 4HNO₃(浓) → Ce(NO₃)₄ + NO₂↑ + 2H₂O',
      'Ce⁴⁺ + Fe²⁺ → Ce³⁺ + Fe³⁺（氧化还原滴定）',
      '2CeO₂ + 8HCl →(加热) 2CeCl₃ + Cl₂↑ + 4H₂O',
    ],
  },
  59: {
    isotopes: [
      { name: '镨-141', symbol: '¹⁴¹Pr', note: '唯一稳定同位素' },
      { name: '镨-143', symbol: '¹⁴³Pr', note: '放射性同位素' },
    ],
    keyReactions: [
      '2Pr + 6HCl → 2PrCl₃ + 3H₂↑',
      '4Pr + 3O₂ →(加热) 2Pr₂O₃',
      'Pr₂O₃ + 6HCl → 2PrCl₃ + 3H₂O',
    ],
  },
  60: {
    isotopes: [
      { name: '钕-142', symbol: '¹⁴²Nd', note: '丰度最高稳定核素' },
      { name: '钕-144', symbol: '¹⁴⁴Nd', note: '极弱放射性' },
    ],
    keyReactions: [
      '2Nd + 6HCl → 2NdCl₃ + 3H₂↑',
      '4Nd + 3O₂ →(加热) 2Nd₂O₃',
      'Nd₂O₃ + 6HCl → 2NdCl₃ + 3H₂O',
    ],
  },
};
