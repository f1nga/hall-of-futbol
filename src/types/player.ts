import type { CollectionEntry } from 'astro:content';

/** A raw entry of the `players` content collection (one YAML file). */
export type PlayerEntry = CollectionEntry<'players'>;

/** Derived from the collection: the entry's file name. */
export type PlayerId = PlayerEntry['id'];

/** A player ready to use: its data plus its id. */
export interface Player extends Readonly<PlayerEntry['data']> {
  id: PlayerId;
}
