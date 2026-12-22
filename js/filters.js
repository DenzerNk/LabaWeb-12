import { ROD_CATEGORIES } from './types/rod.js';
import { SORT_KEYS } from './types/filter-state.js';
export const DEFAULT_STATE = {
    q: '',
    category: 'all',
    sort: 'title-asc',
};
function parseCategory(value) {
    const str = String(value ?? DEFAULT_STATE.category);
    if (str === 'all') {
        return 'all';
    }
    return ROD_CATEGORIES.includes(str)
        ? str
        : DEFAULT_STATE.category;
}
function parseSort(value) {
    const str = String(value ?? DEFAULT_STATE.sort);
    return SORT_KEYS.includes(str)
        ? str
        : DEFAULT_STATE.sort;
}
export function readFilterState(form) {
    const data = new FormData(form);
    return {
        q: String(data.get('q') ?? DEFAULT_STATE.q),
        category: parseCategory(data.get('category')),
        sort: parseSort(data.get('sort')),
    };
}
//# sourceMappingURL=filters.js.map