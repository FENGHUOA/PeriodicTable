import { useElementFilters } from '../hooks/useElementFilters';
import SearchBar from '../components/home/SearchBar';
import FilterBar from '../components/home/FilterBar';
import PeriodicTableGrid from '../components/home/PeriodicTableGrid';
import ElementList from '../components/home/ElementList';

export default function HomePage() {
  const {
    searchText,
    setSearchText,
    activeCategories,
    toggleCategory,
    sortMode,
    setSortMode,
    clearFilters,
    hasActiveFilters,
    filteredElements,
  } = useElementFilters();

  return (
    <div className="min-h-screen px-4 md:px-8 py-6 max-w-[1400px] mx-auto">
      <header className="text-center mb-8">
        <h1 className="neon-title text-3xl md:text-5xl font-bold">元素周期表</h1>
        <p className="mt-3 text-sm md:text-base text-secondary-custom">
          高中化学 · 118 种元素交互式学习平台
        </p>
      </header>

      <SearchBar value={searchText} onChange={setSearchText} />

      <FilterBar
        activeCategories={activeCategories}
        onToggleCategory={toggleCategory}
        sortMode={sortMode}
        onSortModeChange={setSortMode}
        onClear={clearFilters}
        hasActiveFilters={hasActiveFilters}
        resultCount={filteredElements.length}
      />

      <div className="mt-6 hidden lg:block">
        <PeriodicTableGrid
          elements={filteredElements}
          activeCategories={activeCategories}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      <div className="mt-6 lg:hidden">
        <ElementList elements={filteredElements} />
      </div>
    </div>
  );
}
