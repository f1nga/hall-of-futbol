import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';

import { countrySchema } from '@/content/schemas/country';
import { hallSchema } from '@/content/schemas/hall';

const halls = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/halls' }),
  schema: hallSchema,
});

const countries = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/countries' }),
  schema: countrySchema,
});

export const collections = { halls, countries };
