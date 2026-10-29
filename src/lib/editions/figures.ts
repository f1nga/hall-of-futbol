import { fillCount } from '@/lib/format/plural';
import { fillTemplate } from '@/lib/format/template';
import type { AwardCardCopy } from '@/types/content';
import type { AwardWinner } from '@/types/edition';

/** "36 goals", or "36 goals · 72 pts" with points; undefined for awards without figures. */
export function figuresLine(
  winner: Pick<AwardWinner, 'goals' | 'points'>,
  copy: AwardCardCopy,
): string | undefined {
  if (winner.goals === undefined) return undefined;
  const goals = fillCount(copy.goals, winner.goals);
  if (winner.points === undefined) return goals;
  return [goals, fillTemplate(copy.points, { points: winner.points })].join(copy.separator);
}
