/**
 * Shapes of the editorial copy in `src/data/`. Every exported data object
 * `satisfies` one of these.
 */
import type { HallScope } from '@/types/hall';

export interface Cta {
  label: string;
  href: string;
}

export interface SectionCopy {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface FeaturedHallsCopy extends SectionCopy {
  /** Link to the full index; `{count}` placeholder. */
  viewAllLabel: string;
}

/** Labels printed on a hall's match ticket. */
export interface HallTicketCopy {
  /** Decorative print at the top of the ticket. */
  admit: string;
  /** The hall's category. */
  stand: string;
  /** The hall's first edition. */
  kickOff: string;
  /** The last final of a defunct hall. */
  finalWhistle: string;
  /** Visual call to action; the hall name is the accessible link text. */
  enter: string;
}

export interface ClubCrestCopy {
  /** Alt text of a club crest; `{club}` placeholder. */
  alt: string;
}

/** Labels on a champion's card. */
export interface ChampionCardCopy {
  /** The final's result; `{runnerUp}` and `{score}` placeholders. */
  result: string;
}

/** The club competitions index; its title is the category label. */
export interface ClubIndexCopy {
  eyebrow: string;
  description: string;
  /** Accessible name of the jump links to each region. */
  jumpNavLabel: string;
  /** Heading of each list of halls, by the halls' scope. */
  scopeHeadings: Readonly<Record<HallScope, string>>;
  /** Shown in regions whose listing is not complete yet. */
  comingSoonNote: string;
}

export interface HeroCopy {
  eyebrow: string;
  headline: { lead: string; accent: string };
  subtitle: string;
  primaryCta: Cta;
  secondaryCta: Cta;
}

export interface TimelineCopy extends SectionCopy {
  /** Title of each milestone; `{name}` placeholder. */
  milestoneTitle: string;
  /** Accessible name of the (horizontally scrollable) milestone list. */
  listLabel: string;
}

export interface ClosingCopy {
  eyebrow: string;
  title: string;
  body: string;
  cta: Cta;
  comingTitle: string;
  coming: readonly string[];
}

export interface FooterCopy {
  blurb: string;
  hallsHeading: string;
  exploreHeading: string;
}

export interface NotFoundCopy {
  eyebrow: string;
  title: string;
  description: string;
  body: string;
  primaryCta: Cta;
  secondaryCta: Cta;
}
