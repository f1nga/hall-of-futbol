import type { CollectionEntry } from 'astro:content';

/** A raw entry of the `countries` content collection (one YAML file). */
export type CountryEntry = CollectionEntry<'countries'>;

/** A country ready to use: its data plus its slug (the entry id). */
export interface Country extends Readonly<CountryEntry['data']> {
  slug: CountryEntry['id'];
}
