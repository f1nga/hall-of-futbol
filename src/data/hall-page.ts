/**
 * Editorial copy for a hall's page. Names, seasons, winners and counts are
 * not written here: they come from the collections.
 */
import type { HallPageCopy } from '@/types/content';

export const hallPageCopy = {
  statsLabel: 'Key figures',
  stats: {
    editions: 'Editions',
    leadersSeparator: ' & ',
    hostWins: 'Won by the hosts',
  },
  mostTitles: {
    id: 'most-titles',
    minTitles: 3,
  },
  chronology: {
    decade: '{decade}s',
    rename: '{from} → {to}',
  },
  wording: {
    match: {
      history: 'First contested in {firstEdition}.',
      historyRenamed:
        'First contested in {firstEdition} as the {originalName}, it became the {name} in {year}.',
      historyInterlude:
        'First contested in {firstEdition}; from {from} to {to} it was the {interim}.',
      winners: 'Different champions',
      mostTitles: 'Most titles',
      titlesCount: '{count} titles',
      list: { id: 'champions', title: 'Every champion' },
      notHeld: 'Not held',
    },
    award: {
      history: 'First awarded in {firstEdition}.',
      historyRenamed:
        'First awarded in {firstEdition} as the {originalName}, it became the {name} in {year}.',
      historyInterlude:
        'First awarded in {firstEdition}; from {from} to {to} it was the {interim}.',
      winners: 'Different winners',
      mostTitles: 'Most wins',
      titlesCount: '{count} wins',
      list: { id: 'winners', title: 'Every winner' },
      notHeld: 'Not awarded',
    },
  },
} as const satisfies HallPageCopy;
