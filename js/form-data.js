import { normalizeWhitespace, parseOptionalNumber } from './collection.js';
const CATEGORY_LABELS = {
    starter: 'Початкові',
    pro: 'Професійні',
    special: 'Спеціальні',
    mythic: 'Міфічні',
};
export function formDataToItem(formData, fallbackId = '') {
    const category = (normalizeWhitespace(formData.get('category')) || 'starter');
    const rawFullDesc = normalizeWhitespace(formData.get('fullDescription'));
    const parsedPrice = parseOptionalNumber(formData.get('price'));
    const idValue = normalizeWhitespace(formData.get('id'))
        || fallbackId
        || (typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : String(Date.now()));
    return {
        id: idValue,
        title: normalizeWhitespace(formData.get('title')),
        category,
        categoryLabel: CATEGORY_LABELS[category] ?? category,
        price: parsedPrice === null || Number.isNaN(parsedPrice) ? 0 : parsedPrice,
        addedAt: String(formData.get('addedAt') ?? '').trim(),
        description: normalizeWhitespace(formData.get('description')),
        fullDescription: rawFullDesc === '' ? null : rawFullDesc,
        inStock: formData.has('inStock'),
        image: normalizeWhitespace(formData.get('image')),
        imageAlt: normalizeWhitespace(formData.get('imageAlt')),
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