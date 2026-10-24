import type { HallTypeLabels } from '@/types/hall';

export const hallTypeLabels = {
  league: 'League',
  cup: 'Cup',
  'super-cup': 'Super cup',
  'league-cup': 'League cup',
  tournament: 'Tournament',
  award: 'Award',
} as const satisfies HallTypeLabels;
