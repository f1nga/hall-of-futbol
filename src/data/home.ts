/**
 * Typed content for the home page.
 *
 * Only stable founding facts belong here. Winners, records and anything that
 * changes season to season will come from a dedicated data layer later.
 */
import { getHall, halls, site, type HallId } from '@/config/site';

export interface Cta {
  label: string;
  href: string;
}

export interface KeyNumber {
  value: string;
  label: string;
  detail: string;
}

export interface Milestone {
  year: number;
  hallId: HallId;
  title: string;
  description: string;
}

export interface MilestoneGroup {
  year: number;
  milestones: Milestone[];
}

const ballonDor = getHall('ballon-dor');
const worldCup = getHall('world-cup');
const libertadores = getHall('libertadores');
const goldenShoe = getHall('golden-shoe');

export const hero = {
  eyebrow: 'The football honours archive',
  headline: { lead: 'Every champion. Every legend.', accent: 'One hall.' },
  subtitle:
    'A quiet, well-lit room for the game’s greatest honours: the Champions League, the Copa Libertadores and the World Cup, alongside the Ballon d’Or and the European Golden Shoe. No live scores, no noise. Just the roll of honour.',
  primaryCta: { label: 'Enter the halls', href: '#halls' },
  secondaryCta: { label: `Visit the ${ballonDor.name}`, href: ballonDor.href },
} as const satisfies {
  eyebrow: string;
  headline: { lead: string; accent: string };
  subtitle: string;
  primaryCta: Cta;
  secondaryCta: Cta;
};

const competitions = halls.filter((h) => h.kind === 'competition').length;
const awards = halls.filter((h) => h.kind === 'award').length;

export const keyNumbers: readonly KeyNumber[] = [
  {
    value: `Since ${worldCup.since}`,
    label: 'The first World Cup',
    detail: 'Played in Uruguay',
  },
  {
    value: String(halls.length),
    label: 'Halls in the archive',
    detail: `${competitions} competitions · ${awards} awards`,
  },
  {
    value: String(ballonDor.since),
    label: 'The first Ballon d’Or',
    detail: 'Football’s individual crown',
  },
  {
    value: String(libertadores.since),
    label: 'The first Libertadores',
    detail: 'South America’s club summit',
  },
];

export const hallsSection = {
  id: 'halls',
  eyebrow: 'The collection',
  title: 'Five halls of honour',
  description:
    'Three competitions and two individual awards, each with its own room. Every hall will hold the complete roll of honour, edition by edition.',
} as const;

export const timelineSection = {
  id: 'timeline',
  eyebrow: 'Founding milestones',
  title: 'A century of glory',
  description: 'How the honours in this hall came to be, in the order they were first contested.',
} as const;

export const milestones: readonly Milestone[] = [
  {
    year: worldCup.since,
    hallId: 'world-cup',
    title: 'The first World Cup',
    description: 'Thirteen nations travel to Uruguay for the inaugural tournament.',
  },
  {
    year: 1956,
    hallId: 'champions-league',
    title: 'The first European Cup final',
    description: 'Paris hosts the final of the first European Champion Clubs’ Cup.',
  },
  {
    year: ballonDor.since,
    hallId: 'ballon-dor',
    title: 'The first Ballon d’Or',
    description: 'France Football names its first European Footballer of the Year.',
  },
  {
    year: libertadores.since,
    hallId: 'libertadores',
    title: 'The first Copa Libertadores',
    description: 'South America’s champion clubs meet in a continental competition.',
  },
  {
    year: goldenShoe.since,
    hallId: 'golden-shoe',
    title: 'The first European Golden Shoe',
    description: 'A prize for the most prolific scorer in Europe’s domestic leagues.',
  },
];

/** Milestones grouped by year, in chronological order. */
export const milestoneGroups: readonly MilestoneGroup[] = [...milestones]
  .sort((a, b) => a.year - b.year)
  .reduce<MilestoneGroup[]>((groups, milestone) => {
    const last = groups.at(-1);
    if (last?.year === milestone.year) last.milestones.push(milestone);
    else groups.push({ year: milestone.year, milestones: [milestone] });
    return groups;
  }, []);

export const closing = {
  eyebrow: 'The doors are open',
  title: 'Walk the hall.',
  body: `Step inside and explore the honours that define the game. ${site.name} is being built room by room.`,
  cta: { label: 'Explore the halls', href: '#halls' },
  comingTitle: 'What’s coming',
  coming: [
    'A complete roll of honour for every edition of each competition',
    'Every Ballon d’Or and European Golden Shoe winner, year by year',
    'Finals, hosts and venues, sourced and verified',
  ],
} as const satisfies {
  eyebrow: string;
  title: string;
  body: string;
  cta: Cta;
  comingTitle: string;
  coming: readonly string[];
};
