import { buildDetailsUrl, formatDate, formatPrice } from './format.js';
import { createHighlightedText } from './highlight.js';
export function createCard(item, template, query = '') {
    const fragment = template.content.cloneNode(true);
    const li = fragment.querySelector('.catalog-list__item');
    const article = fragment.querySelector('.rod-card');
    if (!article) {
        return li;
    }
    article.dataset.id = item.id;
    article.dataset.inStock = String(Boolean(item.inStock));
    const titleLink = fragment.querySelector('.rod-card__title a');
    if (titleLink) {
        titleLink.replaceChildren(...createHighlightedText(item.title, query));
        titleLink.href = buildDetailsUrl(item.id);
    }
    const img = fragment.querySelector('.rod-card__img');
    if (img) {
        img.src = item.image;
        img.alt = item.imageAlt;
        img.title = item.title;
    }
    const source = fragment.querySelector('.rod-card__media source');
    if (source) {
        source.srcset = `${item.image} 400w, ${item.image} 800w`;
    }
    const categoryBadge = fragment.querySelector('.rod-card__badges .badge');
    if (categoryBadge) {
        categoryBadge.dataset.category = item.category;
        categoryBadge.textContent = item.categoryLabel;
    }
    const stockPill = fragment.querySelector('.rod-card__badges .status-pill');
    if (stockPill) {
        stockPill.dataset.inStock = String(Boolean(item.inStock));
        stockPill.textContent = item.inStock ? 'В інвентарі' : 'Немає в інвентарі';
    }
    const timeEl = fragment.querySelector('.rod-card__meta time');
    if (timeEl) {
        timeEl.dateTime = item.addedAt;
        timeEl.textContent = formatDate(item.addedAt);
    }
    const descEl = fragment.querySelector('.rod-card__desc');
    if (descEl) {
        descEl.textContent = item.description;
    }
    const extraDescId = `desc-${item.id}`;
    const extraDescEl = fragment.querySelector('.rod-card__extra-desc');
    if (extraDescEl) {
        extraDescEl.id = extraDescId;
        extraDescEl.hidden = true;
        extraDescEl.textContent = item.fullDescription;
    }
    const toggleBtn = fragment.querySelector('[data-action="toggle-description"]');
    if (toggleBtn) {
        toggleBtn.setAttribute('aria-controls', extraDescId);
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = 'Показати опис';
    }
    const favBtn = fragment.querySelector('[data-action="favorite"]');
    if (favBtn) {
        favBtn.setAttribute('aria-pressed', 'false');
        favBtn.textContent = 'У вибране';
    }
    const priceEl = fragment.querySelector('.rod-card__price');
    if (priceEl) {
        priceEl.value = String(item.price);
        priceEl.textContent = formatPrice(item.price);
    }
    const detailsLink = fragment.querySelector('.rod-card__details-link');
    if (detailsLink) {
        detailsLink.href = buildDetailsUrl(item.id);
        detailsLink.textContent = 'Деталі';
    }
    return li;
}
//# sourceMappingURL=card.js.map