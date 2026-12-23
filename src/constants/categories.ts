import type { CategoryId, StateId } from '../types';

export interface CategoryMeta {
  label: string;
  color: string;
}

export const CATEGORY_META: Record<CategoryId, CategoryMeta> = {
  'alkali-metal': { label: '碱金属', color: '#ff5c8a' },
  'alkaline-earth': { label: '碱土金属', color: '#ff9f45' },
  'transition-metal': { label: '过渡金属', color: '#4cc9f0' },
  'post-transition': { label: '贫金属', color: '#5e8bff' },
  metalloid: { label: '类金属', color: '#b388ff' },
  nonmetal: { label: '非金属', color: '#39ff88' },
  halogen: { label: '卤素', color: '#ffd166' },
  'noble-gas': { label: '稀有气体', color: '#e879f9' },
  lanthanide: { label: '镧系', color: '#f472b6' },
  actinide: { label: '锕系', color: '#fb7185' },
};

export const CATEGORY_ORDER: CategoryId[] = [
  'alkali-metal',
  'alkaline-earth',
  'transition-metal',
  'post-transition',
  'metalloid',
  'nonmetal',
  'halogen',
  'noble-gas',
  'lanthanide',
  'actinide',
];

export const STATE_LABELS: Record<StateId, string> = {
  solid: '固态',
  liquid: '液态',
  gas: '气态',
  unknown: '未知',
};

export const BLOCK_LABELS: Record<string, string> = {
  s: 's 区',
  p: 'p 区',
  d: 'd 区',
  f: 'f 区',
};
