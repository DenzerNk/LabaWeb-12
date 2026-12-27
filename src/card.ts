import type { RodItem } from './types/rod.js';
import { buildDetailsUrl, formatDate, formatPrice } from './format.js';
import { requireElement } from './dom.js';
import { createHighlightedText } from './highlight.js';
export function createCard(
  item: RodItem,
  template: HTMLTemplateElement,
  query = '',
): HTMLLIElement {
  const fragment = document.importNode(template.content, true);
  const li = requireElement('.catalog-list__item', HTMLLIElement, fragment);
  const article = requireElement('.rod-card', HTMLElement, li);
  article.dataset.id = item.id;
  article.dataset.inStock = String(item.inStock);
  const titleLink = requireElement('.rod-card__title a', HTMLAnchorElement, article);
  titleLink.replaceChildren(...createHighlightedText(item.title, query));
  titleLink.href = buildDetailsUrl(item.id);
  const img = requireElement('.rod-card__img', HTMLImageElement, article);
  img.src = item.image;
  img.alt = item.imageAlt;
  img.title = item.title;
  const source = requireElement('.rod-card__media source', HTMLSourceElement, article);
  source.srcset = `${item.image} 400w, ${item.image} 800w`;
  const categoryBadge = requireElement('.rod-card__badges .badge', HTMLElement, article);
  categoryBadge.dataset.category = item.category;
  categoryBadge.textContent = item.categoryLabel;
  const stockPill = requireElement('.rod-card__badges .status-pill', HTMLElement, article);
  stockPill.dataset.inStock = String(item.inStock);
  stockPill.textContent = item.inStock ? 'В інвентарі' : 'Немає в інвентарі';
  const timeEl = requireElement('.rod-card__meta time', HTMLTimeElement, article);
  timeEl.dateTime = item.addedAt;
  timeEl.textContent = formatDate(item.addedAt);
  const descEl = requireElement('.rod-card__desc', HTMLElement, article);
  descEl.textContent = item.description;
  const extraDescId = `desc-${item.id}`;
  const extraDescEl = requireElement('.rod-card__extra-desc', HTMLElement, article);
  extraDescEl.id = extraDescId;
  extraDescEl.hidden = true;
  extraDescEl.textContent = item.fullDescription ?? '';

  const toggleBtn = requireElement(
    '[data-action="toggle-description"]',
    HTMLButtonElement,
    article,
  );
  toggleBtn.setAttribute('aria-controls', extraDescId);
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.textContent = 'Показати опис';
  const favBtn = requireElement('[data-action="favorite"]', HTMLButtonElement, article);
  favBtn.setAttribute('aria-pressed', 'false');
  favBtn.textContent = 'У вибране';
  const priceEl = requireElement('.rod-card__price', HTMLDataElement, article);
  priceEl.value = String(item.price);
  priceEl.textContent = formatPrice(item.price);
  const detailsLink = requireElement('.rod-card__details-link', HTMLAnchorElement, article);
  detailsLink.href = buildDetailsUrl(item.id);
  detailsLink.textContent = 'Деталі';
  return li;
}