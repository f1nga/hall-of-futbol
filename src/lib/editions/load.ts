import { getCollection } from 'astro:content';

import { getClubs } from '@/lib/clubs';
import type { Edition } from '@/types/edition';
import type { HallId } from '@/types/hall';

/** A hall's editions, oldest first. The only reader of the editions collection. */
export async function getEditions(hall: HallId): Promise<readonly Edition[]> {
  const [entries, clubs] = await Promise.all([
    getCollection('editions', (entry) => entry.data.hall.id === hall),
    getClubs(),
  ]);
  const club = (id: string) => {
    const found = clubs.get(id);
    if (!found) throw new Error(`Unknown club "${id}" in the editions of "${hall}"`);
    return found;
  };

  return entries
    .map(({ id, data }) => ({
      id,
      season: data.season,
      year: data.year,
      score: data.score,
      venue: data.venue,
      neutralVenue: data.neutralVenue,
      winner: club(data.winner.id),
      runnerUp: club(data.runnerUp.id),
    }))
    .sort((a, b) => a.year - b.year);
}
