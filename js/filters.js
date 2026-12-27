import { isCategoryFilter, isSortKey } from './guards.js';
export const DEFAULT_STATE = {
    q: '',
    category: 'all',
    sort: 'title-asc',
};
function readText(data, name) {
    const value = data.get(name);
    return typeof value === 'string' ? value : '';
}
export function readFilterState(form) {
    const data = new FormData(form);
    const rawCategory = readText(data, 'category');
    const rawSort = readText(data, 'sort');
    return {
        q: readText(data, 'q'),
        category: isCategoryFilter(rawCategory) ? rawCategory : DEFAULT_STATE.category,
        sort: isSortKey(rawSort) ? rawSort : DEFAULT_STATE.sort,
    };
}
//# sourceMappingURL=filters.js.map