import { RODS } from './data.js';
import { createCard } from './card.js';
import { bindFormValidation } from './form-validation.js';
import { formDataToItem } from './form-data.js';
import { isRodCategory } from './guards.js';
const form = document.querySelector('#add-item-form');
const summaryEl = document.querySelector('#form-error-summary');
const previewSection = document.querySelector('#item-preview-section');
const previewCardContainer = document.querySelector('#preview-card-container');
const previewJson = document.querySelector('#preview-json');
const cardTemplate = document.querySelector('#rod-card-template');
const itemsSnapshot = [...RODS];
if (form instanceof HTMLFormElement) {
    const activeForm = form;
    bindFormValidation(activeForm, {
        summaryEl,
        getContext: () => {
            const categoryControl = activeForm.elements.namedItem('category');
            const categoryValue = categoryControl instanceof HTMLSelectElement
                || categoryControl instanceof HTMLInputElement
                ? categoryControl.value
                : '';
            return {
                items: itemsSnapshot,
                currentId: null,
                today: new Date().toISOString().slice(0, 10),
                category: isRodCategory(categoryValue) ? categoryValue : undefined,
            };
        },
        onValidSubmit: (formData) => {
            const createdItem = formDataToItem(formData);
            if (previewSection instanceof HTMLElement
                && previewCardContainer instanceof Element
                && previewJson instanceof Element
                && cardTemplate instanceof HTMLTemplateElement) {
                const cardNode = createCard(createdItem, cardTemplate);
                previewCardContainer.replaceChildren(cardNode);
                previewJson.textContent = JSON.stringify(createdItem, null, 2);
                previewSection.hidden = false;
            }
        },
    });
}
//# sourceMappingURL=admin-page.js.map