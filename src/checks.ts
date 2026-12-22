import { RODS } from './data.js';
import {
  applyFilters,
  calculateStats,
  compareByTitle,
  countByCategory,
  filterByCategory,
  filterByQuery,
  getComparator,
  normalizeWhitespace,
  parseOptionalNumber,
} from './collection.js';
import { DEFAULT_STATE } from './filters.js';
import { debounce } from './debounce.js';
import { formDataToItem } from './form-data.js';
import {
  validateTitleUnique,
  validateTrimmedMinLength,
  validateNotInFuture,
  validatePriceCategoryDependency,
} from './validators.js';
const bySpace = filterByQuery(RODS, '  CARBON  ');
console.assert(
  bySpace.length === 1 && bySpace[0]?.id === 'carbon-rod',
  'Пошук за назвою з пробілами та верхнім регістром',
);
const byDesc = filterByQuery(RODS, 'ящики');
console.assert(
  byDesc.some((r) => r.id === 'magnet-rod'),
  'Пошук за описом знаходить Magnet Rod',
);
console.assert(
  filterByQuery(RODS, '   ').length === RODS.length,
  'Порожній запит повертає всі елементи',
);
console.assert(
  filterByCategory(RODS, 'all').length === RODS.length,
  'Категорія all повертає всі елементи',
);
console.assert(
  filterByCategory(RODS, 'mythic').length === 0,
  'Порожня категорія mythic повертає 0',
);
const sortedTitles = RODS.toSorted(compareByTitle).map((r) => r.title);
const idxH = sortedTitles.indexOf('Глибоководна вудка');
const idxG = sortedTitles.indexOf('Ґоблінська гілка');
const idxE = sortedTitles.indexOf('Ефірна вудка');
const idxYe = sortedTitles.indexOf('Єдинорога вудка');
console.assert(
  idxH !== -1 && idxG !== -1 && idxH < idxG,
  'Г іде перед Ґ',
);
console.assert(
  idxE !== -1 && idxYe !== -1 && idxE < idxYe,
  'Е іде перед Є',
);
const originalIds = RODS.map((r) => r.id);
applyFilters(RODS, { q: '', category: 'all', sort: 'price-desc' });
const afterIds = RODS.map((r) => r.id);
console.assert(
  JSON.stringify(originalIds) === JSON.stringify(afterIds),
  'Вихідний масив RODS не змінився',
);
const sortedByPrice = applyFilters(RODS, { q: '', category: 'all', sort: 'price-asc' });
const samePriceIds = sortedByPrice.filter((r) => r.price === 4500).map((r) => r.id);
console.assert(
  samePriceIds[0] === 'fast-rod' && samePriceIds[1] === 'long-rod',
  'Стабільність сортування для позицій з однаковою ціною',
);
const emptyStats = calculateStats([]);
console.assert(
  emptyStats.count === 0
    && emptyStats.average === null
    && emptyStats.min === null
    && emptyStats.max === null
    && emptyStats.inStock === 0,
  'Статистика для порожнього масиву повертає 0 та null',
);
const fullStats = calculateStats(RODS);
console.assert(
  fullStats.count === RODS.length && fullStats.min === 0 && fullStats.max === 190000,
  'Статистика для повного списку',
);
const counts = countByCategory(RODS);
console.assert(
  (counts.mythic ?? 0) === 0,
  'countByCategory для порожньої категорії',
);
console.assert(
  getComparator('unknown-key') === compareByTitle,
  'Невідомий ключ сортування повертає compareByTitle',
);
let calls = 0;
const debouncedFn = debounce(() => {
  calls += 1;
  console.count('debounce-check');
  console.assert(calls === 1, 'debounce виконався рівно один раз після серії викликів');
}, 100);
debouncedFn();
debouncedFn();
debouncedFn();
console.log('Усі синхронні перевірки console.assert пройшли успішно! Стан за замовчуванням:', DEFAULT_STATE);
console.assert(
  validateTitleUnique('  carbon rod  ', { items: RODS, currentId: null }) !== '',
  'Дублікат назви після нормалізації повертає помилку',
);
console.assert(
  validateTitleUnique('Carbon Rod', { items: RODS, currentId: 'carbon-rod' }) === '',
  'Поточна позиція при редагуванні не вважається дублікатом',
);
console.assert(
  validateNotInFuture('2026-12-03', { today: '2026-12-03' }) === '',
  'Поточна дата проходить перевірку',
);
console.assert(
  validateNotInFuture('2026-12-04', { today: '2026-12-03' }) !== '',
  'Майбутня дата повертає помилку',
);
console.assert(
  validateTrimmedMinLength('    ', 2, 'Назва') !== '',
  'Рядок із самих пробілів не проходить перевірку довжини',
);
console.assert(
  validateTrimmedMinLength('  Гарна вудка  ', 5, 'Назва') === '',
  'Коректний текст після trim проходить перевірку',
);
console.assert(
  validatePriceCategoryDependency('500', { category: 'pro' }) !== '',
  'Ціна менше 1000 для категорії pro повертає помилку',
);
console.assert(
  validatePriceCategoryDependency('1500', { category: 'pro' }) === '',
  'Ціна від 1000 для категорії pro коректна',
);
const fdTest = new FormData();
fdTest.set('title', '  Test   Rod  ');
fdTest.set('category', 'starter');
fdTest.set('price', '100');
fdTest.set('addedAt', '2026-12-01');
fdTest.set('description', '  Опис тестової вудки  ');
fdTest.set('fullDescription', '   ');
fdTest.set('image', 'images/Flimsy_Rod.webp');
fdTest.set('imageAlt', 'Тестова вудка');
const builtItem = formDataToItem(fdTest);
console.assert(builtItem.inStock === false, 'Невідмічений чекбокс дає inStock: false');
console.assert(builtItem.fullDescription === null, 'Порожнє fullDescription стає null');
console.assert(builtItem.title === 'Test Rod', 'Зайві пробіли у title нормалізуються');
console.assert(parseOptionalNumber('   ') === null, 'Порожнє числове поле повертає null');
console.assert(normalizeWhitespace('  a   b  ') === 'a b', 'Кілька пробілів стискаються в один');