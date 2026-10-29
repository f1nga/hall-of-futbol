import { reference } from 'astro:content';
import { z } from 'astro/zod';

import { checkSeason, editionBase } from '@/content/schemas/edition-season';

const awardWinner = z
  .strictObject({
    player: reference('players'),
    /** The player's club when the award was won. */
    club: reference('clubs'),
    /** The national team the sources give for that edition, not the country of birth. */
    nation: reference('nationalTeams'),
    /** League goals, for goalscoring awards. */
    goals: z.number().int().positive().optional(),
    /** Weighted points, for awards ranked by them, e.g. the Golden Shoe since 1996–97. */
    points: z.number().positive().optional(),
  })
  .refine((winner) => winner.points === undefined || winner.goals !== undefined, {
    message: 'Points need the goals they were scored from',
    path: ['points'],
  });

/**
 * One edition of an individual award: its winner, or winners when it was
 * shared. Files live in `src/content/editions/{hall}/{season}.yaml`, e.g.
 * `ballon-dor/1956.yaml` or `golden-shoe/1967-68.yaml`.
 */
export const awardEditionSchema = z
  .strictObject({
    ...editionBase,
    winners: z.array(awardWinner).min(1),
  })
  .superRefine((edition, ctx) => {
    const fail = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message });

    checkSeason(edition, fail);

    const players = edition.winners.map((winner) => winner.player.id);
    if (new Set(players).size !== players.length) fail('winners', 'A player is listed twice');
  });
