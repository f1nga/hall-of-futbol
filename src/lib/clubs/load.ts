import { getCollection } from 'astro:content';

import type { Club, ClubId } from '@/types/club';

/** Every club, by id. The only reader of the clubs collection. */
export async function getClubs(): Promise<ReadonlyMap<ClubId, Club>> {
  const entries = await getCollection('clubs');
  return new Map(entries.map((entry) => [entry.id, { ...entry.data, id: entry.id }]));
}
