/**
 * Editorial copy for the home page. Names, years and counts are not written
 * here: they come from the halls collection through the helpers in lib/halls.
 */
import { site } from '@/config/site';
import { allHallsLink } from '@/data/navigation';
import type {
  ClosingCopy,
  FeaturedHallsCopy,
  HeroCopy,
  KeyNumbersCopy,
  TimelineCopy,
} from '@/types/content';

export const hero = {
  eyebrow: 'The football honours archive',
  headline: { lead: 'Every champion. Every legend.', accent: 'One hall.' },
  subtitle:
    'A quiet, well-lit room for the game’s greatest honours: the club competitions and national-team tournaments that crown champions, and the individual awards that crown legends. No live scores, no noise. Just the roll of honour.',
  primaryCta: { label: 'Enter the halls', href: '#halls' },
  secondaryCta: { label: 'Browse all halls', href: allHallsLink.href },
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
    'Every individual award winner, year by year',
    'Finals, hosts and venues, sourced and verified',
  ],
} as const satisfies ClosingCopy;
