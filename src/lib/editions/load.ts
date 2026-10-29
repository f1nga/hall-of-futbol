import { getCollection } from 'astro:content';

import { getCountries } from '@/lib/countries';
import { assertAwardFigures, toAwardEdition } from '@/lib/editions/award';
import { editionKind } from '@/lib/editions/kind';
import { toMatchEdition } from '@/lib/editions/match';
import { finalistResolver, participantResolvers } from '@/lib/editions/participants';
import type { AwardEdition, Edition } from '@/types/edition';
import type { Hall } from '@/types/hall';

/**
 * A hall's editions, oldest first. The only reader of the editions
 * collection. Award halls must list winners and other halls finals, each
 * resolved against the collection their category names.
 */
export async function getEditions(
  hall: Pick<Hall, 'id' | 'category' | 'focus' | 'notHeld'>,
): Promise<readonly Edition[]> {
  const [entries, resolvers, countries] = await Promise.all([
    getCollection('editions', (entry) => entry.data.hall.id === hall.id),
    participantResolvers(),
    getCountries(),
  ]);
  const kind = editionKind(hall.category);
  const finalist = finalistResolver(hall.category, resolvers);
  const known = new Set(countries.map((country) => country.slug));
  const host = (id: string) => {
    if (!known.has(id)) throw new Error(`"${id}" is not a known host`);
    return id;
  };
  const notHeld = new Set(hall.notHeld.map((gap) => gap.year));

  const editions = entries
    .map(({ id, data }): Edition => {
      try {
        if (notHeld.has(data.year)) throw new Error(`${data.year} is listed as not held`);
        if ('winners' in data) {
          if (kind !== 'award') throw new Error('Only award halls list winners');
          return toAwardEdition(id, data, resolvers);
        }
        if (kind === 'award') throw new Error('Award halls list winners, not a final');
        return toMatchEdition(id, data, finalist, host);
      } catch (error) {
        throw new Error(`In edition "${id}" of "${hall.id}": ${(error as Error).message}`, {
          cause: error,
        });
      }
    })
    .sort((a, b) => a.year - b.year);

  if (kind === 'award')
    assertAwardFigures(
      hall,
      editions.filter((edition): edition is AwardEdition => edition.kind === 'award'),
    );
  return editions;
}
