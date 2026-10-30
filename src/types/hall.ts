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

/** Display name of each hall type, e.g. "Super cup". */
export type HallTypeLabels = Readonly<Record<HallType, string>>;

/**
 * Editorial importance of a hall among those of its category, e.g. the
 * Champions League (major) vs the Europa League (other). A judgement, not
 * derived from data. Defaults to `major`.
 */
export const HALL_TIERS = ['major', 'other'] as const;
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

/** How a hall's page lists its champions: under a heading per decade, or in one run. */
export const CHAMPION_GROUPINGS = ['decade', 'none'] as const;
export type ChampionGrouping = (typeof CHAMPION_GROUPINGS)[number];

/** A raw entry of the `halls` content collection (one YAML file). */
export type HallEntry = CollectionEntry<'halls'>;

/** Derived from the collection: the entry's file name. */
export type HallId = HallEntry['id'];

export type HallData = HallEntry['data'];

export type FormerName = HallData['formerNames'][number];

/** A year an edition was due but not held, e.g. 1942 (Second World War). */
export type NotHeld = HallData['notHeld'][number];

/** A change of name, e.g. European Cup → UEFA Champions League from the 1993 final. */
export interface HallRename {
  from: string;
  to: string;
  /** First year in which the new name was in use. */
  firstYear: number;
}

/** How a hall's name changed over its history, for its page's history line. */
export type HallHistory =
  | { kind: 'unchanged' }
  | { kind: 'renamed'; originalName: string; year: number }
  /** Back to its name after an interim one, e.g. FIFA Ballon d'Or from 2010 to 2015. */
  | { kind: 'interlude'; interim: string; from: number; to: number };

/**
 * The historical facts of a hall. A `live` hall must carry all of them; a
 * `coming-soon` one may be only a name in the index, so they are optional
 * until it is published.
 */
export const HALL_FACT_KEYS = [
  'since',
  'firstEdition',
  'firstAwardedYear',
  'status',
  'description',
  'sources',
] as const;
export type HallFactKey = (typeof HALL_FACT_KEYS)[number];

/** A hall ready to render: its data plus a resolved slug, href and icon. */
export interface Hall extends Omit<HallData, 'slug' | 'icon'> {
  id: HallId;
  slug: string;
  href: `/${string}`;
  icon: IconName;
}

/** A hall with its facts filled in: every `live` hall, and those coming soon that already have them. */
export type DocumentedHall = Hall & Required<Pick<Hall, HallFactKey>>;
