import type { CategoryMap, CategoryMeta } from '@/types/category';
import type { Hall, HallData } from '@/types/hall';

type Placement = Pick<HallData, 'category' | 'scope' | 'confederation' | 'country'>;

/**
 * Middle URL segment: the country for domestic halls, the confederation for
 * continental ones, none for worldwide halls.
 */
export function regionSegment(hall: Placement): string | undefined {
  switch (hall.scope) {
    case 'domestic':
      return hall.country;
    case 'continental':
      return hall.confederation?.toLowerCase();
    case 'worldwide':
      return undefined;
  }
}

/** `/{category}/{region?}/{slug}`, e.g. `/club/uefa/champions-league`. */
export function hallHref(hall: Placement, slug: string, categories: CategoryMap): `/${string}` {
  const segments = [categories[hall.category].segment, regionSegment(hall), slug];
  return `/${segments.filter(Boolean).join('/')}`;
}

export function categoryHref(category: Pick<CategoryMeta, 'segment'>): `/${string}` {
  return `/${category.segment}`;
}

/** Fails the build when two halls would be published at the same URL. */
export function assertUniqueHrefs(halls: readonly Pick<Hall, 'id' | 'href'>[]): void {
  const seen = new Map<string, string>();
  for (const hall of halls) {
    const other = seen.get(hall.href);
    if (other) throw new Error(`Halls "${other}" and "${hall.id}" both resolve to ${hall.href}`);
    seen.set(hall.href, hall.id);
  }
}
