import type { RodItem } from './types/rod.js';
import { buildDetailsUrl, formatDate, formatPrice } from './format.js';
import { createHighlightedText } from './highlight.js';
export function createCard(
  item: RodItem,
  template: HTMLTemplateElement,
  query = '',
): HTMLElement | null {
  const fragment = template.content.cloneNode(true) as DocumentFragment;
  const li = fragment.querySelector<HTMLElement>('.catalog-list__item');
  const article = fragment.querySelector<HTMLElement>('.rod-card');
  if (!article) {
    return li;
  }
  article.dataset.id = item.id;
  article.dataset.inStock = String(Boolean(item.inStock));
  const titleLink = fragment.querySelector<HTMLAnchorElement>('.rod-card__title a');
  if (titleLink) {
    titleLink.replaceChildren(...createHighlightedText(item.title, query));
    titleLink.href = buildDetailsUrl(item.id);
  }
  const img = fragment.querySelector<HTMLImageElement>('.rod-card__img');
  if (img) {
    img.src = item.image;
    img.alt = item.imageAlt;
    img.title = item.title;
  }
  const source = fragment.querySelector<HTMLSourceElement>('.rod-card__media source');
  if (source) {
    source.srcset = `${item.image} 400w, ${item.image} 800w`;
  }
  const categoryBadge = fragment.querySelector<HTMLElement>('.rod-card__badges .badge');
  if (categoryBadge) {
    categoryBadge.dataset.category = item.category;
    categoryBadge.textContent = item.categoryLabel;
  }
  const stockPill = fragment.querySelector<HTMLElement>('.rod-card__badges .status-pill');
  if (stockPill) {
    stockPill.dataset.inStock = String(Boolean(item.inStock));
    stockPill.textContent = item.inStock ? 'В інвентарі' : 'Немає в інвентарі';
  }
  const timeEl = fragment.querySelector<HTMLTimeElement>('.rod-card__meta time');
  if (timeEl) {
    timeEl.dateTime = item.addedAt;
    timeEl.textContent = formatDate(item.addedAt);
  }
  const descEl = fragment.querySelector<HTMLElement>('.rod-card__desc');
  if (descEl) {
    descEl.textContent = item.description;
  }
  const extraDescId = `desc-${item.id}`;
  const extraDescEl = fragment.querySelector<HTMLElement>('.rod-card__extra-desc');
  if (extraDescEl) {
    extraDescEl.id = extraDescId;
    extraDescEl.hidden = true;
    extraDescEl.textContent = item.fullDescription;
  }
  const toggleBtn = fragment.querySelector<HTMLButtonElement>('[data-action="toggle-description"]');
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-controls', extraDescId);
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.textContent = 'Показати опис';
  }
  const favBtn = fragment.querySelector<HTMLButtonElement>('[data-action="favorite"]');
  if (favBtn) {
    favBtn.setAttribute('aria-pressed', 'false');
    favBtn.textContent = 'У вибране';
  }
  const priceEl = fragment.querySelector<HTMLDataElement>('.rod-card__price');
  if (priceEl) {
    priceEl.value = String(item.price);
    priceEl.textContent = formatPrice(item.price);
  }
  const detailsLink = fragment.querySelector<HTMLAnchorElement>('.rod-card__details-link');
  if (detailsLink) {
    detailsLink.href = buildDetailsUrl(item.id);
    detailsLink.textContent = 'Деталі';
  }
  return li;
}