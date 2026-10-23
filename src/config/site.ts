/**
 * Site identity. Halls live in the `halls` content collection and their
 * categories in `data/categories.ts`, so nothing here changes when the
 * archive grows.
 */
import type { SiteConfig } from '@/types/site';

export const site = {
  name: 'Hall of Fútbol',
  tagline: 'Every champion. Every legend. One hall.',
  description:
    'Hall of Fútbol is an independent reference archive of football’s greatest honours: club competitions, national-team tournaments and individual awards.',
  /**
   * Default canonical origin (a placeholder until the production domain is
   * known). `astro.config.mjs` lets the SITE_URL environment variable override
   * it; components should read the resolved value from `Astro.site`.
   */
  url: 'https://hall-of-futbol.example',
  locale: 'en',
  ogLocale: 'en_GB',
  /** Matches `--color-ink-950`; meta tags cannot read CSS variables. */
  themeColor: '#06080e',
} as const satisfies SiteConfig;

export const disclaimer =
  'Hall of Fútbol is an independent fan project. It is not affiliated with, endorsed by or connected to FIFA, any confederation, league, club or award organiser. All competition and award names are the property of their respective owners.';
