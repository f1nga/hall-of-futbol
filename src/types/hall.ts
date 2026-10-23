import type { IconName } from '@/types/icon';

export type HallId =
  'champions-league' | 'libertadores' | 'world-cup' | 'ballon-dor' | 'golden-shoe';

export type HallKind = 'competition' | 'award';

export type HallStatus = 'coming-soon' | 'live';

export interface Hall {
  id: HallId;
  /** Full, formal name. */
  name: string;
  /** Compact name for navigation. */
  shortName: string;
  href: `/${string}`;
  kind: HallKind;
  /** Year of the first edition (for seasons, the year it kicked off). */
  since: number;
  /** Human-readable first edition, e.g. a season like "1955–56". */
  firstEdition: string;
  description: string;
  icon: IconName;
  status: HallStatus;
}
