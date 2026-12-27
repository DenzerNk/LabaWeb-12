import { pluralize, type PluralForms } from './format.js';
export const CARD_ACTIONS = ['favorite', 'toggle-description'] as const;
export type CardAction = (typeof CARD_ACTIONS)[number];
export function isCardAction(value: string | undefined): value is CardAction {
  return CARD_ACTIONS.some((action) => action === value);
}
const FAVORITE_FORMS: PluralForms = {
  one: 'вудка',
  few: 'вудки',
  many: 'вудок',
  other: 'вудок',
};
export function formatFavoritesCounter(count: number): string {
  const n = Number.isFinite(count) ? Math.trunc(count) : 0;
  return `У вибраному ${n} ${pluralize(n, FAVORITE_FORMS)}`;
}
export function updateFavoritesCounter(
  counterElement: Element,
  container: ParentNode,
): number {
  const activeCount = container.querySelectorAll(
    '[data-action="favorite"][aria-pressed="true"]',
  ).length;
  counterElement.textContent = formatFavoritesCounter(activeCount);
  return activeCount;
}
function toggleFavorite(button: HTMLButtonElement): void {
  const isPressed = button.getAttribute('aria-pressed') === 'true';
  const nextPressed = !isPressed;
  button.setAttribute('aria-pressed', String(nextPressed));
  button.textContent = nextPressed ? 'У вибраному' : 'У вибране';
}
function toggleDescription(button: HTMLButtonElement, card: HTMLElement): void {
  const isExpanded = button.getAttribute('aria-expanded') === 'true';
  const nextExpanded = !isExpanded;
  const controlsId = button.getAttribute('aria-controls');
  let panel: HTMLElement | null = null;
  if (controlsId) {
    const candidate = card.querySelector(`#${CSS.escape(controlsId)}`);
    if (candidate instanceof HTMLElement) {
      panel = candidate;
    }
  }
  button.setAttribute('aria-expanded', String(nextExpanded));
  button.textContent = nextExpanded ? 'Сховати опис' : 'Показати опис';
  if (panel) {
    panel.hidden = !nextExpanded;
  }
}
export function createCatalogClickHandler(
  counterElement: Element | null | undefined,
): (event: MouseEvent) => void {
  return function handleCatalogClick(event: MouseEvent): void {
    const target = event.target;
    const currentTarget = event.currentTarget;
    if (!(target instanceof Element) || !(currentTarget instanceof HTMLElement)) {
      return;
    }
    const actionEl = target.closest('[data-action]');
    if (!(actionEl instanceof HTMLButtonElement) || !currentTarget.contains(actionEl)) {
      return;
    }
    const card = actionEl.closest('.rod-card');
    if (!(card instanceof HTMLElement)) {
      return;
    }
    const action = actionEl.dataset.action;
    if (!isCardAction(action)) {
      return;
    }
    switch (action) {
      case 'favorite':
        toggleFavorite(actionEl);
        if (counterElement) {
          updateFavoritesCounter(counterElement, currentTarget);
        }
        break;
      case 'toggle-description':
        toggleDescription(actionEl, card);
        break;
      default: {
        const unreachable: never = action;
        throw new Error(`Невідома дія ${String(unreachable)}`);
      }
    }
  };
}