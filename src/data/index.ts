import { elementsCore } from './elementsCore';
import { elementDetailsA } from './elementDetailsA';
import { elementDetailsB } from './elementDetailsB';
import { elementDetailsC } from './elementDetailsC';
import { elementDetailsD } from './elementDetailsD';
import { elementDetailsE } from './elementDetailsE';
import { elementDetailsF } from './elementDetailsF';
import { elementSupplementsA } from './elementSupplementsA';
import { elementSupplementsB } from './elementSupplementsB';
import { elementSupplementsC } from './elementSupplementsC';
import { elementSupplementsD } from './elementSupplementsD';
import { elementSupplementsE } from './elementSupplementsE';
import { elementSupplementsF } from './elementSupplementsF';
import { elementPinyin } from './elementPinyin';
import type { ChemicalElement, ElementDetail, ElementSupplement } from '../types';

const supplementMap: Record<number, ElementSupplement> = {
  ...elementSupplementsA,
  ...elementSupplementsB,
  ...elementSupplementsC,
  ...elementSupplementsD,
  ...elementSupplementsE,
  ...elementSupplementsF,
};

const detailMap: Record<number, ElementDetail> = {
  ...elementDetailsA,
  ...elementDetailsB,
  ...elementDetailsC,
  ...elementDetailsD,
  ...elementDetailsE,
  ...elementDetailsF,
};

export const elements: ChemicalElement[] = elementsCore.map((element) => {
  const withPinyin = { ...element, pinyin: elementPinyin[element.id] ?? '' };
  const baseDetail = detailMap[element.id] ?? null;
  const supplement = supplementMap[element.id];
  if (!baseDetail || !supplement) {
    return { ...withPinyin, detail: baseDetail };
  }
  return {
    ...withPinyin,
    detail: {
      ...baseDetail,
      isotopes: supplement.isotopes,
      keyReactions: supplement.keyReactions,
    },
  };
});

export function getElementById(id: number): ChemicalElement | undefined {
  return elements.find((element) => element.id === id);
}

export function getSameGroupElements(element: ChemicalElement): ChemicalElement[] {
  if (element.category === 'lanthanide' || element.category === 'actinide') {
    return elements.filter(
      (item) => item.category === element.category && item.id !== element.id
    );
  }
  return elements.filter((item) => item.group === element.group && item.id !== element.id);
}

export function getSamePeriodElements(element: ChemicalElement): ChemicalElement[] {
  return elements.filter((item) => item.period === element.period && item.id !== element.id);
}
