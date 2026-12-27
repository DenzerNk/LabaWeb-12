import type { PluralForms } from './format.js';
import { RODS } from './data.js';
import { requireElement } from './dom.js';
import { pluralize } from './format.js';
import { renderCatalog } from './catalog.js';
import { createCatalogClickHandler, updateFavoritesCounter } from './actions.js';
import { applyFilters, calculateStats, countByCategory } from './collection.js';
import { DEFAULT_STATE, readFilterState } from './filters.js';
import { debounce } from './debounce.js';
import { renderStats } from './stats.js';
import { isSortKey } from './guards.js';
const RESULT_FORMS: PluralForms = {
  one: 'вудку',
  few: 'вудки',
  many: 'вудок',
  other: 'вудок',
};
const filtersForm = requireElement('#filters-form', HTMLFormElement);
const statsContainer = requireElement('#catalog-stats', HTMLElement);
const resultsCountEl = requireElement('#results-count', HTMLElement);
const catalogList = requireElement('#catalog', HTMLUListElement);
const cardTemplate = requireElement('#rod-card-template', HTMLTemplateElement);
const favoritesCounter = requireElement('#favorites-counter', HTMLElement);
type FilterState = typeof DEFAULT_STATE;
let currentState: FilterState = { ...DEFAULT_STATE };
function syncFilterState(): void {
  const nextState = readFilterState(filtersForm);
  const rawCategory = nextState.category ?? '';
  const rawSort = nextState.sort ?? '';
  currentState = {
    q: nextState.q ?? '',
    category: isCategoryOrDefault(rawCategory),
    sort: isSortKey(rawSort) ? rawSort : DEFAULT_STATE.sort,
  };
}
function isCategoryOrDefault(value: string): FilterState['category'] {
  if (
    value === 'all' ||
    value === 'starter' ||
    value === 'pro' ||
    value === 'special' ||
    value === 'mythic'
  ) {
    return value;
  }
  return DEFAULT_STATE.category;
}
function handleResetFilters(): void {
  filtersForm.reset();
}
function updatePage(): void {
  const filtered = applyFilters(RODS, currentState);
  const stats = calculateStats(filtered);
  const byCategory = countByCategory(filtered);
  const shownCount = renderCatalog(filtered, catalogList, cardTemplate, {
    query: currentState.q,
    category: currentState.category,
    totalCount: RODS.length,
    onReset: handleResetFilters,
  });
  renderStats(stats, byCategory, statsContainer);
  resultsCountEl.textContent = `Знайдено ${shownCount} ${pluralize(shownCount, RESULT_FORMS)} із ${RODS.length}`;
  updateFavoritesCounter(favoritesCounter, catalogList);
}
const handleSearchInput = debounce(() => {
  syncFilterState();
  updatePage();
}, 250);
filtersForm.addEventListener('input', (event) => {
  const target = event.target;
  if (target instanceof Element && target.matches('input[name="q"]')) {
    handleSearchInput();
  }
});
filtersForm.addEventListener('change', (event) => {
  const target = event.target;
  if (target instanceof Element && target.matches('input[name="category"], select[name="sort"]')) {
    syncFilterState();
    updatePage();
  }
});
filtersForm.addEventListener('submit', (event) => {
  event.preventDefault();
  syncFilterState();
  updatePage();
});
filtersForm.addEventListener('reset', () => {
  currentState = { ...DEFAULT_STATE };
  updatePage();
});
const onCatalogClick = createCatalogClickHandler(favoritesCounter);
catalogList.addEventListener('click', (event) => {
  if (event instanceof MouseEvent) {
    onCatalogClick(event);
  }
});
updatePage();