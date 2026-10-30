import type { CollectionEntry } from 'astro:content';

import type { HallRename, NotHeld } from '@/types/hall';
import type { Participant } from '@/types/participant';

/**
 * How an edition was decided: a final; the deciding match of a final
 * round-robin group (the 1950 World Cup, as FIFA records it); or a final
 * round-robin with no decider (early AFC Asian Cup editions).
 */
export const EDITION_DECIDERS = ['final', 'final-round', 'round-robin'] as const;
export type EditionDecider = (typeof EDITION_DECIDERS)[number];

/** A final between two finalists (club and national-team halls) or an award to winners. */
export const EDITION_KINDS = ['match', 'award'] as const;
export type EditionKind = (typeof EDITION_KINDS)[number];

/** A raw entry of the `editions` content collection (one YAML file). */
export type EditionEntry = CollectionEntry<'editions'>;

type EditionData = EditionEntry['data'];
export type AwardEditionData = Extract<EditionData, { winners: unknown }>;
export type MatchEditionData = Exclude<EditionData, AwardEditionData>;

/** An edition decided by a final, with its finalists resolved to participants. */
export interface MatchEdition extends Readonly<
  Omit<MatchEditionData, 'hall' | 'winner' | 'runnerUp' | 'hosts'>
> {
  kind: 'match';
  id: EditionEntry['id'];
  /** Slugs of the host countries. */
  hosts: readonly string[];
  winner: Participant;
  runnerUp: Participant;
}

/** One winner of an award edition, with player, club and nation resolved. */
export interface AwardWinner {
  /** Under the flag of `nation`. */
  player: Participant;
  club: Participant;
  /** As named in that edition's year, e.g. West Germany in 1970. */
  nation: Participant;
  goals?: number;
  points?: number;
}

/** An edition of an individual award: one winner, or several when it was shared. */
export interface AwardEdition extends Readonly<Omit<AwardEditionData, 'hall' | 'winners'>> {
  kind: 'award';
  id: EditionEntry['id'];
  winners: readonly AwardWinner[];
}

export type Edition = MatchEdition | AwardEdition;

export interface TitleCount {
  participant: Participant;
  titles: number;
}

/** A year a hall was not held, with the season it would have been. */
export type NotHeldSlot = { kind: 'not-held'; season: string } & NotHeld;

/** One place in a hall's chronology: an edition, or a year it was not held. */
export type ChampionSlot = { kind: 'edition'; year: number; edition: Edition } | NotHeldSlot;

/** Consecutive slots under one name; `rename` marks the first under a new one. */
export interface EditionRun {
  rename?: HallRename;
  slots: readonly ChampionSlot[];
}

/**
 * Slots shown together: those whose final or award fell in one decade,
 * e.g. 1950, or every edition when the hall is not grouped by decade.
 */
export interface ChampionGroup {
  decade?: number;
  runs: readonly EditionRun[];
}
