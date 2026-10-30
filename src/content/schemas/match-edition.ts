import { reference } from 'astro:content';
import { z } from 'astro/zod';

import { checkSeason, editionBase } from '@/content/schemas/edition-season';
import { EDITION_DECIDERS } from '@/types/edition';

const participantId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use a kebab-case id');

/**
 * One edition of a club or national-team hall, decided by a final or, when
 * `decidedBy` says so, by the deciding match of a final round. Files live in
 * `src/content/editions/{hall}/{season}.yaml`, e.g. `champions-league/1955-56.yaml`
 * or `libertadores/1960.yaml`.
 */
export const matchEditionSchema = z
  .strictObject({
    ...editionBase,
    /**
     * Set explicitly, never inferred from the score: "final-round" when there
     * was no final and the title went to the top of a final group. The
     * runner-up, score and venue are then those of the deciding match.
     * "round-robin" when a final league table decided the title with no
     * decider; then omit score and venue and set runner-up to second place.
     */
    decidedBy: z.enum(EDITION_DECIDERS).default('final'),
    /**
     * Finalist ids: clubs in club halls, national teams in national-team
     * halls. `getEditions` resolves them against the hall's category.
     */
    winner: participantId,
    runnerUp: participantId,
    /**
     * Final score from the winner's side. One match: "2–1 a.e.t." or
     * "1–1 a.e.t. (4–3 pen.)". Two legs, in order: "1–0, 1–1". A deciding
     * match follows a semicolon: "1–1 a.e.t.; replay 4–0", "2–1, 2–3; playoff 3–0".
     */
    score: z.string().min(1).optional(),
    /**
     * City that hosted the final. For two-legged finals, only that of a
     * deciding match or of a leg moved to neutral ground (`neutralVenue`).
     * Omit for `round-robin` editions.
     */
    venue: z.string().min(1).optional(),
    /** A leg of a two-legged final was played on neutral ground, e.g. Madrid in 2018. */
    neutralVenue: z.boolean().default(false),
    /** Countries that hosted the tournament, e.g. South Korea and Japan in 2002. */
    hosts: z.array(reference('countries')).default([]),
  })
  .superRefine((edition, ctx) => {
    const fail = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message });

    checkSeason(edition, fail);

    if (edition.winner === edition.runnerUp) fail('runnerUp', 'Runner-up is the winner');

    if (edition.decidedBy === 'round-robin') {
      if (edition.score !== undefined) fail('score', 'Round-robin editions have no score');
      if (edition.venue !== undefined) fail('venue', 'Round-robin editions have no venue');
      if (edition.neutralVenue) fail('neutralVenue', 'Round-robin editions have no neutral leg');
      return;
    }

    const score = edition.score;
    if (!score) {
      fail('score', 'This edition needs a score');
      return;
    }

    const [legs = '', decider] = score.split(';');
    const twoLegs = legs.includes(',');
    if (edition.decidedBy === 'final-round' && (twoLegs || decider !== undefined))
      fail('score', 'A final round is decided by one match');
    if (edition.neutralVenue && !twoLegs)
      fail('neutralVenue', 'Only two-legged finals can have a leg on neutral ground');
    const hostedFinal = !twoLegs || decider !== undefined || edition.neutralVenue;
    if (hostedFinal && !edition.venue)
      fail('venue', 'Single-match finals, deciders and neutral legs need a venue');
    if (!hostedFinal && edition.venue)
      fail('venue', 'Two-legged finals only have a venue for a decider or a neutral leg');
  });
