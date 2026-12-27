import { RODS } from './data.js';
import { bindFormValidation } from './form-validation.js';
import { fillForm, formDataToItem } from './form-data.js';
import { isRodCategory } from './guards.js';
function rodToFormValues(item) {
    return {
        id: item.id,
        title: item.title,
        category: item.category,
        price: String(item.price),
        addedAt: item.addedAt,
        description: item.description,
        fullDescription: item.fullDescription ?? '',
        inStock: item.inStock,
        image: item.image,
        imageAlt: item.imageAlt,
    };
}
const params = new URLSearchParams(window.location.search);
const targetId = params.get('id');
const currentItem = RODS.find((rod) => rod.id === targetId) ?? null;
const form = document.querySelector('#edit-item-form');
const editSection = document.querySelector('#edit-item-section');
const notFoundSection = document.querySelector('#not-found-section');
const summaryEl = document.querySelector('#edit-error-summary');
const headingEl = document.querySelector('#edit-heading');
const subtitleEl = document.querySelector('#edit-subtitle');
const breadcrumbCurrentEl = document.querySelector('#edit-breadcrumb-current');
if (!currentItem) {
    document.title = 'Позицію не знайдено – Fisch: Енциклопедія Рибалки';
    if (editSection instanceof HTMLElement) {
        editSection.hidden = true;
    }
    if (notFoundSection instanceof HTMLElement) {
        notFoundSection.hidden = false;
    }
}
else {
    if (notFoundSection instanceof HTMLElement) {
        notFoundSection.hidden = true;
    }
    if (editSection instanceof HTMLElement) {
        editSection.hidden = false;
    }
    document.title = `Редагування: ${currentItem.title} – Fisch: Енциклопедія Рибалки`;
    if (headingEl) {
        headingEl.textContent = `Редагування: ${currentItem.title}`;
    }
    if (subtitleEl) {
        subtitleEl.textContent = `Навчальна форма редагування існуючого елемента каталогу, заповнена поточними даними вудки ${currentItem.title}`;
    }
    if (breadcrumbCurrentEl) {
        breadcrumbCurrentEl.textContent = `Редагування: ${currentItem.title}`;
    }
    if (form instanceof HTMLFormElement) {
        const activeForm = form;
        const initialValues = rodToFormValues(currentItem);
        fillForm(activeForm, initialValues);
        bindFormValidation(activeForm, {
            summaryEl,
            getContext: () => {
                const categoryControl = activeForm.elements.namedItem('category');
                const categoryValue = categoryControl instanceof HTMLSelectElement
                    || categoryControl instanceof HTMLInputElement
                    ? categoryControl.value
                    : '';
                return {
                    items: RODS,
                    currentId: currentItem.id,
                    today: new Date().toISOString().slice(0, 10),
                    category: isRodCategory(categoryValue) ? categoryValue : undefined,
                };
            },
            onReset: (event) => {
                event.preventDefault();
                fillForm(activeForm, initialValues);
            },
            onValidSubmit: (formData) => {
                const updatedItem = formDataToItem(formData, currentItem.id);
                activeForm.dataset.lastSaved = JSON.stringify(updatedItem);
            },
        });
    }
}
//# sourceMappingURL=admin-edit-page.js.map