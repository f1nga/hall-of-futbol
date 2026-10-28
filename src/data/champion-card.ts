import type { ChampionCardCopy } from '@/types/content';

export const championCardCopy = {
  result: 'vs {runnerUp} · {score}',
  resultFinalRound: 'vs {runnerUp} · {score} (final round)',
} as const satisfies ChampionCardCopy;
