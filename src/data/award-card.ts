import type { AwardCardCopy } from '@/types/content';

export const awardCardCopy = {
  goals: { one: '{count} goal', other: '{count} goals' },
  points: '{points} pts',
  separator: ' · ',
} as const satisfies AwardCardCopy;
