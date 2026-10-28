import type { Confederation, Publication } from '@/types/hall';

export interface ConfederationMeta {
  /** Region name on index pages, e.g. "Europe". */
  label: string;
  /** Position in listings. */
  order: number;
  /** `coming-soon` while the region's listing is still incomplete. */
  publication: Publication;
}

export type ConfederationMap = Readonly<Record<Confederation, ConfederationMeta>>;
