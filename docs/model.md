# Модель каталогу вудок
| Поле | Тип | Тип TypeScript | Опис | Приклад | Вбудовані обмеження (HTML) | Власні правила валідації (JS) |
|---|---|---|---|---|---|---|
| `id` | `string` | `readonly string` | ID позиції | `"flimsy-rod"` | `required` (hidden) | `crypto.randomUUID()` / `id` при редагуванні |
| `title` | `string` | `string` | Назва | `"Flimsy Rod"` | `required`, `minlength="2"`, `maxlength="80"` | `trim()`, унікальність (`currentId`) |
| `category` | `string` | `RodCategory` | Код категорії | `"starter"` | `required` (radio) | Список допустимих категорій |
| `categoryLabel` | `string` | `string` | Назва категорії | `"Початкові"` | — | Зіставлення з `category` |
| `price` | `number` | `number` | Ціна | `2000` | `required`, `type="number"`, `min="0"`, `max="1000000"`, `step="1"` | `Number(value)`, межі значення |
| `addedAt` | `string` | `string` | Дата (`РРРР-ММ-ДД`) | `"2024-02-15"` | `required`, `type="date"`, `min="2020-01-01"` | `value <= context.today` |
| `description` | `string` | `string` | Короткий опис | `"Надійна вуглецева вудка..."` | `required`, `minlength="10"`, `maxlength="240"` | Довжина після `trim()` |
| `fullDescription` | `string` | `string \| null` | Повний опис (Лаб 8) | `"Композитна вудка середнього рівня..."` | `maxlength="1000"` | Довжина після `trim()`, порожнє → `null` |
| `inStock` | `boolean` | `boolean` | Наявність | `true` | `type="checkbox"` | `formData.has('inStock')` |
| `image` | `string` | `string` | Зображення | `"images/Carbon_Rod.webp"` | `required`, `pattern="^(images\/)?[\w\-.]+\.(webp|png|jpg|jpeg)$"` | Формат шляху |
| `imageAlt` | `string` | `string` | Alt-текст (Лаб 8) | `"Вуглецева вудка Carbon Rod"` | `required`, `minlength="5"`, `maxlength="160"` | Довжина після `trim()` |
| `variants` | `Array<Object>` | `readonly RodVariant[]` | Модифікації (Лаб 8) | `[{ name: "Базова", lureSpeed: 25, luckBonus: 10, maxWeightKg: 600 }]` | `required`, `min="1"` | Залежність з `category` / `price` |