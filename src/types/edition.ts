import type { CollectionEntry } from 'astro:content';

import type { HallRename, NotHeld } from '@/types/hall';
import type { Participant } from '@/types/participant';

/**
 * How an edition was decided: a final, or the deciding match of a final
 * round-robin group (the 1950 World Cup, as FIFA records it).
 */
export const EDITION_DECIDERS = ['final', 'final-round'] as const;
export type EditionDecider = (typeof EDITION_DECIDERS)[number];

/** A raw entry of the `editions` content collection (one YAML file). */
export type EditionEntry = CollectionEntry<'editions'>;

/** An edition ready to render, with its finalists resolved to participants. */
export interface Edition extends Readonly<
  Omit<EditionEntry['data'], 'hall' | 'winner' | 'runnerUp' | 'hosts'>
> {
  id: EditionEntry['id'];
  /** Slugs of the host countries. */
  hosts: readonly string[];
  winner: Participant;
  runnerUp: Participant;
}

export interface TitleCount {
  participant: Participant;
  titles: number;
}

/** One place in a hall's chronology: an edition, or a year it was not held. */
export type ChampionSlot =
  { kind: 'edition'; year: number; edition: Edition } | ({ kind: 'not-held' } & NotHeld);

/** Consecutive slots under one name; `rename` marks the first under a new one. */
export interface EditionRun {
  rename?: HallRename;
  slots: readonly ChampionSlot[];
}

/**
 * Slots shown together: those whose final was played in one decade,
 * e.g. 1950, or every edition when the hall is not grouped by decade.
 */
export interface ChampionGroup {
  decade?: number;
  runs: readonly EditionRun[];
}
