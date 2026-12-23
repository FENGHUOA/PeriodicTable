export type CategoryId =
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export type BlockId = 's' | 'p' | 'd' | 'f';

export type StateId = 'solid' | 'liquid' | 'gas' | 'unknown';

export type SortMode = 'atomicNumber' | 'name' | 'mass';

export interface ElementBasic {
  id: number;
  symbol: string;
  name: string;
  nameCn: string;
  atomicNumber: number;
  atomicMass: number;
  period: number;
  group: number;
  block: BlockId;
  category: CategoryId;
  state: StateId;
  xpos: number;
  ypos: number;
  electronConfiguration: string;
  valenceElectrons: number | null;
}

export interface RelatedCompound {
  name: string;
  formula: string;
  note: string;
}

export interface IsotopeInfo {
  name: string;
  symbol: string;
  note: string;
}

export interface ElementSupplement {
  isotopes: IsotopeInfo[];
  keyReactions: string[];
}

export interface ElementDetail {
  isotopes?: IsotopeInfo[];
  keyReactions?: string[];
  commonOxidationStates: string[];
  meltingPoint: number | null;
  boilingPoint: number | null;
  density: number | null;
  electronegativity: number | null;
  firstIonizationEnergy: number | null;
  description: string;
  uses: string[];
  history: string;
  safety: string;
  examPoints: string[];
  commonMistakes: string[];
  inferenceClues: string[];
  relatedCompounds: RelatedCompound[];
}

export interface ChemicalElement extends ElementBasic {
  pinyin: string;
  detail: ElementDetail | null;
}
