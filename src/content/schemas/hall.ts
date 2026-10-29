import { z } from 'astro/zod';

import {
  AWARD_FOCUSES,
  CHAMPION_GROUPINGS,
  CONFEDERATIONS,
  GENDERS,
  HALL_CATEGORIES,
  HALL_SCOPES,
  HALL_STATUSES,
  HALL_TIERS,
  HALL_TYPES,
  PUBLICATIONS,
} from '@/types/hall';
import { ICON_NAMES } from '@/types/icon';

const kebabCase = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use kebab-case');
const year = z.number().int().min(1850).max(2100);

const notHeld = z.object({
  year,
  /** Why no edition was held, e.g. "Second World War". */
  reason: z.string().min(1),
});

const formerName = z.object({
  name: z.string().min(1),
  /** Compact form, e.g. "European Cup". */
  shortName: z.string().min(1).optional(),
  /** Last year (inclusive) in which the name was in use. */
  until: year,
});

/**
 * One hall = one competition or award. The entry id (file name) is unique
 * across the collection; `slug` (defaults to the id) only has to be unique
 * within its URL parent, e.g. /club/{country}/{slug}.
 */
export const hallSchema = z
  .object({
    slug: kebabCase.optional(),
    name: z.string().min(1),
    shortName: z.string().min(1),
    category: z.enum(HALL_CATEGORIES),
    scope: z.enum(HALL_SCOPES),
    type: z.enum(HALL_TYPES),
    tier: z.enum(HALL_TIERS).optional(),
    focus: z.enum(AWARD_FOCUSES).optional(),
    confederation: z.enum(CONFEDERATIONS).optional(),
    /** Country file id for domestic halls, e.g. "england". */
    country: kebabCase.optional(),
    gender: z.enum(GENDERS),
    /** Year the first season or edition started. */
    since: year,
    /** Display form of the first edition, e.g. "1955–56". */
    firstEdition: z.string().min(1),
    /** Year of the first final or first award. */
    firstAwardedYear: year,
    status: z.enum(HALL_STATUSES),
    endYear: year.optional(),
    formerNames: z.array(formerName).default([]),
    description: z.string().min(1),
    /** Timeline text for the first final or award. */
    firstAwardedNote: z.string().min(1).optional(),
    /**
     * How the page lists champions: by decade, or in one chronological grid
     * for halls held every few years (two or three per decade).
     */
    grouping: z.enum(CHAMPION_GROUPINGS).default('decade'),
    /** Years an edition was due but not held; list the sources in `sources`. */
    notHeld: z.array(notHeld).default([]),
    /** Overrides the category icon. */
    icon: z.enum(ICON_NAMES).optional(),
    /** Where the facts above were verified: the governing body first, then a cross-check. */
    sources: z.array(z.url()).min(1),
    publication: z.enum(PUBLICATIONS),
    featured: z.boolean(),
    /** Position within its category. */
    order: z.number().int(),
  })
  .superRefine((hall, ctx) => {
    const fail = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message });

    const isAward = hall.category === 'individual-award';

    if (hall.scope === 'continental') {
      if (!isAward && (!hall.confederation || hall.confederation === 'FIFA'))
        fail('confederation', 'Continental competitions need a continental confederation');
      if (hall.country) fail('country', 'Only domestic halls have a country');
    }
    // Awards are given by their organisers (France Football, ESM…), not by a confederation
    if (isAward && hall.confederation)
      fail('confederation', 'Individual awards have no confederation');
    if (hall.scope === 'domestic') {
      if (!hall.country) fail('country', 'Domestic halls need a country');
      if (hall.confederation)
        fail('confederation', 'Domestic halls take their confederation from their country');
    }
    if (hall.scope === 'worldwide') {
      if (hall.confederation && hall.confederation !== 'FIFA')
        fail('confederation', 'Worldwide halls can only use FIFA');
      if (hall.country) fail('country', 'Only domestic halls have a country');
    }
    if (hall.category === 'national-team' && hall.scope === 'domestic')
      fail('scope', 'National-team halls cannot be domestic');

    if (isAward !== (hall.type === 'award'))
      fail('type', 'Individual awards, and only they, use type "award"');
    if (hall.focus && !isAward) fail('focus', 'Only individual awards have a focus');
    // The awards index groups by tier, so every award needs one
    if (isAward && !hall.tier) fail('tier', 'Individual awards need a tier');

    if ((hall.status === 'defunct') !== (hall.endYear !== undefined))
      fail('endYear', 'Defunct halls, and only they, have an end year');
    if (hall.endYear !== undefined && hall.endYear < hall.since)
      fail('endYear', 'End year is before "since"');
    if (hall.firstAwardedYear < hall.since)
      fail('firstAwardedYear', 'First awarded year is before "since"');
    const lastYear = hall.endYear ?? Infinity;
    for (const gap of hall.notHeld)
      if (gap.year < hall.since || gap.year > lastYear)
        fail('notHeld', `${gap.year} is outside the hall's years`);
    if (new Set(hall.notHeld.map((gap) => gap.year)).size !== hall.notHeld.length)
      fail('notHeld', 'A year is listed twice');
    for (const former of hall.formerNames)
      if (former.until < hall.since) fail('formerNames', `"${former.name}" ends before "since"`);
  });
