import type { CategoryMap } from '@/types/category';

export const categories = {
  club: {
    label: 'Club competitions',
    singular: 'Club competition',
    navLabel: 'Club competitions',
    segment: 'club',
    icon: 'trophy',
    countNoun: { one: 'club', other: 'club' },
    order: 1,
    publication: 'coming-soon',
  },
  'national-team': {
    label: 'National teams',
    singular: 'National-team competition',
    navLabel: 'National teams',
    segment: 'national-teams',
    icon: 'globe',
    countNoun: { one: 'national-team', other: 'national-team' },
    order: 2,
    publication: 'coming-soon',
  },
  'individual-award': {
    label: 'Individual awards',
    singular: 'Individual award',
    navLabel: 'Awards',
    segment: 'awards',
    icon: 'star',
    countNoun: { one: 'award', other: 'awards' },
    order: 3,
    publication: 'coming-soon',
  },
} as const satisfies CategoryMap;
