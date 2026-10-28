import { reference } from 'astro:content';
import { z } from 'astro/zod';

import { EDITION_DECIDERS } from '@/types/edition';

const participantId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use a kebab-case id');

/**
 * One edition of a hall, decided by a final or, when `decidedBy` says so,
 * by the deciding match of a final round. Files live in
 * `src/content/editions/{hall}/{season}.yaml`, e.g. `champions-league/1955-56.yaml`
 * or `libertadores/1960.yaml`.
 */
export const editionSchema = z
  .object({
    hall: reference('halls'),
    /** Display form of the season: "1955–56" across two years, "1960" within one. */
    season: z.string().regex(/^\d{4}(?:–\d{2})?$/, 'Use the form "1955–56" or "1960"'),
    /** Year of the final. */
    year: z.number().int().min(1850).max(2100),
    /**
     * Finalist ids: clubs in club halls, national teams in national-team
     * halls. `getEditions` resolves them against the hall's category.
     */
    /**
     * Set explicitly, never inferred from the score: "final-round" when there
     * was no final and the title went to the top of a final group. The
     * runner-up, score and venue are then those of the deciding match.
     */
    decidedBy: z.enum(EDITION_DECIDERS).default('final'),
    winner: participantId,
    runnerUp: participantId,
    /**
     * Final score from the winner's side. One match: "2–1 a.e.t." or
     * "1–1 a.e.t. (4–3 pen.)". Two legs, in order: "1–0, 1–1". A deciding
     * match follows a semicolon: "1–1 a.e.t.; replay 4–0", "2–1, 2–3; playoff 3–0".
     */
    score: z.string().min(1),
    /**
     * City that hosted the final. For two-legged finals, only that of a
     * deciding match or of a leg moved to neutral ground (`neutralVenue`).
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

    const [start, end] = edition.season.split('–');
    const startYear = Number(start);
    if (end === undefined) {
      if (edition.year !== startYear) fail('year', 'Year is not the season’s year');
    } else {
      if (end !== String(startYear + 1).slice(-2)) fail('season', 'Season spans more than a year');
      if (edition.year !== startYear + 1) fail('year', 'Year is not the season’s end');
    }

    if (edition.winner === edition.runnerUp) fail('runnerUp', 'Runner-up is the winner');

    const [legs = '', decider] = edition.score.split(';');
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
