import { createCard } from './card.js';
import { isCategoryFilter } from './guards.js';
const CATEGORY_TITLES = {
    all: 'Усі',
    starter: 'Початкові',
    pro: 'Професійні',
    special: 'Спеціальні',
    mythic: 'Міфічні',
};
export function createEmptyState(message = 'Позицій каталогу не знайдено', options = {}) {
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
export function renderCatalog(items, container, template, options = {}) {
    const { query = '', category = 'all', totalCount = null, onReset = null, } = options;
    if (items.length === 0) {
        if (totalCount === 0) {
            container.replaceChildren(createEmptyState('У каталозі наразі немає жодної позиції.', { showReset: false }));
            return 0;
        }
        const cleanQuery = query.trim();
        const categoryLabel = isCategoryFilter(category)
            ? CATEGORY_TITLES[category]
            : category;
        const message = cleanQuery
            ? `За запитом «${cleanQuery}» у категорії «${categoryLabel}» нічого не знайдено.`
            : `У категорії «${categoryLabel}» позицій не знайдено.`;
        container.replaceChildren(createEmptyState(message, { showReset: true, onReset }));
        return 0;
    }
    const elements = items.map((item) => createCard(item, template, query));
    container.replaceChildren(...elements);
    return elements.length;
}
//# sourceMappingURL=catalog.js.map