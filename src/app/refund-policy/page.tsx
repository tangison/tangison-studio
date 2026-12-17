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
  title: LEGAL_POLICIES['refund-policy'].pageTitle,
  description: LEGAL_POLICIES['refund-policy'].description,
  path: '/refund-policy',
});

export default function RefundPolicyPage() {
  return (
    <LegalLayoutShell activePolicy="refund-policy">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/refund-policy',
            name: LEGAL_POLICIES['refund-policy'].pageTitle,
            description: LEGAL_POLICIES['refund-policy'].description,
            includeBreadcrumb: true,
            dateModified: LEGAL_POLICIES['refund-policy'].updatedAt,
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Refund and cancellation policy', path: '/refund-policy' },
          ]),
        ])}
      />

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          1. Scoping deposits and milestone billing
        </h2>
        <p>
          Brand, software, and AI sprints follow clear written milestones in each signed Statement of Work, starting with a 40 to 50% commencement deposit followed by design sign-off and production handover. Free site audits and initial WhatsApp scoping chats carry zero fee.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          2. Cancellations and scope changes
        </h2>
        <p>
          Either party may pause, reschedule, or cancel an active project with written notice to {TANGISON_CONTACT.email}. If a client cancels before kickoff discovery begins, 100% of any prepaid commencement deposit is eligible for refund after deducting third-party domain registrations or software licenses already purchased for that client. Once discovery, brand exploration, or sprint coding begins, delivered milestones are billed pro-rata and completed assets transfer upon settlement.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          3. Defect warranty and refund timelines
        </h2>
        <p>
          Every launched web platform includes a 14-day post-launch warranty window during which verified bugs, broken routes, or layout regressions are fixed at no charge. Approved refunds for unstarted phases or overpayments settle to the originating bank account via EFT within <strong>10 to 14 business days</strong> of written confirmation.
        </p>
      </section>

      <section id="disclaimer" className="space-y-2.5 pt-2">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          4. Service disclaimer
        </h2>
        <p>
          Published pricing guides and case study summaries are general scoping references and do not constitute binding technical specifications or revenue guarantees. Case study metrics marked as withheld are kept confidential under client agreements and shared only during verified procurement checks. Questions can be sent to{' '}
          <a
            href={`mailto:${TANGISON_CONTACT.email}`}
            className="underline decoration-[#0f766e]/70 underline-offset-4 text-[#0f766e] font-medium"
          >
            {TANGISON_CONTACT.email}
          </a>
          .
        </p>
      </section>
    </LegalLayoutShell>
  );
}
