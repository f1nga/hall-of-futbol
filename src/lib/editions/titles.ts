import type { ClubId } from '@/types/club';
import type { Edition, TitleCount } from '@/types/edition';

/** Every winner with its number of titles, most first, then by name. */
export function titleCounts(editions: readonly Edition[]): TitleCount[] {
  const counts = new Map<ClubId, TitleCount>();
  for (const { winner } of editions)
    counts.set(winner.id, { club: winner, titles: (counts.get(winner.id)?.titles ?? 0) + 1 });
  return [...counts.values()].sort(
    (a, b) => b.titles - a.titles || a.club.name.localeCompare(b.club.name, 'en'),
  );
}

/** The club or clubs sharing the record number of titles. */
export function titleLeaders(counts: readonly TitleCount[]): TitleCount[] {
  const record = counts[0]?.titles;
  return counts.filter((count) => count.titles === record);
}
