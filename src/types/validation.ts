import type { RodItem } from './rod.js';
export interface ValidationContext {
  items: readonly RodItem[];
  currentId: string | null;
  today: string;
  category?: string;
  consentChecked?: boolean;
}
export type Validator = (value: string, context: ValidationContext) => string;