import type { RodCategory, RodItem } from './types/rod.js';
export interface TitleUniqueContext {
  items?: readonly RodItem[];
  currentId?: string | null;
}
export interface DateRangeContext {
  today?: string;
}
export interface PriceCategoryContext {
  category?: RodCategory | string;
}
export interface ValidationContext
  extends TitleUniqueContext,
    DateRangeContext,
    PriceCategoryContext {
  rulesAccepted?: boolean;
}
export type FieldRule = (value: string, context: ValidationContext) => string;
export type FieldRulesMap = Record<string, readonly FieldRule[]>;
export function normalizeTitleForCompare(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}
export function validateTrimmedMinLength(
  value: string,
  minLength: number,
  fieldLabel: string,
): string {
  const trimmed = value.trim();
  if (trimmed.length < minLength) {
    return `${fieldLabel} має містити щонайменше ${minLength} символи.`;
  }
  return '';
}
export function validateTitleUnique(
  value: string,
  context: ValidationContext = {},
): string {
  const items = context.items ?? [];
  const currentId = context.currentId ?? null;
  const normalized = normalizeTitleForCompare(value);
  if (!normalized) {
    return '';
  }
  const duplicate = items.some(
    (item) => item.id !== currentId && normalizeTitleForCompare(item.title) === normalized,
  );
  return duplicate ? 'Позиція з такою назвою вже існує.' : '';
}
export function validateNotInFuture(
  value: string,
  context: ValidationContext = {},
): string {
  if (!value) {
    return '';
  }
  const today = context.today ?? new Date().toISOString().slice(0, 10);
  return value > today ? 'Дата не може бути в майбутньому.' : '';
}
export function validatePriceCategoryDependency(
  value: string,
  context: ValidationContext = {},
): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return '';
  }
  const price = Number(trimmed);
  if (!Number.isFinite(price)) {
    return '';
  }
  if (context.category === 'pro' && price < 1000) {
    return 'Для категорії Pro ціна має бути не менше 1000.';
  }
  return '';
}
export const FIELD_RULES: FieldRulesMap = {
  title: [
    (value) => validateTrimmedMinLength(value, 2, 'Назва'),
    validateTitleUnique,
  ],
  description: [
    (value) => validateTrimmedMinLength(value, 10, 'Короткий опис'),
  ],
  imageAlt: [
    (value) => validateTrimmedMinLength(value, 3, 'Alt-текст'),
  ],
  price: [
    validatePriceCategoryDependency,
  ],
  addedAt: [
    validateNotInFuture,
  ],
  comment: [
    (value) => validateTrimmedMinLength(value, 5, 'Коментар'),
  ],
};
export function runCustomRules(
  fieldName: string,
  value: string,
  context: ValidationContext = {},
  rulesMap: FieldRulesMap = FIELD_RULES,
): string {
  const rules = rulesMap[fieldName] ?? [];
  for (const rule of rules) {
    const message = rule(value, context);
    if (message) {
      return message;
    }
  }
  return '';
}