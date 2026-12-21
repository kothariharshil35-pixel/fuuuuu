import { Search, X } from 'lucide-react';
import { MATERIAL_OPTIONS } from '../data/pieces';
import { MaterialKey } from '../types/catalogue';

interface FilterSidebarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeMaterials: Set<MaterialKey>;
  onToggleMaterial: (material: MaterialKey) => void;
  filteredCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export function FilterSidebar({
  searchQuery,
  onSearchChange,
  activeMaterials,
  onToggleMaterial,
  filteredCount,
  totalCount,
  hasActiveFilters,
  onClearFilters,
}: FilterSidebarProps) {
  return (
    <aside
      aria-label="Catalogue Filters"
      className="lg:col-span-3 lg:sticky lg:top-24 bg-light-surface-container-low border border-light-outline-variant rounded-sm p-4 flex flex-col gap-6"
    >
      <label className="flex flex-col gap-1.5">
        <span className="font-body text-label-sm font-semibold text-light-on-surface">
          Search catalogue
        </span>
        <div className="relative flex items-center">
          <Search
            className="w-[17px] h-[17px] text-light-on-surface-variant absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Walnut, sofa, pendant..."
            className="w-full pl-9 pr-9 py-2 min-h-[40px] rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant/60 focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary transition-colors duration-150"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2.5 p-1 text-light-on-surface-variant hover:text-light-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </label>

      <div className="flex flex-col gap-2.5 border-t border-light-outline-variant pt-4">
        <span className="font-body text-label-sm font-semibold text-light-on-surface">
          Primary Material
        </span>
        {MATERIAL_OPTIONS.map((option) => {
          const checked = activeMaterials.has(option.value);
          return (
            <label
              key={option.value}
              className="flex items-center gap-2.5 cursor-pointer py-0.5 select-none group"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggleMaterial(option.value)}
                className="w-4 h-4 rounded-xs border border-light-outline text-light-primary accent-light-primary focus:ring-light-primary cursor-pointer"
              />
              <span className="font-body text-body-md text-light-on-surface group-hover:text-light-primary transition-colors">
                {option.label}
              </span>
            </label>
          );
        })}
      </div>

      <div className="border-t border-light-outline-variant pt-4 flex items-center justify-between gap-2">
        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
          {filteredCount} of {totalCount} pieces
        </span>
        <button
          type="button"
          onClick={onClearFilters}
          disabled={!hasActiveFilters}
          className={`font-body text-label-sm font-semibold whitespace-nowrap transition-colors ${
            hasActiveFilters
              ? 'text-accent hover:underline cursor-pointer'
              : 'text-light-on-surface-variant/50 cursor-default'
          }`}
        >
          Clear Filters
        </button>
      </div>
    </aside>
  );
}
