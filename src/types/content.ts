/**
 * Shapes of the editorial copy in `src/data/`. Every exported data object
 * `satisfies` one of these.
 */
import type { HallId } from '@/types/hall';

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

export interface ClosingCopy {
  eyebrow: string;
  title: string;
  body: string;
  cta: Cta;
  comingTitle: string;
  coming: readonly string[];
}

export interface NotFoundCopy {
  eyebrow: string;
  title: string;
  description: string;
  body: string;
  primaryCta: Cta;
  secondaryCta: Cta;
}
