import type { CollectionEntry } from 'astro:content';

/** A raw entry of the `nationalTeams` content collection (one YAML file). */
export type NationalTeamEntry = CollectionEntry<'nationalTeams'>;

/** Derived from the collection: the entry's file name. */
export type NationalTeamId = NationalTeamEntry['id'];

export type HistoricalName = NationalTeamEntry['data']['historicalNames'][number];

/** A national team ready to use: its data, its id and its country's slug. */
export interface NationalTeam extends Readonly<
  Omit<NationalTeamEntry['data'], 'country' | 'sources'>
> {
  id: NationalTeamId;
  country: string;
}
