import type { Hall, HallRename } from '@/types/hall';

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
