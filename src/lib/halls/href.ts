import type { CategoryMap, CategoryMeta } from '@/types/category';
import type { Hall, HallData } from '@/types/hall';

type Placement = Pick<HallData, 'category' | 'scope' | 'country'>;

/**
 * Middle URL segment: the country of a domestic hall, none otherwise. The
 * confederation of a continental hall is a field, not a segment, in every
 * category; awards have none.
 */
export function regionSegment(hall: Placement): string | undefined {
  return hall.scope === 'domestic' ? hall.country : undefined;
}

/** `/{category}/{region?}/{slug}`, e.g. `/club/champions-league`, `/club/spain/la-liga`. */
export function hallHref(hall: Placement, slug: string, categories: CategoryMap): `/${string}` {
  const segments = [categories[hall.category].segment, regionSegment(hall), slug];
  return `/${segments.filter(Boolean).join('/')}`;
}

export function categoryHref(category: Pick<CategoryMeta, 'segment'>): `/${string}` {
  return `/${category.segment}`;
}

/**
 * Fails the build when two halls would be published at the same URL, which
 * for halls without a region means two halls of one category sharing a slug.
 */
export function assertUniqueHrefs(
  halls: readonly Pick<Hall, 'id' | 'href' | 'slug' | 'category'>[],
): void {
  const seen = new Map<string, string>();
  for (const hall of halls) {
    const other = seen.get(hall.href);
    if (other)
      throw new Error(
        `Halls "${other}" and "${hall.id}" of category "${hall.category}" both resolve to ` +
          `${hall.href} (slug "${hall.slug}"): give one of them a different \`slug\``,
      );
    seen.set(hall.href, hall.id);
  }
}
