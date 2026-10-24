import type { ConfederationMap } from '@/types/confederation';

export const confederations = {
  FIFA: { label: 'Worldwide', order: 0, publication: 'coming-soon' },
  UEFA: { label: 'Europe', order: 1, publication: 'live' },
  CONMEBOL: { label: 'South America', order: 2, publication: 'coming-soon' },
  CONCACAF: {
    label: 'North and Central America and the Caribbean',
    order: 3,
    publication: 'coming-soon',
  },
  CAF: { label: 'Africa', order: 4, publication: 'coming-soon' },
  AFC: { label: 'Asia', order: 5, publication: 'coming-soon' },
  OFC: { label: 'Oceania', order: 6, publication: 'coming-soon' },
} as const satisfies ConfederationMap;
