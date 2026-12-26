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
      'Privacy policy of Tangison Technologies CC and Oryx Institute covering contact forms, local storage, and cookie-free metrics on studio.tangison.com.',
    updatedAt: '2026-12-06',
    effectiveLabel: '6 December 2026',
  },
  terms: {
    slug: 'terms',
    label: 'Terms & Conditions',
    title: 'Terms & Conditions',
    pageTitle: 'Terms & Conditions | The Tangison Studio',
    description:
      'Client engagement terms, written Statement of Work rules, N$ 4,500+ brackets, and Namibian governing law for The Tangison Studio.',
    updatedAt: '2026-12-07',
    effectiveLabel: '7 December 2026',
  },
  cookies: {
    slug: 'cookies',
    label: 'Cookie Policy',
    title: 'Cookie Policy',
    pageTitle: 'Cookie Policy | The Tangison Studio',
    description:
      'Cookie-free Vercel Web Analytics disclosure alongside essential browser storage controls and consent tools for The Tangison Studio.',
    updatedAt: '2026-12-07',
    effectiveLabel: '7 December 2026',
  },
  'refund-policy': {
    slug: 'refund-policy',
    label: 'Refund & Cancellation',
    title: 'Refund, Cancellation & Service Policy',
    pageTitle: 'Refund & Cancellation Policy | The Tangison Studio',
    description:
      'Milestone billing terms, cancellation notice windows, 14-day post-launch warranty, and refund timelines at The Tangison Studio.',
    updatedAt: '2026-12-06',
    effectiveLabel: '6 December 2026',
  },
};
