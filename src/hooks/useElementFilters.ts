import { useMemo, useState } from 'react';
import { elements } from '../data';
import type { CategoryId, SortMode } from '../types';

export function useElementFilters() {
  const [searchText, setSearchText] = useState('');
  const [activeCategories, setActiveCategories] = useState<CategoryId[]>([]);
  const [sortMode, setSortMode] = useState<SortMode>('atomicNumber');

  const toggleCategory = (category: CategoryId) => {
    setActiveCategories((previous) =>
      previous.includes(category)
        ? previous.filter((item) => item !== category)
        : [...previous, category]
    );
  };

  const clearFilters = () => {
    setSearchText('');
    setActiveCategories([]);
    setSortMode('atomicNumber');
  };

  const hasActiveFilters =
    searchText.trim().length > 0 || activeCategories.length > 0;

  const filteredElements = useMemo(() => {
    const keyword = searchText.trim().toLowerCase();
    const matched = elements.filter((element) => {
      const matchesCategory =
        activeCategories.length === 0 || activeCategories.includes(element.category);
      const matchesSearch =
        !keyword ||
        element.symbol.toLowerCase().includes(keyword) ||
        element.name.toLowerCase().includes(keyword) ||
        element.nameCn.includes(searchText.trim()) ||
        String(element.atomicNumber) === keyword;
      return matchesCategory && matchesSearch;
    });

    const sorted = [...matched];
    if (sortMode === 'name') {
      sorted.sort((first, second) => first.name.localeCompare(second.name));
    } else if (sortMode === 'mass') {
      sorted.sort((first, second) => second.atomicMass - first.atomicMass);
    } else {
      sorted.sort((first, second) => first.atomicNumber - second.atomicNumber);
    }
    return sorted;
  }, [searchText, activeCategories, sortMode]);

  return {
    searchText,
    setSearchText,
    activeCategories,
    toggleCategory,
    sortMode,
    setSortMode,
    clearFilters,
    hasActiveFilters,
    filteredElements,
  };
}
