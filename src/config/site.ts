/**
 * Central site configuration.
 *
 * Site identity, navigation and the five "halls" (competitions and awards)
 * live here so names, routes, descriptions and founding years are defined
 * exactly once and consumed everywhere else.
 */

export type IconName = 'trophy' | 'cup' | 'globe' | 'ball' | 'boot' | 'star' | 'laurel';

export type HallId =
  'champions-league' | 'libertadores' | 'world-cup' | 'ballon-dor' | 'golden-shoe';

export type HallKind = 'competition' | 'award';

export type HallStatus = 'coming-soon' | 'live';

export interface Hall {
  id: HallId;
  /** Full, formal name. */
  name: string;
  /** Compact name for navigation. */
  shortName: string;
  href: `/${string}`;
  kind: HallKind;
  /** Year of the first edition (for seasons, the year it kicked off). */
  since: number;
  /** Human-readable first edition, e.g. a season like "1955–56". */
  firstEdition: string;
  description: string;
  icon: IconName;
  status: HallStatus;
}

export const site = {
  name: 'Hall of Fútbol',
  tagline: 'Every champion. Every legend. One hall.',
  description:
    'Hall of Fútbol is an independent reference archive of football’s greatest honours: the Champions League, the Copa Libertadores, the World Cup, the Ballon d’Or and the European Golden Shoe.',
  /**
   * Default canonical origin (a placeholder until the production domain is
   * known). `astro.config.mjs` lets the SITE_URL environment variable override
   * it; components should read the resolved value from `Astro.site`.
   */
  url: 'https://hall-of-futbol.example',
  locale: 'en',
  ogLocale: 'en_GB',
  themeColor: '#06080e',
} as const;

export const halls = [
  {
    id: 'champions-league',
    name: 'UEFA Champions League',
    shortName: 'Champions League',
    href: '/champions-league',
    kind: 'competition',
    since: 1955,
    firstEdition: '1955–56',
    description: 'Europe’s premier club competition, born as the European Champion Clubs’ Cup.',
    icon: 'trophy',
    status: 'coming-soon',
  },
  {
    id: 'libertadores',
    name: 'Copa Libertadores',
    shortName: 'Libertadores',
    href: '/libertadores',
    kind: 'competition',
    since: 1960,
    firstEdition: '1960',
    description: 'South America’s most coveted club trophy, contested by the continent’s best.',
    icon: 'cup',
    status: 'coming-soon',
  },
  {
    id: 'world-cup',
    name: 'FIFA World Cup',
    shortName: 'World Cup',
    href: '/world-cup',
    kind: 'competition',
    since: 1930,
    firstEdition: '1930',
    description: 'The game’s ultimate prize between nations, first played in Uruguay.',
    icon: 'globe',
    status: 'coming-soon',
  },
  {
    id: 'ballon-dor',
    name: 'Ballon d’Or',
    shortName: 'Ballon d’Or',
    href: '/ballon-dor',
    kind: 'award',
    since: 1956,
    firstEdition: '1956',
    description: 'Football’s most celebrated individual honour, awarded to the player of the year.',
    icon: 'ball',
    status: 'coming-soon',
  },
  {
    id: 'golden-shoe',
    name: 'European Golden Shoe',
    shortName: 'Golden Shoe',
    href: '/golden-shoe',
    kind: 'award',
    since: 1968,
    firstEdition: '1967–68',
    description: 'Awarded to the leading goalscorer across Europe’s domestic leagues.',
    icon: 'boot',
    status: 'coming-soon',
  },
] as const satisfies readonly Hall[];

export function getHall(id: HallId): Hall {
  const hall = halls.find((h) => h.id === id);
  if (!hall) throw new Error(`Unknown hall: ${id}`);
  return hall;
}

export interface NavItem {
  label: string;
  href: `/${string}`;
  comingSoon: boolean;
}

export const mainNav: readonly NavItem[] = halls.map((hall) => ({
  label: hall.shortName,
  href: hall.href,
  comingSoon: hall.status === 'coming-soon',
}));

export const footerNav = {
  halls: mainNav,
  site: [
    { label: 'Home', href: '/' },
    { label: 'The halls', href: '/#halls' },
    { label: 'Timeline', href: '/#timeline' },
  ],
} as const;

export const disclaimer =
  'Hall of Fútbol is an independent fan project. It is not affiliated with, endorsed by or connected to FIFA, UEFA, CONMEBOL or any award organiser. All competition and award names are the property of their respective owners.';
