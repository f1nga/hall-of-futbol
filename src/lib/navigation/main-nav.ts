import { categoryHref, orderedCategories } from '@/lib/halls';
import type { CategoryMap } from '@/types/category';
import type { MainNav, NavItem } from '@/types/navigation';

/** Category links in display order, followed by the link to every hall. */
export function buildMainNav(categories: CategoryMap, allHalls: NavItem): MainNav {
  return {
    categories: orderedCategories(categories).map((category) => {
      const meta = categories[category];
      return {
        label: meta.navLabel,
        href: categoryHref(meta),
        comingSoon: meta.publication === 'coming-soon',
      };
    }),
    allHalls,
  };
}
