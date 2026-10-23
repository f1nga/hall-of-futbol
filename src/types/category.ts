import type { Hall, HallCategory, Publication } from '@/types/hall';
import type { IconName } from '@/types/icon';

export interface PluralForms {
  one: string;
  other: string;
}

export interface CategoryMeta {
  /** Plural heading, e.g. "Club competitions". */
  label: string;
  /** Singular form, e.g. "Club competition". */
  singular: string;
  /** Label in the site navigation. */
  navLabel: string;
  /** First URL segment of every hall in the category, e.g. "club". */
  segment: string;
  /** Default icon for halls without an override. */
  icon: IconName;
  /** Compact noun for counts, e.g. "2 club · 1 national-team · 2 awards". */
  countNoun: PluralForms;
  /** Position in navigation and listings. */
  order: number;
  /** Whether the category's index page is published yet. */
  publication: Publication;
}

export type CategoryMap = Readonly<Record<HallCategory, CategoryMeta>>;

export interface CategoryGroup {
  category: HallCategory;
  halls: readonly Hall[];
}
