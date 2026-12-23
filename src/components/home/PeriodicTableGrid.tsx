import type { ChemicalElement, CategoryId } from '../../types';
import ElementCard from './ElementCard';

interface PeriodicTableGridProps {
  elements: ChemicalElement[];
  activeCategories: CategoryId[];
  hasActiveFilters: boolean;
}

export default function PeriodicTableGrid({
  elements,
  hasActiveFilters,
}: PeriodicTableGridProps) {
  const matchedIds = new Set(elements.map((element) => element.id));

  return (
    <div className="glass-panel p-4 md:p-6 overflow-x-auto scrollbar-thin">
      <div
        className="grid gap-1.5 min-w-[960px]"
        style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))' }}
      >
        {Array.from({ length: 10 * 18 }, (_, index) => {
          const row = Math.floor(index / 18) + 1;
          const column = (index % 18) + 1;
          const element = elements.find(
            (item) => item.ypos === row && item.xpos === column
          );
          if (!element) {
            return <div key={index} />;
          }
          const isDimmed = hasActiveFilters && !matchedIds.has(element.id);
          return (
            <div
              key={element.id}
              className={isDimmed ? 'opacity-15 pointer-events-none' : 'opacity-100'}
            >
              <ElementCard element={element} compact />
            </div>
          );
        })}
      </div>
    </div>
  );
}
