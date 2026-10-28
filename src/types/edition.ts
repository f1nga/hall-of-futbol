import type { CollectionEntry } from 'astro:content';

import type { Club } from '@/types/club';
import type { HallRename } from '@/types/hall';

/** A raw entry of the `editions` content collection (one YAML file). */
export type EditionEntry = CollectionEntry<'editions'>;

/** An edition ready to render, with its finalists resolved to clubs. */
export interface Edition extends Readonly<
  Omit<EditionEntry['data'], 'hall' | 'winner' | 'runnerUp'>
> {
  id: EditionEntry['id'];
  winner: Club;
  runnerUp: Club;
}

export interface TitleCount {
  club: Club;
  titles: number;
}

/** Consecutive editions under one name; `rename` marks the first under a new one. */
export interface EditionRun {
  rename?: HallRename;
  editions: readonly Edition[];
}

/** Editions whose final was played in one decade, e.g. 1950. */
export interface DecadeGroup {
  decade: number;
  runs: readonly EditionRun[];
}
