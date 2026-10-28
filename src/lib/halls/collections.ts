import type { CategoryGroup, CategoryMap } from '@/types/category';
import { HALL_CATEGORIES, type Hall, type HallCategory } from '@/types/hall';

/** Categories in display order. */
export function orderedCategories(categories: CategoryMap): HallCategory[] {
  return [...HALL_CATEGORIES].sort((a, b) => categories[a].order - categories[b].order);
}

/** By category order, then the hall's order within its category, then name. */
export function sortHalls(halls: readonly Hall[], categories: CategoryMap): Hall[] {
  return [...halls].sort(
    (a, b) =>
      categories[a.category].order - categories[b.category].order ||
      a.order - b.order ||
      a.name.localeCompare(b.name, 'en'),
  );
}

export function featuredHalls(halls: readonly Hall[]): Hall[] {
  return halls.filter((hall) => hall.featured);
}

/** Non-empty categories in display order, each with its halls. */
export function groupByCategory(halls: readonly Hall[], categories: CategoryMap): CategoryGroup[] {
  return orderedCategories(categories)
    .map((category) => ({ category, halls: halls.filter((h) => h.category === category) }))
    .filter((group) => group.halls.length > 0);
}

/** Categories (in display order) with at least one live hall, so they get an index. */
export function liveCategories(halls: readonly Hall[], categories: CategoryMap): HallCategory[] {
  return orderedCategories(categories).filter((category) =>
    halls.some((hall) => hall.category === category && hall.publication === 'live'),
  );
}

/** Oldest first by the year of the first final or award; ties keep their order. */
export function byFirstAwarded(halls: readonly Hall[]): Hall[] {
  return [...halls].sort((a, b) => a.firstAwardedYear - b.firstAwardedYear);
}
