import { getCollection } from 'astro:content';

import { participantResolver } from '@/lib/editions/participants';
import type { Edition } from '@/types/edition';
import type { Hall } from '@/types/hall';

/** A hall's editions, oldest first. The only reader of the editions collection. */
export async function getEditions(
  hall: Pick<Hall, 'id' | 'category' | 'notHeld'>,
): Promise<readonly Edition[]> {
  const [entries, resolve] = await Promise.all([
    getCollection('editions', (entry) => entry.data.hall.id === hall.id),
    participantResolver(hall.category),
  ]);
  const finalist = (id: string, year: number) => {
    try {
      return resolve(id, year);
    } catch (error) {
      throw new Error(`In the editions of "${hall.id}": ${(error as Error).message}`, {
        cause: error,
      });
    }
  };

  const notHeld = new Set(hall.notHeld.map((gap) => gap.year));
  for (const { id, data } of entries)
    if (notHeld.has(data.year))
      throw new Error(`Edition "${id}" is in a year "${hall.id}" lists as not held`);

  return entries
    .map(({ id, data }) => ({
      id,
      season: data.season,
      year: data.year,
      score: data.score,
      venue: data.venue,
      neutralVenue: data.neutralVenue,
      decidedBy: data.decidedBy,
      winner: finalist(data.winner, data.year),
      runnerUp: finalist(data.runnerUp, data.year),
    }))
    .sort((a, b) => a.year - b.year);
}
