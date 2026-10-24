import { getCollection } from 'astro:content';

import { categories } from '@/data/categories';
import { assertKnownCountries, getCountries } from '@/lib/countries';
import { sortHalls } from '@/lib/halls/collections';
import { assertUniqueHrefs } from '@/lib/halls/href';
import { toHall } from '@/lib/halls/normalise';
import type { Hall } from '@/types/hall';

/** Every hall, normalised and sorted. The only reader of the halls collection. */
export async function getHalls(): Promise<readonly Hall[]> {
  const entries = await getCollection('halls');
  const halls = sortHalls(
    entries.map((entry) => toHall(entry, categories)),
    categories,
  );
  assertUniqueHrefs(halls);
  assertKnownCountries(halls, await getCountries());
  return halls;
}
