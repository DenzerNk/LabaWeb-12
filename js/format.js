const numberFormatter = new Intl.NumberFormat('uk-UA', {
    maximumFractionDigits: 0,
});
const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
    dateStyle: 'long',
    timeZone: 'UTC',
});
const pluralRules = new Intl.PluralRules('uk-UA');
export function formatPrice(value) {
    const num = Number(value);
    return `${numberFormatter.format(Number.isFinite(num) ? num : 0)} C$`;
}
export function formatDate(isoDate) {
    const parsed = new Date(`${isoDate}T00:00:00Z`);
    return Number.isNaN(parsed.getTime()) ? String(isoDate) : dateFormatter.format(parsed);
}
export function pluralize(count, forms) {
    const rule = pluralRules.select(Number(count) || 0);
    switch (rule) {
        case 'one':
            return forms.one;
        case 'few':
            return forms.few;
        case 'many':
            return forms.many;
        case 'zero':
        case 'two':
        case 'other':
            return forms.other;
    }
}
export function buildDetailsUrl(id, baseUrl = 'https://example.invalid/') {
    const url = new URL('details.html', baseUrl);
    url.searchParams.set('id', String(id));
    return `${url.pathname}${url.search}`;
}
export function categoryLabel(category) {
    switch (category) {
        case 'starter':
            return 'Початкові';
        case 'pro':
            return 'Професійні';
        case 'special':
            return 'Спеціальні';
        case 'mythic':
            return 'Міфічні';
        default: {
            const exhaustiveCheck = category;
            return exhaustiveCheck;
        }
    }
}
//# sourceMappingURL=format.js.map