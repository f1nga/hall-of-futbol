import type { CollectionEntry } from 'astro:content';

import type { HallRename } from '@/types/hall';
import type { Participant } from '@/types/participant';

/** A raw entry of the `editions` content collection (one YAML file). */
export type EditionEntry = CollectionEntry<'editions'>;

/** An edition ready to render, with its finalists resolved to participants. */
export interface Edition extends Readonly<
  Omit<EditionEntry['data'], 'hall' | 'winner' | 'runnerUp'>
> {
  id: EditionEntry['id'];
  winner: Participant;
  runnerUp: Participant;
}

export interface TitleCount {
  participant: Participant;
  titles: number;
}

/** Consecutive editions under one name; `rename` marks the first under a new one. */
export interface EditionRun {
  rename?: HallRename;
  editions: readonly Edition[];
}

/**
 * Editions shown together: those whose final was played in one decade,
 * e.g. 1950, or every edition when the hall is not grouped by decade.
 */
export interface ChampionGroup {
  decade?: number;
  runs: readonly EditionRun[];
}
