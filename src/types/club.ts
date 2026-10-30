import type { CollectionEntry } from 'astro:content';

/** A raw entry of the `clubs` content collection (one YAML file). */
export type ClubEntry = CollectionEntry<'clubs'>;

/** Derived from the collection: the entry's file name. */
export type ClubId = ClubEntry['id'];

/** A club ready to render: its data, its id and its country's slug. */
export interface Club extends Readonly<Omit<ClubEntry['data'], 'country'>> {
  id: ClubId;
  country: string;
}
