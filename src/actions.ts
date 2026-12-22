import { pluralize, type PluralForms } from './format.js';
const FAVORITE_FORMS: PluralForms = {
  one: 'вудка',
  few: 'вудки',
  many: 'вудок',
  other: 'вудок',
};
export function formatFavoritesCounter(count: number): string {
  const n = Number(count) || 0;
  return `У вибраному ${n} ${pluralize(n, FAVORITE_FORMS)}`;
}
export function updateFavoritesCounter(
  counterElement: Element,
  container: ParentNode,
): number {
  const activeCount = container.querySelectorAll('[data-action="favorite"][aria-pressed="true"]').length;
  counterElement.textContent = formatFavoritesCounter(activeCount);
  return activeCount;
}
function toggleFavorite(button: HTMLElement): void {
  const isPressed = button.getAttribute('aria-pressed') === 'true';
  const nextPressed = !isPressed;
  button.setAttribute('aria-pressed', String(nextPressed));
  button.textContent = nextPressed ? 'У вибраному' : 'У вибране';
}
function toggleDescription(button: HTMLElement, card: Element): void {
  const isExpanded = button.getAttribute('aria-expanded') === 'true';
  const nextExpanded = !isExpanded;
  const controlsId = button.getAttribute('aria-controls');
  const panel = controlsId
    ? card.querySelector<HTMLElement>(`#${CSS.escape(controlsId)}`)
    : null;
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
    if (!(target instanceof Element) || !(currentTarget instanceof Element)) {
      return;
    }
    const button = target.closest<HTMLElement>('[data-action]');
    if (!button || !currentTarget.contains(button)) {
      return;
    }
    const card = button.closest('.rod-card');
    if (!card) {
      return;
    }
    if (button.dataset.action === 'favorite') {
      toggleFavorite(button);
      if (counterElement) {
        updateFavoritesCounter(counterElement, currentTarget);
      }
    } else if (button.dataset.action === 'toggle-description') {
      toggleDescription(button, card);
    }
  };
}