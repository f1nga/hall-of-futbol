import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';

import { clubSchema } from '@/content/schemas/club';
import { countrySchema } from '@/content/schemas/country';
import { editionSchema } from '@/content/schemas/edition';
import { hallSchema } from '@/content/schemas/hall';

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

const editions = defineCollection({
  loader: glob({ pattern: '*/*.yaml', base: './src/content/editions' }),
  schema: editionSchema,
});

export const collections = { halls, countries, clubs, editions };
