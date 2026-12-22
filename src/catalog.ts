import type { RodCategory, RodItem } from './types/rod.js';
import { createCard } from './card.js';
export type CatalogCategoryFilter = RodCategory | 'all';
export interface EmptyStateOptions {
  showReset?: boolean;
  onReset?: (() => void) | null;
}
export interface RenderCatalogOptions {
  query?: string;
  category?: CatalogCategoryFilter | string;
  totalCount?: number | null;
  onReset?: (() => void) | null;
}
const CATEGORY_TITLES: Record<string, string> = {
  all: 'Усі',
  starter: 'Початкові',
  pro: 'Професійні',
  special: 'Спеціальні',
  mythic: 'Міфічні',
};
export function createEmptyState(
  message = 'Позицій каталогу не знайдено',
  options: EmptyStateOptions = {},
): HTMLLIElement {
  const { showReset = false, onReset = null } = options;
  const item = document.createElement('li');
  item.className = 'catalog__empty';
  const text = document.createElement('p');
  text.className = 'catalog__empty-text';
  text.textContent = message;
  item.append(text);
  if (showReset) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn--secondary catalog__reset-btn';
    btn.textContent = 'Скинути фільтри';
    if (typeof onReset === 'function') {
      btn.addEventListener('click', onReset);
    }
    item.append(btn);
  }
  return item;
}
export function renderCatalog(
  items: readonly RodItem[],
  container: Element,
  template: HTMLTemplateElement,
  options: RenderCatalogOptions = {},
): number {
  const {
    query = '',
    category = 'all',
    totalCount = null,
    onReset = null,
  } = options;
  if (!Array.isArray(items) || items.length === 0) {
    if (totalCount === 0) {
      container.replaceChildren(
        createEmptyState('У каталозі наразі немає жодної позиції.', { showReset: false }),
      );
      return 0;
    }
    const cleanQuery = String(query ?? '').trim();
    const categoryLabel = CATEGORY_TITLES[category] ?? category;
    const message = cleanQuery
      ? `За запитом «${cleanQuery}» у категорії «${categoryLabel}» нічого не знайдено.`
      : `У категорії «${categoryLabel}» позицій не знайдено.`;
    container.replaceChildren(
      createEmptyState(message, { showReset: true, onReset }),
    );
    return 0;
  }
  const elements = items
    .map((item) => createCard(item, template, query))
    .filter((element): element is HTMLElement => element !== null);
  container.replaceChildren(...elements);
  return elements.length;
}