import type { FormerName, Hall, HallRename } from '@/types/hall';

/** Every change of name, oldest first, from the hall's former names. */
export function hallRenames(hall: Pick<Hall, 'name' | 'formerNames'>): HallRename[] {
  const former = [...hall.formerNames].sort((a, b) => a.until - b.until);
  return former.map((name, index) => {
    const next = former[index + 1];
    return {
      from: name.shortName ?? name.name,
      to: next ? (next.shortName ?? next.name) : hall.name,
      firstYear: name.until + 1,
    };
  });
}

/**
 * Year the first edition under a new name started: the year after the old
 * name's last final, less one when seasons span two years (European Cup →
 * Champions League in 1992; Copa de Campeones de América → Libertadores in 1965).
 */
export function renamedIn(
  hall: Pick<Hall, 'since' | 'firstAwardedYear'>,
  former: Pick<FormerName, 'until'>,
): number {
  return former.until + 1 - (hall.firstAwardedYear - hall.since);
}
