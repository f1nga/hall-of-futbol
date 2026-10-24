import { getCollection } from 'astro:content';

import type { Country } from '@/types/country';

/** Every country, by name. The only reader of the countries collection. */
export async function getCountries(): Promise<readonly Country[]> {
  const entries = await getCollection('countries');
  return entries
    .map((entry) => ({ ...entry.data, slug: entry.id }))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
}
