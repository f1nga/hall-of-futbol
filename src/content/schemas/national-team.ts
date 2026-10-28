import { reference } from 'astro:content';
import { z } from 'astro/zod';

const year = z.number().int().min(1850).max(2100);

const historicalName = z.object({
  name: z.string().min(1),
  /** First year (inclusive) in which the team played under this name. */
  from: year,
  /** Last year (inclusive) in which the team played under this name. */
  to: year,
});

/**
 * One national team. The entry id (file name) is the team's slug and the
 * name of its flag file, `public/flags/{id}.svg`. A team is not a country:
 * England is a team but not a state, and a team's name can change over time.
 */
export const nationalTeamSchema = z
  .object({
    /** The name the team plays under today. */
    name: z.string().min(1),
    /** The country file of its football association. */
    country: reference('countries'),
    /** Earlier names and the years they applied, e.g. West Germany 1950–1990. */
    historicalNames: z.array(historicalName).default([]),
    /** Where the historical names were verified: two sources that agree. */
    sources: z.array(z.url()).default([]),
  })
  .superRefine((team, ctx) => {
    const fail = (path: string, message: string) =>
      ctx.addIssue({ code: 'custom', path: [path], message });

    for (const former of team.historicalNames)
      if (former.to < former.from)
        fail('historicalNames', `"${former.name}" ends before it starts`);
    if (team.historicalNames.length > 0 && team.sources.length < 2)
      fail('sources', 'Historical names need two sources');
  });
