export type LegalPolicySlug = 'privacy' | 'terms' | 'cookies' | 'refund-policy';

export interface LegalPolicyMeta {
  slug: LegalPolicySlug;
  label: string;
  title: string;
  pageTitle: string;
  description: string;
  updatedAt: string;
  effectiveLabel: string;
}

export const LEGAL_POLICIES: Record<LegalPolicySlug, LegalPolicyMeta> = {
  privacy: {
    slug: 'privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    pageTitle: 'Privacy Policy | The Tangison Studio',
    description:
      'Privacy commitments by Oryx Institute and Tangison Technologies covering studio.tangison.com and studio.oryxinstitute.org.',
    updatedAt: '2026-12-06',
    effectiveLabel: '6 December 2026',
  },
  terms: {
    slug: 'terms',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions',
    pageTitle: 'Terms & Conditions | The Tangison Studio',
    description:
      'Engagement terms, From N$ 4,500 to N$ 45,000+ project brackets, and Namibian governing law for The Tangison Studio.',
    updatedAt: '2026-12-07',
    effectiveLabel: '7 December 2026',
  },
  cookies: {
    slug: 'cookies',
    label: 'Cookie Policy',
    title: 'Cookie Policy',
    pageTitle: 'Cookie Policy | The Tangison Studio',
    description:
      'Cookie-free Vercel Web Analytics disclosure alongside essential browser storage controls.',
    updatedAt: '2026-12-07',
    effectiveLabel: '7 December 2026',
  },
  'refund-policy': {
    slug: 'refund-policy',
    label: 'Refund & Cancellation',
    title: 'Refund, Cancellation & Service Policy',
    pageTitle: 'Refund & Cancellation Policy | The Tangison Studio',
    description:
      'Milestone billing rules, cancellation notice windows, and refund timelines for The Tangison Studio.',
    updatedAt: '2026-12-06',
    effectiveLabel: '6 December 2026',
  },
};
