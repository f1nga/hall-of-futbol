/**
 * Editorial copy for the category indexes. Regions, countries and halls are
 * not written here: they come from the collections.
 */
import type { CategoryIndexCopy } from '@/types/content';

export const categoryIndexCopy = {
  intros: {
    club: {
      eyebrow: 'The club halls',
      description:
        'Every club competition in the archive, region by region: the continental cups first, then each country’s league, cup and super cup.',
    },
    'national-team': {
      eyebrow: 'The national-team halls',
      description:
        'Every national-team competition in the archive, from the world stage to each continent’s own championship.',
    },
    'individual-award': {
      eyebrow: 'The award halls',
      description:
        'Every individual honour in the archive, from the game’s worldwide awards to those of each continent.',
    },
  },
  grouping: {
    club: { by: 'scope', flatScopes: [], otherTitle: 'Other trophies' },
    // One hall per confederation: a subgroup of one says nothing, so it is a tag instead
    'national-team': { by: 'scope', flatScopes: ['continental'], otherTitle: 'Other trophies' },
    'individual-award': { by: 'tier', titles: { major: 'Major awards', other: 'Other awards' } },
  },
  ticketSubtitle: {
    club: 'type',
    'national-team': 'type',
    'individual-award': 'scope',
  },
  jumpNavLabel: 'Sections',
  scopeOrder: ['worldwide', 'continental', 'domestic'],
  scopeTitles: {
    worldwide: 'Worldwide',
    continental: 'Continental',
    domestic: 'Domestic',
  },
  hallCount: { one: '{count} hall', other: '{count} halls' },
  comingSoonNote: 'More competitions from this region are on their way into the hall.',
} as const satisfies CategoryIndexCopy;
