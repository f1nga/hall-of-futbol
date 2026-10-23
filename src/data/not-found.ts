import type { Cta } from '@/data/home';

export const notFound = {
  eyebrow: 'Error 404',
  title: 'This room is still dark.',
  description: 'The page you were looking for is not in the hall.',
  body: 'The page you were looking for is not on display. Some halls are still being prepared, so check back soon or head back to the entrance.',
  primaryCta: { label: 'Back to the entrance', href: '/' },
  secondaryCta: { label: 'Browse the halls', href: '/#halls' },
} as const satisfies {
  eyebrow: string;
  title: string;
  description: string;
  body: string;
  primaryCta: Cta;
  secondaryCta: Cta;
};
