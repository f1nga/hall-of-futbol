import type { Edition } from '@/types/edition';

/**
 * How many editions a host nation won, e.g. Uruguay in 1930. Undefined
 * unless every edition is a final that lists its hosts, so a partial record
 * never shows.
 */
export function hostWins(editions: readonly Edition[]): number | undefined {
  const finals = editions.flatMap((edition) => (edition.kind === 'match' ? [edition] : []));
  if (finals.length === 0 || finals.length < editions.length) return undefined;
  if (finals.some((edition) => edition.hosts.length === 0)) return undefined;
  return finals.filter(
    ({ winner, hosts }) => winner.country !== undefined && hosts.includes(winner.country),
  ).length;
}
