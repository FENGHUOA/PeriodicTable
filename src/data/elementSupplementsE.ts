import type { ElementSupplement } from '../types';

export const elementSupplementsE: Record<number, ElementSupplement> = {
  81: {
    isotopes: [
      { name: '铊-203', symbol: '²⁰³Tl', note: '稳定同位素' },
      { name: '铊-205', symbol: '²⁰⁵Tl', note: '稳定同位素' },
      { name: '铊-201', symbol: '²⁰¹Tl', note: '心肌显像' },
    ],
    keyReactions: [
      '2Tl + 2HCl → 2TlCl↓ + H₂↑',
      'Tl³⁺ + 2e⁻ → Tl⁺（强氧化性）',
      '2Tl + O₂ →(加热) Tl₂O',
      '²⁰¹Tl →(电子俘获) ²⁰¹Hg',
    ],
  },
  82: {
    isotopes: [
      { name: '铅-206', symbol: '²⁰⁶Pb', note: '铀系终产物' },
      { name: '铅-207', symbol: '²⁰⁷Pb', note: '锕铀系终产物' },
      { name: '铅-210', symbol: '²¹⁰Pb', note: '放射性' },
    ],
    keyReactions: [
      'Pb + PbO₂ + 2H₂SO₄ ⇌(放电/充电) 2PbSO₄ + 2H₂O',
      'Pb²⁺ + SO₄²⁻ → PbSO₄↓（白色）',
      'PbO₂ + 4HCl(浓) →(加热) PbCl₂ + Cl₂↑ + 2H₂O',
      '2Pb(NO₃)₂ →(加热) 2PbO + 4NO₂↑ + O₂↑',
    ],
  },
  83: {
    isotopes: [
      { name: '铋-209', symbol: '²⁰⁹Bi', note: '近稳定' },
      { name: '铋-210', symbol: '²¹⁰Bi', note: 'β放射' },
      { name: '铋-213', symbol: '²¹³Bi', note: '医用α源' },
    ],
    keyReactions: [
      '2Bi + 3Cl₂ →(点燃) 2BiCl₃',
      'Bi₂O₃ + 6HNO₃ → 2Bi(NO₃)₃ + 3H₂O',
      'Bi(NO₃)₃ + H₂O → BiONO₃↓ + 2HNO₃（水解）',
      '²⁰⁹Bi →(极慢α) ²⁰⁵Tl',
    ],
  },
  84: {
    isotopes: [
      { name: '钋-210', symbol: '²¹⁰Po', note: '强α放射' },
      { name: '钋-209', symbol: '²⁰⁹Po', note: '半衰期较长' },
    ],
    keyReactions: [
      '²¹⁰Po → ²⁰⁶Pb + ⁴He（α衰变）',
      '²⁰⁹Bi + ¹n → ²¹⁰Bi →(β⁻) ²¹⁰Po',
      'Po + H₂ →(加热) H₂Po',
    ],
  },
  85: {
    isotopes: [
      { name: '砹-210', symbol: '²¹⁰At', note: '人工合成' },
      { name: '砹-211', symbol: '²¹¹At', note: '靶向治疗' },
    ],
    keyReactions: [
      '²⁰⁹Bi + ⁴He → ²¹¹At + 2¹n',
      '²¹¹At → ²⁰⁷Bi + ⁴He（α衰变）',
      '2HAt →(自发) H₂ + At₂（不稳定）',
    ],
  },
  86: {
    isotopes: [
      { name: '氡-222', symbol: '²²²Rn', note: '铀系，室内污染' },
      { name: '氡-220', symbol: '²²⁰Rn', note: '钍系产物' },
    ],
    keyReactions: [
      '²²²Rn → ²¹⁸Po + ⁴He（α衰变）',
      '²²⁶Ra → ²²²Rn + ⁴He',
      'Rn + F₂ → RnF₂（极少数稀有气体化合物）',
    ],
  },
  87: {
    isotopes: [
      { name: '钫-223', symbol: '²²³Fr', note: '天然最重碱金属' },
    ],
    keyReactions: [
      '²²⁷Ac → ²²³Fr + ⁴He（α衰变）',
      '²²³Fr → ²²³Ra + e⁻（β⁻衰变）',
      '2Fr + 2H₂O → 2FrOH + H₂↑（推测剧烈）',
    ],
  },
  88: {
    isotopes: [
      { name: '镭-226', symbol: '²²⁶Ra', note: '主要天然核素' },
      { name: '镭-228', symbol: '²²⁸Ra', note: '钍系产物' },
    ],
    keyReactions: [
      '²²⁶Ra → ²²²Rn + ⁴He（α衰变）',
      'Ra + 2H₂O → Ra(OH)₂ + H₂↑',
      'Ra²⁺ + SO₄²⁻ → RaSO₄↓（难溶）',
    ],
  },
  89: {
    isotopes: [
      { name: '锕-227', symbol: '²²⁷Ac', note: '锕系之首' },
      { name: '锕-225', symbol: '²²⁵Ac', note: '医用α治疗' },
    ],
    keyReactions: [
      '²²⁷Ac → ²²⁷Th + e⁻（β⁻衰变）',
      '²²⁵Ac → ²²¹Fr + ⁴He',
      '²²⁶Ra + ¹n →(β⁻) ²²⁷Ac（人工制备）',
    ],
  },
  90: {
    isotopes: [
      { name: '钍-232', symbol: '²³²Th', note: '天然核燃料' },
      { name: '钍-230', symbol: '²³⁰Th', note: '铀系产物' },
    ],
    keyReactions: [
      '²³²Th → ²²⁸Ra + ⁴He（α衰变）',
      'Th + O₂ →(加热) ThO₂',
      'ThO₂ + 4HF → ThF₄ + 2H₂O',
      '²³²Th + ¹n → ²³³Th →(β⁻) ²³³Pa →(β⁻) ²³³U',
    ],
  },
  91: {
    isotopes: [
      { name: '镤-231', symbol: '²³¹Pa', note: '最稳定核素' },
    ],
    keyReactions: [
      '²³¹Pa → ²²⁷Ac + ⁴He（α衰变）',
      '²³⁵U → ²³¹Th + ⁴He →(β⁻) ²³¹Pa',
      'Pa₂O₅ + H₂ →(高温) 2PaO₂ + H₂O',
    ],
  },
  92: {
    isotopes: [
      { name: '铀-235', symbol: '²³⁵U', note: '可裂变核燃料' },
      { name: '铀-238', symbol: '²³⁸U', note: '丰度最高' },
      { name: '铀-234', symbol: '²³⁴U', note: '痕量存在' },
    ],
    keyReactions: [
      '²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + 3¹n（裂变）',
      '²³⁸U → ²³⁴Th + ⁴He（α衰变）',
      'UO₂ + 4HF → UF₄ + 2H₂O',
      'UF₄ + F₂ →(加热) UF₆（浓缩用）',
    ],
  },
  93: {
    isotopes: [
      { name: '镎-237', symbol: '²³⁷Np', note: '最稳定核素' },
      { name: '镎-239', symbol: '²³⁹Np', note: '短寿命中间体' },
    ],
    keyReactions: [
      '²³⁸U + ¹n → ²³⁹U →(β⁻) ²³⁹Np',
      '²³⁹Np →(β⁻) ²³⁹Pu + e⁻',
      '²³⁷Np → ²³³Pa + ⁴He（α衰变）',
    ],
  },
  94: {
    isotopes: [
      { name: '钚-239', symbol: '²³⁹Pu', note: '核燃料' },
      { name: '钚-238', symbol: '²³⁸Pu', note: '同位素电池' },
    ],
    keyReactions: [
      '²³⁹Pu + ¹n → 裂变产物 + 2~3¹n（链式反应）',
      '²³⁸Pu → ²³⁴U + ⁴He（释热）',
      '²³⁹U →(β⁻) ²³⁹Np →(β⁻) ²³⁹Pu',
    ],
  },
  95: {
    isotopes: [
      { name: '镅-241', symbol: '²⁴¹Am', note: '烟雾报警器' },
      { name: '镅-243', symbol: '²⁴³Am', note: '半衰期最长' },
    ],
    keyReactions: [
      '²⁴¹Am → ²³⁷Np + ⁴He（α衰变）',
      '²⁴¹Pu →(β⁻) ²⁴¹Am',
      '²⁴¹Am + ⁴He → ²⁴³Bk + 2¹n',
    ],
  },
  96: {
    isotopes: [
      { name: '锔-244', symbol: '²⁴⁴Cm', note: '常用α源' },
      { name: '锔-247', symbol: '²⁴⁷Cm', note: '半衰期最长' },
    ],
    keyReactions: [
      '²⁴⁴Cm → ²⁴⁰Pu + ⁴He（α衰变）',
      '²⁴²Pu + ⁴He → ²⁴⁵Cm + ¹n',
      '²⁴⁴Cm →(自发裂变) 碎片 + 中子',
    ],
  },
  97: {
    isotopes: [
      { name: '锫-247', symbol: '²⁴⁷Bk', note: '最稳定核素' },
      { name: '锫-249', symbol: '²⁴⁹Bk', note: '合成超重元素靶材' },
    ],
    keyReactions: [
      '²⁴¹Am + ⁴He → ²⁴³Bk + 2¹n',
      '²⁴⁹Bk →(β⁻) ²⁴⁹Cf',
      '²⁴⁷Bk → ²⁴³Am + ⁴He',
    ],
  },
  98: {
    isotopes: [
      { name: '锎-252', symbol: '²⁵²Cf', note: '强中子源' },
      { name: '锎-249', symbol: '²⁴⁹Cf', note: '半衰期较长' },
    ],
    keyReactions: [
      '²⁵²Cf → ²⁴⁸Cm + ⁴He（α衰变）',
      '²⁵²Cf →(自发裂变) ¹⁴²Ba + ¹⁰⁶Mo + 4¹n',
      '²⁴⁹Bk →(β⁻) ²⁴⁹Cf',
    ],
  },
  99: {
    isotopes: [
      { name: '锿-253', symbol: '²⁵³Es', note: '首次发现核素' },
      { name: '锿-252', symbol: '²⁵²Es', note: '半衰期最长' },
    ],
    keyReactions: [
      '²³⁸U + 15¹n →(多次俘获与β⁻) ²⁵³Es',
      '²⁵³Es → ²⁴⁹Bk + ⁴He',
      '²⁵³Es + ⁴He → ²⁵⁶Md + ¹n',
    ],
  },
  100: {
    isotopes: [
      { name: '镄-257', symbol: '²⁵⁷Fm', note: '半衰期最长' },
      { name: '镄-255', symbol: '²⁵⁵Fm', note: '氢弹沉降物中发现' },
    ],
    keyReactions: [
      '²⁵³Es + ¹n →(β⁻) ²⁵⁴Fm（中子俘获链）',
      '²⁵⁷Fm → ²⁵³Cf + ⁴He',
      '²⁵⁸Fm →(自发裂变) 碎片 + 中子',
    ],
  },
};
