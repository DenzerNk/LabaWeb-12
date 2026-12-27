import { ROD_CATEGORIES } from './types/rod.js';
import { SORT_KEYS } from './types/filter-state.js';
export function isRodCategory(value) {
    return ROD_CATEGORIES.some((item) => item === value);
}
export function isCategoryFilter(value) {
    return value === 'all' || isRodCategory(value);
}
export function isSortKey(value) {
    return SORT_KEYS.some((item) => item === value);
}
//# sourceMappingURL=guards.js.map