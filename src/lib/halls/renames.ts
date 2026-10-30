import type { DocumentedHall, FormerName, Hall, HallHistory, HallRename } from '@/types/hall';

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
  hall: Pick<DocumentedHall, 'since' | 'firstAwardedYear'>,
  former: Pick<FormerName, 'until'>,
): number {
  return former.until + 1 - (hall.firstAwardedYear - hall.since);
}

/**
 * How the hall's name changed: never, to its current name (European Cup →
 * Champions League), or for a while before it came back (FIFA Ballon d'Or,
 * 2010 to 2015).
 */
export function hallHistory(
  hall: Pick<DocumentedHall, 'name' | 'formerNames' | 'since' | 'firstAwardedYear'>,
): HallHistory {
  const former = [...hall.formerNames].sort((a, b) => a.until - b.until);
  const original = former[0];
  const last = former.at(-1);
  const beforeLast = former.at(-2);
  if (!original || !last) return { kind: 'unchanged' };
  if (original.name !== hall.name)
    return { kind: 'renamed', originalName: original.name, year: renamedIn(hall, last) };
  if (!beforeLast) return { kind: 'unchanged' };
  return {
    kind: 'interlude',
    interim: last.name,
    from: renamedIn(hall, beforeLast),
    to: renamedIn(hall, last) - 1,
  };
}
