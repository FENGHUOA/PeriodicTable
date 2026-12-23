import type { ElementSupplement } from '../types';

export const elementSupplementsA: Record<number, ElementSupplement> = {
  1: {
    isotopes: [
      { name: '氕', symbol: '¹H', note: '普通氢，无中子' },
      { name: '氘', symbol: '²H', note: '重氢，1个中子' },
      { name: '氚', symbol: '³H', note: '超重氢，放射性' },
    ],
    keyReactions: [
      '2H₂ + O₂ →(点燃) 2H₂O',
      'H₂ + CuO →(加热) Cu + H₂O',
      '3H₂ + N₂ ⇌(高温高压催化剂) 2NH₃',
      'H₂ + Cl₂ →(点燃) 2HCl',
    ],
  },
  2: {
    isotopes: [
      { name: '氦-3', symbol: '³He', note: '核聚变燃料' },
      { name: '氦-4', symbol: '⁴He', note: '最常见，稳定' },
    ],
    keyReactions: ['He 化学性质极稳定，几乎不发生反应'],
  },
  3: {
    isotopes: [
      { name: '锂-6', symbol: '⁶Li', note: '核工业原料' },
      { name: '锂-7', symbol: '⁷Li', note: '天然丰度最高' },
    ],
    keyReactions: [
      '4Li + O₂ →(点燃) 2Li₂O',
      '2Li + 2H₂O → 2LiOH + H₂↑',
    ],
  },
  4: {
    isotopes: [{ name: '铍-9', symbol: '⁹Be', note: '唯一稳定同位素' }],
    keyReactions: [
      'Be + 2HCl → BeCl₂ + H₂↑',
      'Be + 2NaOH → Na₂BeO₂ + H₂↑',
    ],
  },
  5: {
    isotopes: [
      { name: '硼-10', symbol: '¹⁰B', note: '吸收中子' },
      { name: '硼-11', symbol: '¹¹B', note: '丰度最高' },
    ],
    keyReactions: ['4B + 3O₂ →(高温) 2B₂O₃', 'B₂O₃ + 3H₂O → 2H₃BO₃'],
  },
  6: {
    isotopes: [
      { name: '碳-12', symbol: '¹²C', note: '相对原子质量标准' },
      { name: '碳-13', symbol: '¹³C', note: '核磁共振用' },
      { name: '碳-14', symbol: '¹⁴C', note: '考古测年' },
    ],
    keyReactions: [
      'C + O₂ →(点燃) CO₂',
      '2C + O₂ →(点燃,不充分) 2CO',
      'C + 2CuO →(高温) 2Cu + CO₂↑',
      'C + H₂O →(高温) CO + H₂',
    ],
  },
  7: {
    isotopes: [
      { name: '氮-14', symbol: '¹⁴N', note: '丰度约99.6%' },
      { name: '氮-15', symbol: '¹⁵N', note: '示踪研究用' },
    ],
    keyReactions: [
      'N₂ + 3H₂ ⇌(高温高压催化剂) 2NH₃',
      'N₂ + O₂ →(放电) 2NO',
      '2NO + O₂ → 2NO₂',
      '3NO₂ + H₂O → 2HNO₃ + NO',
    ],
  },
  8: {
    isotopes: [
      { name: '氧-16', symbol: '¹⁶O', note: '丰度约99.8%' },
      { name: '氧-18', symbol: '¹⁸O', note: '示踪原子' },
    ],
    keyReactions: [
      '2H₂ + O₂ →(点燃) 2H₂O',
      '3Fe + 2O₂ →(点燃) Fe₃O₄',
      '2KMnO₄ →(加热) K₂MnO₄ + MnO₂ + O₂↑',
      '3O₂ ⇌(放电) 2O₃',
    ],
  },
  9: {
    isotopes: [{ name: '氟-19', symbol: '¹⁹F', note: '唯一稳定同位素' }],
    keyReactions: [
      'H₂ + F₂ →(暗处) 2HF',
      '2F₂ + 2H₂O → 4HF + O₂',
    ],
  },
  10: {
    isotopes: [
      { name: '氖-20', symbol: '²⁰Ne', note: '丰度最高' },
      { name: '氖-22', symbol: '²²Ne', note: '稳定同位素' },
    ],
    keyReactions: ['Ne 稀有气体，化学性质极稳定'],
  },
  11: {
    isotopes: [
      { name: '钠-23', symbol: '²³Na', note: '唯一稳定同位素' },
      { name: '钠-24', symbol: '²⁴Na', note: '放射性示踪' },
    ],
    keyReactions: [
      '2Na + 2H₂O → 2NaOH + H₂↑',
      '2Na + O₂ →(点燃) Na₂O₂',
      '2Na₂O₂ + 2H₂O → 4NaOH + O₂↑',
      '2Na₂O₂ + 2CO₂ → 2Na₂CO₃ + O₂',
    ],
  },
  12: {
    isotopes: [
      { name: '镁-24', symbol: '²⁴Mg', note: '丰度最高' },
      { name: '镁-26', symbol: '²⁶Mg', note: '稳定同位素' },
    ],
    keyReactions: [
      '2Mg + O₂ →(点燃) 2MgO',
      '2Mg + CO₂ →(点燃) 2MgO + C',
      'Mg + 2H₂O →(加热) Mg(OH)₂ + H₂↑',
      'MgCl₂(熔融) →(电解) Mg + Cl₂↑',
    ],
  },
  13: {
    isotopes: [{ name: '铝-27', symbol: '²⁷Al', note: '唯一稳定同位素' }],
    keyReactions: [
      '4Al + 3O₂ →(点燃) 2Al₂O₃',
      '2Al + Fe₂O₃ →(高温) 2Fe + Al₂O₃',
      '2Al + 6HCl → 2AlCl₃ + 3H₂↑',
      '2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂↑',
    ],
  },
  14: {
    isotopes: [
      { name: '硅-28', symbol: '²⁸Si', note: '丰度最高' },
      { name: '硅-30', symbol: '³⁰Si', note: '半导体提纯用' },
    ],
    keyReactions: [
      'SiO₂ + 2C →(高温) Si + 2CO↑',
      'SiO₂ + 4HF → SiF₄↑ + 2H₂O',
      'Si + 2NaOH + H₂O → Na₂SiO₃ + 2H₂↑',
    ],
  },
  15: {
    isotopes: [{ name: '磷-31', symbol: '³¹P', note: '唯一稳定同位素' }],
    keyReactions: [
      '4P + 5O₂ →(点燃) 2P₂O₅',
      'P₂O₅ + 3H₂O →(加热) 2H₃PO₄',
      '2P + 3Cl₂ →(点燃) 2PCl₃',
    ],
  },
  16: {
    isotopes: [
      { name: '硫-32', symbol: '³²S', note: '丰度最高' },
      { name: '硫-35', symbol: '³⁵S', note: '放射性示踪' },
    ],
    keyReactions: [
      'S + O₂ →(点燃) SO₂',
      'Fe + S →(加热) FeS',
      '2SO₂ + O₂ ⇌(催化剂,加热) 2SO₃',
      'SO₂ + 2NaOH → Na₂SO₃ + H₂O',
    ],
  },
  17: {
    isotopes: [
      { name: '氯-35', symbol: '³⁵Cl', note: '丰度约75%' },
      { name: '氯-37', symbol: '³⁷Cl', note: '丰度约25%' },
    ],
    keyReactions: [
      'Cl₂ + H₂O ⇌ HCl + HClO',
      'H₂ + Cl₂ →(点燃) 2HCl',
      'MnO₂ + 4HCl(浓) →(加热) MnCl₂ + Cl₂↑ + 2H₂O',
      '2NaCl + 2H₂O →(电解) 2NaOH + H₂↑ + Cl₂↑',
    ],
  },
  18: {
    isotopes: [
      { name: '氩-40', symbol: '⁴⁰Ar', note: '丰度最高' },
      { name: '氩-36', symbol: '³⁶Ar', note: '少量存在' },
    ],
    keyReactions: ['Ar 稀有气体，用作保护气，几乎不反应'],
  },
  19: {
    isotopes: [
      { name: '钾-39', symbol: '³⁹K', note: '丰度最高' },
      { name: '钾-40', symbol: '⁴⁰K', note: '天然放射性' },
    ],
    keyReactions: [
      '2K + 2H₂O → 2KOH + H₂↑',
      '2K + O₂ →(点燃) K₂O₂',
      '4K + O₂ →(缓慢氧化) 2K₂O',
    ],
  },
  20: {
    isotopes: [
      { name: '钙-40', symbol: '⁴⁰Ca', note: '丰度最高' },
      { name: '钙-44', symbol: '⁴⁴Ca', note: '稳定同位素' },
    ],
    keyReactions: [
      'CaCO₃ →(高温) CaO + CO₂↑',
      'CaO + H₂O → Ca(OH)₂',
      'Ca + 2H₂O → Ca(OH)₂ + H₂↑',
      'Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O',
    ],
  },
};
