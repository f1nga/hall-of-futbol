/**
 * Shapes of the editorial copy in `src/data/`. Every exported data object
 * `satisfies` one of these.
 */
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
  /** Visual call to action; the hall name is the accessible link text. */
  enter: string;
}

export interface HeroCopy {
  eyebrow: string;
  headline: { lead: string; accent: string };
  subtitle: string;
  primaryCta: Cta;
  secondaryCta: Cta;
}

export interface KeyNumber {
  /** Small plate shown before the flaps, e.g. "Since". */
  prefix?: string;
  /** The characters shown on the split flaps, e.g. "1930". */
  value: string;
  label: string;
  detail?: string;
  /** Halls per category, as rows under the total. */
  breakdown?: readonly KeyNumberBreakdownItem[];
}

export interface KeyNumberBreakdownItem {
  count: number;
  /** The category's label, e.g. "Club competitions". */
  label: string;
}

export interface KeyNumbersCopy {
  /** Visually hidden heading of the strip. */
  heading: string;
  /** The oldest honour overall; `{name}` placeholder. */
  oldest: { prefix: string; label: string; detail: string };
  total: { label: string };
  /** The oldest honour of each other category; `{name}` and `{category}`. */
  oldestInCategory: { label: string; detail: string };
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
