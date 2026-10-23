import type { NavItem } from '@/types/navigation';

/** The future index of every hall. */
export const allHallsLink = {
  label: 'All halls',
  href: '/halls',
  comingSoon: true,
} as const satisfies NavItem;
