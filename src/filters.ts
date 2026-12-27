import type { RodCategory } from './types/rod.js';
import type { SortKey } from './types/filter-state.js';
import type { FilterQueryState } from './collection.js';
import { isCategoryFilter, isSortKey } from './guards.js';
export interface FilterStateValues {
  q: string;
  category: RodCategory | 'all';
  sort: SortKey;
}
export const DEFAULT_STATE: FilterStateValues = {
  q: '',
  category: 'all',
  sort: 'title-asc',
};
function readText(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === 'string' ? value : '';
}
export function readFilterState(form: HTMLFormElement): FilterQueryState {
  const data = new FormData(form);
  const rawCategory = readText(data, 'category');
  const rawSort = readText(data, 'sort');

  return {
    q: readText(data, 'q'),
    category: isCategoryFilter(rawCategory) ? rawCategory : DEFAULT_STATE.category,
    sort: isSortKey(rawSort) ? rawSort : DEFAULT_STATE.sort,
  };
}