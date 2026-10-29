import { getCollection } from 'astro:content';

import { slugify } from '@/lib/format/slug';
import type { Player, PlayerId } from '@/types/player';

/**
 * Every player, by id. The only reader of the players collection. Fails the
 * build when an id is not the slug of the name, or that slug plus a suffix
 * that tells two players apart (`ronaldo-nazario`).
 */
export async function getPlayers(): Promise<ReadonlyMap<PlayerId, Player>> {
  const entries = await getCollection('players');
  return new Map(
    entries.map(({ id, data }) => {
      const slug = slugify(data.name);
      if (id !== slug && !id.startsWith(`${slug}-`))
        throw new Error(`Player "${id}" should be "${slug}" or "${slug}-…" after "${data.name}"`);
      return [id, { id, name: data.name }];
    }),
  );
}
