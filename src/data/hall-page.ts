/**
 * Editorial copy for a hall's page. Names, seasons, winners and counts are
 * not written here: they come from the collections.
 */
import type { HallPageCopy } from '@/types/content';

export const hallPageCopy = {
  historyRenamed:
    'First contested in {firstEdition} as the {originalName}, it became the {name} in {year}.',
  history: 'First contested in {firstEdition}.',
  statsLabel: 'Key figures',
  stats: {
    editions: 'Editions',
    champions: 'Different champions',
    mostTitles: 'Most titles',
    mostTitlesCount: '{count} titles',
    leadersSeparator: ' & ',
    hostWins: 'Won by the hosts',
  },
  mostTitles: {
    id: 'most-titles',
    title: 'Most titles',
    minTitles: 3,
    count: '{count} titles',
  },
  champions: {
    id: 'champions',
    title: 'Every champion',
    decade: '{decade}s',
    rename: '{from} → {to}',
    notHeld: 'Not held',
  },
} as const satisfies HallPageCopy;
