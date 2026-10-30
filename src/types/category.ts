import type { ConfederationMap, ConfederationMeta } from '@/types/confederation';
import type { Country } from '@/types/country';
import type { Confederation, Hall, HallCategory, HallScope, HallTier } from '@/types/hall';
import type { IconName } from '@/types/icon';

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
  /** Position in navigation and listings. */
  order: number;
}

export type CategoryMap = Readonly<Record<HallCategory, CategoryMeta>>;

export interface CategoryGroup {
  category: HallCategory;
  halls: readonly Hall[];
}

/**
 * The halls of one region within a scope: a confederation's continental
 * halls, a country's domestic halls, or a list with no region (worldwide).
 */
export type RegionGroup =
  | { kind: 'none'; halls: readonly Hall[] }
  | {
      kind: 'confederation';
      confederation: Confederation;
      meta: ConfederationMeta;
      halls: readonly Hall[];
    }
  | {
      kind: 'country';
      country: Country;
      /** League, cup, super cup… in that order. */
      halls: readonly Hall[];
    };

/** What grouping a category's halls by region needs besides the halls. */
export interface CategoryRegionInputs {
  /** In display order within a confederation. */
  countries: readonly Country[];
  confederations: ConfederationMap;
}

/** One section of a category index: every hall of one scope, by region. */
export interface ScopeGroup {
  scope: HallScope;
  /** Halls across all its regions. */
  count: number;
  regions: readonly RegionGroup[];
}

/** One section of a category index grouped by tier: the halls of one tier. */
export interface TierGroup {
  tier: HallTier;
  count: number;
  halls: readonly Hall[];
}

/** A section of any category index, as its jump link names it. */
export interface IndexSectionLink {
  /** Anchor id of the section. */
  id: string;
  title: string;
  count: number;
}

/** A section of a category index, ready to render: by scope, or a flat list of one tier. */
export type IndexSectionData = IndexSectionLink &
  ({ kind: 'scope'; group: ScopeGroup } | { kind: 'tier'; group: TierGroup });
