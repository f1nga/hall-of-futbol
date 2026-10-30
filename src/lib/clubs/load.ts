import { getCollection } from 'astro:content';

import { getCountries } from '@/lib/countries';
import type { Club, ClubId } from '@/types/club';

/** Every club, by id. The only reader of the clubs collection. */
export async function getClubs(): Promise<ReadonlyMap<ClubId, Club>> {
  const [entries, countries] = await Promise.all([getCollection('clubs'), getCountries()]);
  const known = new Set(countries.map((country) => country.slug));
  return new Map(
    entries.map(({ id, data }) => {
      if (!known.has(data.country.id))
        throw new Error(`Club "${id}" names an unknown country "${data.country.id}"`);
      return [id, { ...data, id, country: data.country.id }];
    }),
  );
}
