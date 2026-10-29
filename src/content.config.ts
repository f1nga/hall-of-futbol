import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';

import { clubSchema } from '@/content/schemas/club';
import { countrySchema } from '@/content/schemas/country';
import { editionSchema } from '@/content/schemas/edition';
import { hallSchema } from '@/content/schemas/hall';
import { nationalTeamSchema } from '@/content/schemas/national-team';
import { playerSchema } from '@/content/schemas/player';

const halls = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/halls' }),
  schema: hallSchema,
});

const countries = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/countries' }),
  schema: countrySchema,
});

const clubs = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/clubs' }),
  schema: clubSchema,
});

const nationalTeams = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/national-teams' }),
  schema: nationalTeamSchema,
});

const players = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/players' }),
  schema: playerSchema,
});

const editions = defineCollection({
  loader: glob({ pattern: '*/*.yaml', base: './src/content/editions' }),
  schema: editionSchema,
});

export const collections = { halls, countries, clubs, nationalTeams, players, editions };
