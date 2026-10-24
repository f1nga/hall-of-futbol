/**
 * Editorial copy for the club competitions index. Regions, countries and
 * halls are not written here: they come from the collections.
 */
import type { ClubIndexCopy } from '@/types/content';

export const clubIndexCopy = {
  eyebrow: 'The club halls',
  description:
    'Every club competition in the archive, region by region: the continental cups first, then each country’s league, cup and super cup.',
  jumpNavLabel: 'Regions',
  scopeHeadings: {
    worldwide: 'Worldwide competitions',
    continental: 'Continental competitions',
    domestic: 'Domestic competitions',
  },
  comingSoonNote: 'More competitions from this region are on their way into the hall.',
} as const satisfies ClubIndexCopy;
