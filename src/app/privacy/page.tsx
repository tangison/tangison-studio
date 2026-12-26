import React from 'react';
import { JsonLd } from '@/components/JsonLd';
import { LegalLayoutShell } from '@/components/LegalLayoutShell';
import { LEGAL_POLICIES } from '@/content/legal';
import {
  TANGISON_CONTACT,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: LEGAL_POLICIES.privacy.pageTitle,
  description: LEGAL_POLICIES.privacy.description,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <LegalLayoutShell activePolicy="privacy">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/privacy',
            name: LEGAL_POLICIES.privacy.pageTitle,
            description: LEGAL_POLICIES.privacy.description,
            includeBreadcrumb: true,
            dateModified: LEGAL_POLICIES.privacy.updatedAt,
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Privacy policy', path: '/privacy' },
          ]),
        ])}
      />

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-normal text-ink">
          1. Personal information we collect
        </h2>
        <p>
          We collect only the information you submit through our project scoping brief, free site audit request form, career inquiry links, or direct WhatsApp starters. Submitted records include your full name, work email address, organization name, website URL, selected service track, budget tier, and project summary.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-normal text-ink">
          2. Lawful basis and third-party processors
        </h2>
        <p>
          We process submitted data under pre-contractual request fulfillment and legitimate business correspondence to prepare Statements of Work, run audits, and deliver contracted systems, guided by Namibia, POPIA, and GDPR baseline data-protection principles. We never sell, rent, or trade contact records to advertising brokers.
        </p>
        <p>
          Site pages and cookie-free first-party Web Analytics and Speed Insights run on Vercel Edge Network infrastructure with TLS encryption in transit. Direct WhatsApp links transmit data only when you open a pre-filled message to {TANGISON_CONTACT.whatsappDisplay}. All typefaces load from this origin with zero external font trackers.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-normal text-ink">
          3. Retention windows and access controls
        </h2>
        <p>
          Pre-engagement scoping correspondence is purged within 12 months to align with Tangison Technologies CC group policy. Executed contracts, invoices, and statutory tax records are kept for at least 5 years under Namibian commercial recordkeeping rules. Access to project repositories, DNS panels, and client datasets follows least-privilege role controls under Tangison Technologies CC (CC/2026/10147).
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-normal text-ink">
          4. Your rights and data protection contact
        </h2>
        <p>
          You may request a portable copy of records held, request correction of inaccurate entries, or request deletion of your inquiry correspondence at any time. Direct requests to our Data Protection Officer at{' '}
          <a
            href={`mailto:${TANGISON_CONTACT.email}`}
            className="underline decoration-ink/70 underline-offset-4 text-ink font-medium"
          >
            {TANGISON_CONTACT.email}
          </a>{' '}
          or message {TANGISON_CONTACT.whatsappDisplay} in Windhoek West. Verified requests are resolved within 10 business days.
        </p>
      </section>
    </LegalLayoutShell>
  );
}
