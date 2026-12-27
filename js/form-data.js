import { normalizeWhitespace, parseOptionalNumber } from './collection.js';
import { isRodCategory } from './guards.js';
const CATEGORY_LABELS = {
    starter: 'Початкові',
    pro: 'Професійні',
    special: 'Спеціальні',
    mythic: 'Міфічні',
};
function readFormText(formData, key) {
    const value = formData.get(key);
    return typeof value === 'string' ? value : '';
}
export function formDataToItem(formData, fallbackId = '') {
    const rawCategory = normalizeWhitespace(readFormText(formData, 'category'));
    const category = isRodCategory(rawCategory) ? rawCategory : 'starter';
    const rawFullDesc = normalizeWhitespace(readFormText(formData, 'fullDescription'));
    const parsedPrice = parseOptionalNumber(readFormText(formData, 'price'));
    const idValue = normalizeWhitespace(readFormText(formData, 'id'))
        || fallbackId
        || (typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now()));
    return {
        id: idValue,
        title: normalizeWhitespace(readFormText(formData, 'title')),
        category,
        categoryLabel: CATEGORY_LABELS[category],
        price: parsedPrice === null || Number.isNaN(parsedPrice) ? 0 : parsedPrice,
        addedAt: readFormText(formData, 'addedAt').trim(),
        description: normalizeWhitespace(readFormText(formData, 'description')),
        fullDescription: rawFullDesc === '' ? null : rawFullDesc,
        inStock: formData.has('inStock'),
        image: normalizeWhitespace(readFormText(formData, 'image')),
        imageAlt: normalizeWhitespace(readFormText(formData, 'imageAlt')),
        variants: [
            {
                name: 'Базова',
                lureSpeed: 20,
                luckBonus: 5,
                maxWeightKg: 500,
            },
        ],
    };
}
export function fillForm(form, item) {
    if (!form || !item) {
        return;
    }
    for (const [key, value] of Object.entries(item)) {
        const control = form.elements.namedItem(key);
        if (!control) {
            continue;
        }
        const serializedValue = value == null ? '' : String(value);
        if (control instanceof RadioNodeList) {
            control.value = serializedValue;
        }
        else if (control instanceof HTMLInputElement && control.type === 'checkbox') {
            control.checked = Boolean(value);
        }
        else if (control instanceof HTMLInputElement
            || control instanceof HTMLSelectElement
            || control instanceof HTMLTextAreaElement) {
            control.value = serializedValue;
        }
    }
}
//# sourceMappingURL=form-data.js.map