import { categoryHref, liveCategories, orderedCategories } from '@/lib/halls';
import type { CategoryMap } from '@/types/category';
import type { Hall } from '@/types/hall';
import type { MainNav, NavItem } from '@/types/navigation';

/**
 * Category links in display order, followed by the link to every hall. A
 * category is coming soon until it has a live hall, and with it an index.
 */
export function buildMainNav(
  categories: CategoryMap,
  halls: readonly Hall[],
  allHalls: NavItem,
): MainNav {
  const live = new Set(liveCategories(halls, categories));
  return {
    categories: orderedCategories(categories).map((category) => {
      const meta = categories[category];
      return {
        label: meta.navLabel,
        href: categoryHref(meta),
        comingSoon: !live.has(category),
      };
    }),
    allHalls,
  };
}
