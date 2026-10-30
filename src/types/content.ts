/**
 * Shapes of the editorial copy in `src/data/`. Every exported data object
 * `satisfies` one of these.
 */
import type { EditionKind } from '@/types/edition';
import type { HallCategory, HallScope, HallTier } from '@/types/hall';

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

export interface ParticipantBadgeCopy {
  /** Alt text of a club crest; `{name}` placeholder. */
  crestAlt: string;
  /** Alt text of a national team's flag; `{name}` placeholder. */
  flagAlt: string;
}

/** Labels on a champion's card. */
export interface ChampionCardCopy {
  /** The final's result; `{runnerUp}` and `{score}` placeholders. */
  result: string;
  /** The deciding match of a final round; same placeholders. */
  resultFinalRound: string;
  /** A final round-robin with no decider; `{runnerUp}` only. */
  resultRoundRobin: string;
}

/** Figures on an award winner's card, e.g. "36 goals · 72 pts". */
export interface AwardCardCopy {
  /** `{count}` placeholder. */
  goals: { one: string; other: string };
  /** `{points}` placeholder. */
  points: string;
  /** Between goals and points. */
  separator: string;
}

/** The words of a hall's page that depend on whether it lists finals or awards. */
export interface HallWordingCopy {
  /** History line of a hall that kept its name; `{firstEdition}`. */
  history: string;
  /** History line of a renamed hall; `{firstEdition}`, `{originalName}`, `{name}`, `{year}`. */
  historyRenamed: string;
  /** History line of a hall that went back to its name; `{firstEdition}`, `{interim}`, `{from}`, `{to}`. */
  historyInterlude: string;
  /** Key figure: how many different participants won it. */
  winners: string;
  /** Key figure and section title of the record holders. */
  mostTitles: string;
  /** Under the record holder and after each listed participant; `{count}` placeholder. */
  titlesCount: string;
  /** The section listing every edition. */
  list: { id: string; title: string };
  /** On the card of a year with no edition. */
  notHeld: string;
}

/** A hall's own page. Names, years and records come from the collections. */
export interface HallPageCopy {
  /** Accessible name of the key figures. */
  statsLabel: string;
  stats: {
    /** Counts every edition played, with or without a final. */
    editions: string;
    /** Joins participants sharing the record. */
    leadersSeparator: string;
    /** Editions won by a host; shown when every edition lists its hosts. */
    hostWins: string;
  };
  mostTitles: {
    id: string;
    /** Participants with at least this many titles are listed. */
    minTitles: number;
  };
  chronology: {
    /** Decade heading; `{decade}` placeholder, e.g. "1950s". */
    decade: string;
    /** Divider before the first edition under a new name; `{from}` and `{to}`. */
    rename: string;
  };
  wording: Readonly<Record<EditionKind, HallWordingCopy>>;
}

/** How a category's index is divided into sections. */
export type IndexGrouping =
  | {
      by: 'scope';
      /**
       * Scopes listed as one flat list instead of by region (confederation or
       * country). Each hall then carries its confederation as a tag.
       */
      flatScopes: readonly HallScope[];
      /**
       * Title of a closing section with the halls of tier `other`, as a flat
       * list. Without it they stay in their scope's section.
       */
      otherTitle?: string;
    }
  | {
      by: 'tier';
      /** Title of each section, e.g. "Major awards". */
      titles: Readonly<Record<HallTier, string>>;
    };

/** What a hall's ticket says under its name: its type, or its scope when the grouping hides it. */
export type TicketSubtitle = 'type' | 'scope';

/** The club competitions index; its title is the category label. */
export interface CategoryIntroCopy {
  eyebrow: string;
  description: string;
}

/** Every category index; each page's title is its category label. */
export interface CategoryIndexCopy {
  intros: Readonly<Record<HallCategory, CategoryIntroCopy>>;
  /** How each category's index is divided: by scope, or by tier with its own titles. */
  grouping: Readonly<Record<HallCategory, IndexGrouping>>;
  /** Under each hall's name in the index; tier-grouped categories show the scope. */
  ticketSubtitle: Readonly<Record<HallCategory, TicketSubtitle>>;
  /** Accessible name of the jump links to each section. */
  jumpNavLabel: string;
  /** Sections in display order, one per scope. */
  scopeOrder: readonly HallScope[];
  /** Title of each section. */
  scopeTitles: Readonly<Record<HallScope, string>>;
  /** Above a section's title; `{count}` placeholder. */
  hallCount: { one: string; other: string };
  /** Shown under confederations whose listing is not complete yet. */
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
