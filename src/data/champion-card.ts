import type { ChampionCardCopy } from '@/types/content';

export const championCardCopy = {
  result: 'vs {runnerUp} · {score}',
} as const satisfies ChampionCardCopy;
