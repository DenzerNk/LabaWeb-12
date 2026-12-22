export const ROD_CATEGORIES = [
  'starter',
  'pro',
  'special',
  'mythic',
] as const;
export type RodCategory = (typeof ROD_CATEGORIES)[number];
export interface RodVariant {
  name: string;
  lureSpeed: number;
  luckBonus: number;
  maxWeightKg: number;
}
export interface RodItem {
  readonly id: string;
  title: string;
  category: RodCategory;
  categoryLabel: string;
  price: number;
  addedAt: string;
  description: string;
  fullDescription: string | null;
  inStock: boolean;
  image: string;
  imageAlt: string;
  variants: readonly RodVariant[];
}
export type NewRodItem = Omit<RodItem, 'id'>;