import type { ChampionGroup, Edition } from '@/types/edition';
import type { ChampionGrouping, HallRename } from '@/types/hall';

/**
 * Editions (oldest first) grouped by the decade of their final, or all in
 * one group. Within a group, a new run starts at the first final played
 * under a new name.
 */
export function championGroups(
  editions: readonly Edition[],
  renames: readonly HallRename[],
  grouping: ChampionGrouping,
): ChampionGroup[] {
  const groups: { decade?: number; runs: { rename?: HallRename; editions: Edition[] }[] }[] = [];
  let previousYear: number | undefined;

  for (const edition of editions) {
    const decade = grouping === 'decade' ? Math.floor(edition.year / 10) * 10 : undefined;
    let group = groups.at(-1);
    if (!group || group.decade !== decade) {
      group = { decade, runs: [] };
      groups.push(group);
    }

    // A rename only shows between two editions, never before the first one
    const rename = renames.find(
      (candidate) =>
        previousYear !== undefined &&
        previousYear < candidate.firstYear &&
        candidate.firstYear <= edition.year,
    );
    let run = group.runs.at(-1);
    if (!run || rename) {
      run = { rename, editions: [] };
      group.runs.push(run);
    }
    run.editions.push(edition);
    previousYear = edition.year;
  }

  return groups;
}
