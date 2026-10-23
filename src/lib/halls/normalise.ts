import { hallHref } from '@/lib/halls/href';
import type { CategoryMap } from '@/types/category';
import type { Hall, HallEntry } from '@/types/hall';

/** Turns a collection entry into a renderable hall with slug, href and icon resolved. */
export function toHall(entry: HallEntry, categories: CategoryMap): Hall {
  const { slug = entry.id, icon, ...data } = entry.data;
  return {
    ...data,
    id: entry.id,
    slug,
    href: hallHref(data, slug, categories),
    icon: icon ?? categories[data.category].icon,
  };
}

/** The short name a hall went by in a given year, e.g. "European Cup" in 1956. */
export function shortNameAt(hall: Pick<Hall, 'shortName' | 'formerNames'>, year: number): string {
  const former = [...hall.formerNames]
    .sort((a, b) => a.until - b.until)
    .find((name) => year <= name.until);
  return former ? (former.shortName ?? former.name) : hall.shortName;
}
