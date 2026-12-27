import { ROD_CATEGORIES, type RodCategory } from './types/rod.js';
import { SORT_KEYS, type FilterState, type SortKey } from './types/filter-state.js';

export function isRodCategory(value: string): value is RodCategory {
  return ROD_CATEGORIES.some((item) => item === value);
}

export function isCategoryFilter(value: string): value is FilterState['category'] {
  return value === 'all' || isRodCategory(value);
}

export function isSortKey(value: string): value is SortKey {
  return SORT_KEYS.some((item) => item === value);
}
