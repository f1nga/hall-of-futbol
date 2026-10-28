import type { DecadeGroup, Edition } from '@/types/edition';
import type { HallRename } from '@/types/hall';

/**
 * Editions (oldest first) grouped by the decade of their final. Within a
 * decade, a new run starts at the first final played under a new name.
 */
export function decadeGroups(
  editions: readonly Edition[],
  renames: readonly HallRename[],
): DecadeGroup[] {
  const groups: { decade: number; runs: { rename?: HallRename; editions: Edition[] }[] }[] = [];
  let previousYear: number | undefined;

  for (const edition of editions) {
    const decade = Math.floor(edition.year / 10) * 10;
    let group = groups.at(-1);
    if (group?.decade !== decade) {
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
