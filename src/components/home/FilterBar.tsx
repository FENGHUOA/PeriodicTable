import type { CategoryId, SortMode } from '../../types';
import { CATEGORY_META, CATEGORY_ORDER } from '../../constants/categories';

interface FilterBarProps {
  activeCategories: CategoryId[];
  onToggleCategory: (category: CategoryId) => void;
  sortMode: SortMode;
  onSortModeChange: (mode: SortMode) => void;
  onClear: () => void;
  hasActiveFilters: boolean;
  resultCount: number;
}

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: 'atomicNumber', label: '原子序数' },
  { value: 'name', label: '英文名' },
  { value: 'mass', label: '原子质量' },
];

export default function FilterBar({
  activeCategories,
  onToggleCategory,
  sortMode,
  onSortModeChange,
  onClear,
  hasActiveFilters,
  resultCount,
}: FilterBarProps) {
  return (
    <div className="glass-card mt-5 p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORY_ORDER.map((category) => {
          const meta = CATEGORY_META[category];
          const isActive = activeCategories.includes(category);
          return (
            <button
              key={category}
              type="button"
              onClick={() => onToggleCategory(category)}
              className="px-3 py-1.5 rounded-full text-xs border transition-all duration-200"
              style={{
                color: isActive ? '#0a0e1a' : meta.color,
                borderColor: isActive ? meta.color : `${meta.color}55`,
                background: isActive ? meta.color : `${meta.color}10`,
                boxShadow: isActive ? `0 0 12px ${meta.color}66` : 'none',
              }}
            >
              {meta.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-secondary-custom">排序</span>
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onSortModeChange(option.value)}
              className={`px-3 py-1 rounded-md text-xs border transition-all duration-200 ${
                sortMode === option.value
                  ? 'border-[var(--neon-cyan)] text-[var(--neon-cyan)] bg-[var(--neon-cyan)]/10'
                  : 'border-white/12 text-secondary-custom hover:border-white/30'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-secondary-custom">
            共 <span className="text-[var(--neon-green)] font-semibold">{resultCount}</span> 种元素
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClear}
              className="text-xs text-[var(--neon-magenta)] hover:underline"
            >
              清除筛选
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
