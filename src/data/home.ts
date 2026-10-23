/**
 * Typed content for the home page.
 *
 * Only stable founding facts belong here. Winners, records and anything that
 * changes season to season will come from a dedicated data layer later.
 */
import { getHall, site } from '@/config/site';
import type {
  ClosingCopy,
  FeaturedHallsCopy,
  HeroCopy,
  KeyNumbersCopy,
  TimelineCopy,
} from '@/types/content';

const ballonDor = getHall('ballon-dor');

export const hero = {
  eyebrow: 'The football honours archive',
  headline: { lead: 'Every champion. Every legend.', accent: 'One hall.' },
  subtitle:
    'A quiet, well-lit room for the game’s greatest honours: the Champions League, the Copa Libertadores and the World Cup, alongside the Ballon d’Or and the European Golden Shoe. No live scores, no noise. Just the roll of honour.',
  primaryCta: { label: 'Enter the halls', href: '#halls' },
  secondaryCta: { label: `Visit the ${ballonDor.name}`, href: ballonDor.href },
} as const satisfies HeroCopy;

export const keyNumbersCopy = {
  heading: 'Key facts',
  oldest: {
    value: 'Since {year}',
    label: 'The first {name}',
    detail: 'The oldest honour in the hall',
  },
  total: { label: 'Halls in the archive' },
  oldestInCategory: { label: 'The first {name}', detail: 'Oldest {category}' },
} as const satisfies KeyNumbersCopy;

export const hallsSection = {
  id: 'halls',
  eyebrow: 'The collection',
  title: 'Featured halls',
  description:
    'Club competitions, national-team tournaments and individual awards, each with its own room. Every hall will hold the complete roll of honour, edition by edition.',
  viewAllLabel: 'View all {count} halls',
} as const satisfies FeaturedHallsCopy;

export const timelineSection = {
  id: 'timeline',
  eyebrow: 'Founding milestones',
  title: 'A century of glory',
  description: 'How the honours in this hall came to be, in the order they were first contested.',
  milestoneTitle: 'The first {name}',
  listLabel: 'Founding milestones, oldest first',
} as const satisfies TimelineCopy;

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
} as const satisfies ClosingCopy;
