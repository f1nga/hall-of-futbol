import type { CollectionEntry } from 'astro:content';

import type { Club } from '@/types/club';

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
