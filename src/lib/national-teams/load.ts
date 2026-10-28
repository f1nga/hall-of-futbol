import { getCollection } from 'astro:content';

import { getCountries } from '@/lib/countries';
import type { NationalTeam, NationalTeamId } from '@/types/national-team';

/** Every national team, by id. The only reader of the nationalTeams collection. */
export async function getNationalTeams(): Promise<ReadonlyMap<NationalTeamId, NationalTeam>> {
  const [entries, countries] = await Promise.all([getCollection('nationalTeams'), getCountries()]);
  const known = new Set(countries.map((country) => country.slug));
  return new Map(
    entries.map(({ id, data }) => {
      if (!known.has(data.country.id))
        throw new Error(`National team "${id}" names an unknown country "${data.country.id}"`);
      return [
        id,
        { id, name: data.name, country: data.country.id, historicalNames: data.historicalNames },
      ];
    }),
  );
}
