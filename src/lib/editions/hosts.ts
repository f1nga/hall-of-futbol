import type { Edition } from '@/types/edition';

/**
 * How many editions a host nation won, e.g. Uruguay in 1930. Undefined
 * unless every edition lists its hosts, so a partial record never shows.
 */
export function hostWins(editions: readonly Edition[]): number | undefined {
  if (editions.length === 0 || editions.some((edition) => edition.hosts.length === 0))
    return undefined;
  return editions.filter(
    ({ winner, hosts }) => winner.country !== undefined && hosts.includes(winner.country),
  ).length;
}
