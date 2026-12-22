export function normalizeTitleForCompare(value) {
    return value.trim().replace(/\s+/g, ' ').toLowerCase();
}
export function validateTrimmedMinLength(value, minLength, fieldLabel) {
    const trimmed = value.trim();
    if (trimmed.length < minLength) {
        return `${fieldLabel} має містити щонайменше ${minLength} символи.`;
    }
    return '';
}
export function validateTitleUnique(value, context = {}) {
    const items = context.items ?? [];
    const currentId = context.currentId ?? null;
    const normalized = normalizeTitleForCompare(value);
    if (!normalized) {
        return '';
    }
    const duplicate = items.some((item) => item.id !== currentId && normalizeTitleForCompare(item.title) === normalized);
    return duplicate ? 'Позиція з такою назвою вже існує.' : '';
}
export function validateNotInFuture(value, context = {}) {
    if (!value) {
        return '';
    }
    const today = context.today ?? new Date().toISOString().slice(0, 10);
    return value > today ? 'Дата не може бути в майбутньому.' : '';
}
export function validatePriceCategoryDependency(value, context = {}) {
    const trimmed = value.trim();
    if (!trimmed) {
        return '';
    }
    const price = Number(trimmed);
    if (!Number.isFinite(price)) {
        return '';
    }
    if (context.category === 'pro' && price < 1000) {
        return 'Для категорії Pro ціна має бути не менше 1000.';
    }
    return '';
}
export const FIELD_RULES = {
    title: [
        (value) => validateTrimmedMinLength(value, 2, 'Назва'),
        validateTitleUnique,
    ],
    description: [
        (value) => validateTrimmedMinLength(value, 10, 'Короткий опис'),
    ],
    imageAlt: [
        (value) => validateTrimmedMinLength(value, 3, 'Alt-текст'),
    ],
    price: [
        validatePriceCategoryDependency,
    ],
    addedAt: [
        validateNotInFuture,
    ],
    comment: [
        (value) => validateTrimmedMinLength(value, 5, 'Коментар'),
    ],
};
export function runCustomRules(fieldName, value, context = {}, rulesMap = FIELD_RULES) {
    const rules = rulesMap[fieldName] ?? [];
    for (const rule of rules) {
        const message = rule(value, context);
        if (message) {
            return message;
        }
    }
    return '';
}
//# sourceMappingURL=validators.js.map