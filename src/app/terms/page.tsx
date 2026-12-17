import React from 'react';
import { JsonLd } from '@/components/JsonLd';
import { LegalLayoutShell } from '@/components/LegalLayoutShell';
import { LEGAL_POLICIES } from '@/content/legal';
import {
  PRICING_TIERS,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: LEGAL_POLICIES.terms.pageTitle,
  description: LEGAL_POLICIES.terms.description,
  path: '/terms',
});

export default function TermsPage() {
  return (
    <LegalLayoutShell activePolicy="terms">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/terms',
            name: LEGAL_POLICIES.terms.pageTitle,
            description: LEGAL_POLICIES.terms.description,
            includeBreadcrumb: true,
            dateModified: LEGAL_POLICIES.terms.updatedAt,
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Terms and conditions', path: '/terms' },
          ]),
        ])}
      />

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          1. Website usage and intellectual property
        </h2>
        <p>
          By browsing <strong>studio.tangison.com</strong> or <strong>studio.oryxinstitute.org</strong>, you agree to these terms. Architecture notes, design tokens, and project previews on this site exist for project evaluation and scoping. Client websites, trade names, and logos displayed in Our Work remain trademarks and active digital properties of their respective owners. Automated scraping that degrades site availability or misrepresents ownership is prohibited.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          2. Quotes, pricing brackets, and joint venture contracting
        </h2>
        <p>
          Published pricing guides cover {PRICING_TIERS.map((t) => `${t.name} ${t.priceLabel}`).join(', ')}. No fixed fee, delivery date, or intellectual property transfer takes effect until both parties sign a written Statement of Work.
        </p>
        <p>
          Tangison Technologies CC is the principal contracting and invoicing Close Corporation for commercial design, web engineering, and software Statements of Work, unless a joint training or applied research addendum is co-executed with Oryx Institute.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          3. Client duties and 14-day launch warranty
        </h2>
        <p>
          Delivery schedules rely on timely access to entity registration disclosures, domain DNS credentials for launch, approved copy, and milestone feedback within agreed review windows. Every launched website or custom deliverable includes a 14-day post-launch warranty covering verified defects or layout regressions under the signed Statement of Work.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          4. Limitation of liability, indemnification, and governing law
        </h2>
        <p>
          To the fullest extent permitted by law, neither The Tangison Studio nor its parent entities are liable for indirect losses or third-party cloud outages arising from preliminary online scoping tools. Aggregate liability under active client engagements is capped by the executed Statement of Work, and each party indemnifies the other against verified third-party intellectual property claims caused by materials it supplied.
        </p>
        <p>
          These terms are governed by the laws of the <strong>Republic of Namibia</strong>, with Windhoek as primary jurisdiction and mandatory good-faith written mediation before litigation.
        </p>
      </section>
    </LegalLayoutShell>
  );
}
