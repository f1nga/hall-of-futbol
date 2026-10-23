/** Names of the original line icons drawn in `components/ui/Icon.astro`. */
export const ICON_NAMES = ['trophy', 'cup', 'globe', 'ball', 'boot', 'star', 'laurel'] as const;

export type IconName = (typeof ICON_NAMES)[number];
