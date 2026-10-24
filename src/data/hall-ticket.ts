import type { HallTicketCopy } from '@/types/content';

export const hallTicketCopy = {
  admit: 'Admit one',
  stand: 'Stand',
  kickOff: 'Kick-off',
  enter: 'Enter',
} as const satisfies HallTicketCopy;
