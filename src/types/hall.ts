import type { CollectionEntry } from 'astro:content';

import type { IconName } from '@/types/icon';

/*
 * Hall taxonomy. These tuples are the single definition of every allowed
 * value: the content schema validates against them and the types below are
 * derived from them.
 */

export const HALL_CATEGORIES = ['club', 'national-team', 'individual-award'] as const;
export type HallCategory = (typeof HALL_CATEGORIES)[number];

export const HALL_SCOPES = ['domestic', 'continental', 'worldwide'] as const;
export type HallScope = (typeof HALL_SCOPES)[number];

export const HALL_TYPES = [
  'league',
  'cup',
  'super-cup',
  'league-cup',
  'tournament',
  'award',
] as const;
export type HallType = (typeof HALL_TYPES)[number];

/** Standing of a competition among its peers, e.g. Champions League vs Europa League. */
export const HALL_TIERS = ['main', 'secondary'] as const;
export type HallTier = (typeof HALL_TIERS)[number];

/** What an individual award recognises. */
export const AWARD_FOCUSES = [
  'overall',
  'goalscoring',
  'young-player',
  'goalkeeper',
  'position',
] as const;
export type AwardFocus = (typeof AWARD_FOCUSES)[number];

/** Territory a hall covers (not necessarily its organiser). */
export const CONFEDERATIONS = [
  'FIFA',
  'UEFA',
  'CONMEBOL',
  'CONCACAF',
  'CAF',
  'AFC',
  'OFC',
] as const;
export type Confederation = (typeof CONFEDERATIONS)[number];

export const GENDERS = ['men', 'women'] as const;
export type Gender = (typeof GENDERS)[number];

/** Lifecycle of the competition or award itself. */
export const HALL_STATUSES = ['active', 'defunct'] as const;
export type HallStatus = (typeof HALL_STATUSES)[number];

/** Whether the hall's page on this site is published yet. */
export const PUBLICATIONS = ['coming-soon', 'live'] as const;
export type Publication = (typeof PUBLICATIONS)[number];

/** A raw entry of the `halls` content collection (one YAML file). */
export type HallEntry = CollectionEntry<'halls'>;

/** Derived from the collection: the entry's file name. */
export type HallId = HallEntry['id'];

export type HallData = HallEntry['data'];

export type FormerName = HallData['formerNames'][number];

/** A hall ready to render: its data plus a resolved slug, href and icon. */
export interface Hall extends Omit<HallData, 'slug' | 'icon'> {
  id: HallId;
  slug: string;
  href: `/${string}`;
  icon: IconName;
}

/**
 * Shape of the hand-written hall list in `config/site.ts`. Removed once every
 * consumer reads the halls content collection.
 */
export type LegacyHallId =
  'champions-league' | 'libertadores' | 'world-cup' | 'ballon-dor' | 'golden-shoe';

export type LegacyHallKind = 'competition' | 'award';

export interface LegacyHall {
  id: LegacyHallId;
  /** Full, formal name. */
  name: string;
  /** Compact name for navigation. */
  shortName: string;
  href: `/${string}`;
  kind: LegacyHallKind;
  /** Year of the first edition (for seasons, the year it kicked off). */
  since: number;
  /** Human-readable first edition, e.g. a season like "1955–56". */
  firstEdition: string;
  description: string;
  icon: IconName;
  status: Publication;
}
