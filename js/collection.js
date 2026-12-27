import { isSortKey } from './guards.js';
const collator = new Intl.Collator('uk-UA');
export function normalize(text) {
    return String(text ?? '').trim().toLocaleLowerCase('uk-UA');
}
export function matchesQuery(item, query) {
    const needle = normalize(query);
    if (needle === '') {
        return true;
    }
    return normalize(item.title).includes(needle)
        || normalize(item.description).includes(needle);
}
export function filterByQuery(items, query) {
    return items.filter((item) => matchesQuery(item, query));
}
export function filterByCategory(items, category) {
    if (!category || category === 'all') {
        return [...items];
    }
    return items.filter((item) => item.category === category);
}
export function compareByTitle(a, b) {
    return collator.compare(a.title, b.title);
}
export function compareByPriceAsc(a, b) {
    return a.price - b.price;
}
export function compareByPriceDesc(a, b) {
    return b.price - a.price;
}
export function compareByDateDesc(a, b) {
    return String(b.addedAt).localeCompare(String(a.addedAt));
}
const COMPARATORS = {
    'title-asc': compareByTitle,
    'price-asc': compareByPriceAsc,
    'price-desc': compareByPriceDesc,
    'date-desc': compareByDateDesc,
};
export function getComparator(sortKey) {
    if (sortKey !== undefined && isSortKey(sortKey)) {
        return COMPARATORS[sortKey];
    }
    return compareByTitle;
}
export function applyFilters(items, state) {
    return filterByCategory(filterByQuery(items, state.q ?? ''), state.category)
        .toSorted(getComparator(state.sort));
}
export function calculateStats(items) {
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
export function countByCategory(items) {
    return items.reduce((acc, item) => {
        const key = item.category;
        acc[key] = (acc[key] ?? 0) + 1;
        return acc;
    }, {});
}
export function normalizeWhitespace(text) {
    return String(text ?? '').trim().replace(/\s+/g, ' ');
}
export function parseOptionalNumber(value) {
    const trimmed = String(value ?? '').trim();
    if (trimmed === '') {
        return null;
    }
    return Number(trimmed);
}
//# sourceMappingURL=collection.js.map