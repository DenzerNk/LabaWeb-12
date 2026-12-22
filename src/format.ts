import type { RodCategory } from './types/rod.js';
const numberFormatter = new Intl.NumberFormat('uk-UA', {
  maximumFractionDigits: 0,
});
const dateFormatter = new Intl.DateTimeFormat('uk-UA', {
  dateStyle: 'long',
  timeZone: 'UTC',
});
const pluralRules = new Intl.PluralRules('uk-UA');
export interface PluralForms {
  one: string;
  few: string;
  many: string;
  other: string;
}
export function formatPrice(value: number): string {
  const num = Number(value);
  return `${numberFormatter.format(Number.isFinite(num) ? num : 0)} C$`;
}
export function formatDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? String(isoDate) : dateFormatter.format(parsed);
}
export function pluralize(count: number, forms: PluralForms): string {
  const rule = pluralRules.select(Number(count) || 0);
  switch (rule) {
    case 'one':
      return forms.one;
    case 'few':
      return forms.few;
    case 'many':
      return forms.many;
    case 'zero':
    case 'two':
    case 'other':
      return forms.other;
  }
}
export function buildDetailsUrl(id: string, baseUrl = 'https://example.invalid/'): string {
  const url = new URL('details.html', baseUrl);
  url.searchParams.set('id', String(id));
  return `${url.pathname}${url.search}`;
}
export function categoryLabel(category: RodCategory): string {
  switch (category) {
    case 'starter':
      return 'Початкові';
    case 'pro':
      return 'Професійні';
    case 'special':
      return 'Спеціальні';
    case 'mythic':
      return 'Міфічні';
    default: {
      const exhaustiveCheck: never = category;
      return exhaustiveCheck;
    }
  }
}