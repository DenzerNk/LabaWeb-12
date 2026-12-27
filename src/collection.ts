import type { RodCategory, RodItem } from './types/rod.js';
import type { SortKey } from './types/filter-state.js';
import { isSortKey } from './guards.js';
const collator = new Intl.Collator('uk-UA');
export interface FilterQueryState {
  q?: string;
  category?: RodCategory | 'all' | string;
  sort?: SortKey | string;
}
export interface CollectionStats {
  count: number;
  average: number | null;
  min: number | null;
  max: number | null;
  inStock: number;
}
export function normalize(text: unknown): string {
  return String(text ?? '').trim().toLocaleLowerCase('uk-UA');
}
export function matchesQuery(item: RodItem, query: string): boolean {
  const needle = normalize(query);
  if (needle === '') {
    return true;
  }
  return normalize(item.title).includes(needle)
    || normalize(item.description).includes(needle);
}
export function filterByQuery(items: readonly RodItem[], query: string): RodItem[] {
  return items.filter((item) => matchesQuery(item, query));
}
export function filterByCategory(
  items: readonly RodItem[],
  category: RodCategory | 'all' | string | undefined,
): RodItem[] {
  if (!category || category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}
export function compareByTitle(a: RodItem, b: RodItem): number {
  return collator.compare(a.title, b.title);
}
export function compareByPriceAsc(a: RodItem, b: RodItem): number {
  return a.price - b.price;
}
export function compareByPriceDesc(a: RodItem, b: RodItem): number {
  return b.price - a.price;
}
export function compareByDateDesc(a: RodItem, b: RodItem): number {
  return String(b.addedAt).localeCompare(String(a.addedAt));
}
type Comparator = (a: RodItem, b: RodItem) => number;
const COMPARATORS: Record<SortKey, Comparator> = {
  'title-asc': compareByTitle,
  'price-asc': compareByPriceAsc,
  'price-desc': compareByPriceDesc,
  'date-desc': compareByDateDesc,
};
export function getComparator(sortKey: SortKey | string | undefined): Comparator {
  if (sortKey !== undefined && isSortKey(sortKey)) {
    return COMPARATORS[sortKey];
  }
  return compareByTitle;
}
export function applyFilters(items: readonly RodItem[], state: FilterQueryState): RodItem[] {
  return filterByCategory(filterByQuery(items, state.q ?? ''), state.category)
    .toSorted(getComparator(state.sort));
}
export function calculateStats(items: readonly RodItem[]): CollectionStats {
  const initial = {
    count: 0,
    total: 0,
    min: Infinity,
    max: -Infinity,
    inStock: 0,
  };
  const acc = items.reduce((result, item) => ({
    count: result.count + 1,
    total: result.total + item.price,
    min: Math.min(result.min, item.price),
    max: Math.max(result.max, item.price),
    inStock: result.inStock + (item.inStock ? 1 : 0),
  }), initial);
  return {
    count: acc.count,
    average: acc.count === 0 ? null : acc.total / acc.count,
    min: acc.count === 0 ? null : acc.min,
    max: acc.count === 0 ? null : acc.max,
    inStock: acc.inStock,
  };
}
export function countByCategory(items: readonly RodItem[]): Partial<Record<RodCategory, number>> {
  return items.reduce<Partial<Record<RodCategory, number>>>((acc, item) => {
    const key = item.category;
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});
}
export function normalizeWhitespace(text: unknown): string {
  return String(text ?? '').trim().replace(/\s+/g, ' ');
}
export function parseOptionalNumber(value: unknown): number | null {
  const trimmed = String(value ?? '').trim();
  if (trimmed === '') {
    return null;
  }
  return Number(trimmed);
}