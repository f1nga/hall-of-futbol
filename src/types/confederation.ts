import type { Country } from '@/types/country';
import type { Confederation, Hall, Publication } from '@/types/hall';

export interface ConfederationMeta {
  /** Region name on index pages, e.g. "Europe". */
  label: string;
  /** Position in listings. */
  order: number;
  /** `coming-soon` while the region's listing is still incomplete. */
  publication: Publication;
}

export type ConfederationMap = Readonly<Record<Confederation, ConfederationMeta>>;

export interface CountryGroup {
  country: Country;
  /** League, cup, super cup… in that order. */
  halls: readonly Hall[];
}

/** One region of a category index: its international halls, then its countries. */
export interface ConfederationGroup {
  confederation: Confederation;
  meta: ConfederationMeta;
  /** Continental halls (worldwide ones for FIFA). */
  international: readonly Hall[];
  domestic: readonly CountryGroup[];
}
