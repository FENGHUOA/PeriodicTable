import type { ChemicalElement } from '../../types';
import ElementCard from './ElementCard';

interface ElementListProps {
  elements: ChemicalElement[];
}

export default function ElementList({ elements }: ElementListProps) {
  if (elements.length === 0) {
    return (
      <div className="glass-card p-10 text-center">
        <i className="fa-solid fa-flask text-3xl text-secondary-custom" />
        <p className="mt-3 text-sm text-secondary-custom">没有匹配的元素，试试其他关键词</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {elements.map((element) => (
        <ElementCard key={element.id} element={element} />
      ))}
    </div>
  );
}
