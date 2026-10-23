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

export interface HeroCopy {
  eyebrow: string;
  headline: { lead: string; accent: string };
  subtitle: string;
  primaryCta: Cta;
  secondaryCta: Cta;
}

export interface KeyNumber {
  value: string;
  label: string;
  detail: string;
}

export interface KeyNumbersCopy {
  /** Visually hidden heading of the strip. */
  heading: string;
  /** The oldest honour overall; `{year}` and `{name}` placeholders. */
  oldest: { value: string; label: string; detail: string };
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
