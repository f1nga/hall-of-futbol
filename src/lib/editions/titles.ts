import { editionWinners } from '@/lib/editions/kind';
import type { Edition, TitleCount } from '@/types/edition';

/**
 * Every winner with its number of titles, most first, then by name. Each is
 * named as at its latest title, e.g. Germany (2014) rather than West Germany.
 * Each winner of a shared award counts it once.
 */
export function titleCounts(editions: readonly Edition[]): TitleCount[] {
  const counts = new Map<string, TitleCount>();
  for (const winner of editions.flatMap(editionWinners))
    counts.set(winner.id, {
      participant: winner,
      titles: (counts.get(winner.id)?.titles ?? 0) + 1,
    });
  return [...counts.values()].sort(
    (a, b) => b.titles - a.titles || a.participant.name.localeCompare(b.participant.name, 'en'),
  );
}

/** The participant or participants sharing the record number of titles. */
export function titleLeaders(counts: readonly TitleCount[]): TitleCount[] {
  const record = counts[0]?.titles;
  return counts.filter((count) => count.titles === record);
}
