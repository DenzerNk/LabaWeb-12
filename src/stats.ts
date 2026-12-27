import type { CollectionStats } from './collection.js';
import type { RodCategory } from './types/rod.js';
import { formatPrice } from './format.js';
import { isRodCategory } from './guards.js';
const avgFormatter = new Intl.NumberFormat('uk-UA', {
  maximumFractionDigits: 0,
});
const CATEGORY_LABELS: Record<RodCategory, string> = {
  starter: 'Початкові',
  pro: 'Професійні',
  special: 'Спеціальні',
  mythic: 'Міфічні',
};
function createStatRow(termText: string, valueText: string): HTMLDivElement {
  const row = document.createElement('div');
  row.className = 'stats__item';
  const dt = document.createElement('dt');
  dt.textContent = termText;
  const dd = document.createElement('dd');
  dd.textContent = valueText;
  row.append(dt, dd);
  return row;
}
export function renderStats(
  stats: CollectionStats,
  byCategory: Partial<Record<RodCategory, number>> | null | undefined,
  container: Element,
): void {
  const averageText = stats.average === null
    ? '—'
    : `${avgFormatter.format(stats.average)} C$`;
  const minText = stats.min === null ? '—' : formatPrice(stats.min);
  const maxText = stats.max === null ? '—' : formatPrice(stats.max);
  const summaryRows = [
    createStatRow('Знайдено позицій', String(stats.count)),
    createStatRow('В інвентарі', String(stats.inStock)),
    createStatRow('Середня ціна', averageText),
    createStatRow('Мінімальна ціна', minText),
    createStatRow('Максимальна ціна', maxText),
  ];
  const categoryRows = Object.entries(byCategory ?? {}).map(([catKey, count]) => {
    const label = isRodCategory(catKey) ? CATEGORY_LABELS[catKey] : catKey;
    return createStatRow(`Категорія «${label}»`, String(count));
  });
  container.replaceChildren(...summaryRows, ...categoryRows);
}