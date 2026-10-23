import type { MenuLabels, NavItem, NavLink } from '@/types/navigation';

/** The future index of every hall. */
export const allHallsLink = {
  label: 'All halls',
  href: '/halls',
  comingSoon: true,
} as const satisfies NavItem;

export const exploreLinks = [
  { label: 'Home', href: '/' },
  { label: 'Featured halls', href: '/#halls' },
  { label: 'Timeline', href: '/#timeline' },
] as const satisfies readonly NavLink[];

export const menuLabels = {
  open: 'Open menu',
  close: 'Close menu',
} as const satisfies MenuLabels;
