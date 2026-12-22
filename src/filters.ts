import { ROD_CATEGORIES, type RodCategory } from './types/rod.js';
import { SORT_KEYS, type SortKey } from './types/filter-state.js';
import type { FilterQueryState } from './collection.js';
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
function parseCategory(value: FormDataEntryValue | null): RodCategory | 'all' {
  const str = String(value ?? DEFAULT_STATE.category);
  if (str === 'all') {
    return 'all';
  }
  return (ROD_CATEGORIES as readonly string[]).includes(str)
    ? (str as RodCategory)
    : DEFAULT_STATE.category;
}
function parseSort(value: FormDataEntryValue | null): SortKey {
  const str = String(value ?? DEFAULT_STATE.sort);
  return (SORT_KEYS as readonly string[]).includes(str)
    ? (str as SortKey)
    : DEFAULT_STATE.sort;
}
export function readFilterState(form: HTMLFormElement): FilterQueryState {
  const data = new FormData(form);
  return {
    q: String(data.get('q') ?? DEFAULT_STATE.q),
    category: parseCategory(data.get('category')),
    sort: parseSort(data.get('sort')),
  };
}