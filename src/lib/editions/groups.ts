import { seasonOf } from '@/lib/editions/season';
import type { ChampionGroup, ChampionSlot, Edition } from '@/types/edition';
import type { ChampionGrouping, DocumentedHall, HallRename } from '@/types/hall';

/** Editions and the years a hall was not held, merged oldest first. */
export function championSlots(
  editions: readonly Edition[],
  hall: Pick<DocumentedHall, 'notHeld' | 'since' | 'firstAwardedYear'>,
): ChampionSlot[] {
  return [
    ...editions.map((edition) => ({ kind: 'edition' as const, year: edition.year, edition })),
    ...hall.notHeld.map((gap) => ({
      kind: 'not-held' as const,
      season: seasonOf(hall, gap.year),
      ...gap,
    })),
  ].sort((a, b) => a.year - b.year);
}

/**
 * Slots (oldest first) grouped by decade, or all in one group. Within a
 * group, a new run starts at the first final played under a new name.
 */
export function championGroups(
  slots: readonly ChampionSlot[],
  renames: readonly HallRename[],
  grouping: ChampionGrouping,
): ChampionGroup[] {
  const groups: { decade?: number; runs: { rename?: HallRename; slots: ChampionSlot[] }[] }[] = [];
  let previousYear: number | undefined;

  for (const slot of slots) {
    const decade = grouping === 'decade' ? Math.floor(slot.year / 10) * 10 : undefined;
    let group = groups.at(-1);
    if (!group || group.decade !== decade) {
      group = { decade, runs: [] };
      groups.push(group);
    }

    // A rename only shows between two slots, never before the first one
    const rename = renames.find(
      (candidate) =>
        previousYear !== undefined &&
        previousYear < candidate.firstYear &&
        candidate.firstYear <= slot.year,
    );
    let run = group.runs.at(-1);
    if (!run || rename) {
      run = { rename, slots: [] };
      group.runs.push(run);
    }
    run.slots.push(slot);
    previousYear = slot.year;
  }

  return groups;
}
