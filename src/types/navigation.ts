export interface NavItem {
  label: string;
  href: `/${string}`;
  comingSoon: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

/** Site navigation: one entry per category, plus the index of every hall. */
export interface MainNav {
  categories: readonly NavItem[];
  allHalls: NavItem;
}

export interface MenuLabels {
  open: string;
  close: string;
}
