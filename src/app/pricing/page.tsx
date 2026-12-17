import React from 'react';
import Link from 'next/link';
import { ComponentErrorBoundary } from '@/components/ComponentErrorBoundary';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { PricingTiersGrid } from '@/components/PricingTiersGrid';
import {
  PRICING_SPEC_MATRIX,
  PRICING_TIERS,
  SITE_URL,
  STUDIO_FAQS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildPricingCatalogJsonLd,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Pricing & Scope Tiers | The Tangison Studio',
  description:
    'Transparent starting brackets in Namibian Dollars: SME Pack Starting at N$ 2,200, From N$ 4,500 sprints, From N$ 10,500 full builds, and AI platforms.',
  path: '/pricing',
  noindex: true,
});

export default function PricingPage() {
  const billingFaqs = STUDIO_FAQS.filter(
    (item) => item.category === 'Pricing & Billing' || item.category === 'Technical & Security'
  );

  return (
    <section data-pagefind-ignore="all" className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/pricing',
            name: 'Pricing & Scope Tiers | The Tangison Studio',
            description:
              'Transparent starting brackets in Namibian Dollars: SME Pack Starting at N$ 2,200, From N$ 4,500 sprints, From N$ 10,500 full builds, and AI platforms.',
            includeBreadcrumb: true,
            mainEntity: { '@id': `${SITE_URL}/pricing#catalog` },
            dateModified: '2026-12-17',
          }),
          buildPricingCatalogJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Pricing', path: '/pricing' },
          ]),
          buildFaqJsonLd(billingFaqs, '/pricing'),
        ])}
      />

      <div className="max-w-[1160px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium">
            Pricing
          </span>
        </nav>

        <div className="max-w-2xl pb-10 border-b border-[#d0d0c8]">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
            Investment brackets
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium mt-2">
            Clear starting pricing before we scope.
          </h1>
          <p className="text-base text-[#5e5855] mt-4 leading-relaxed">
            Every build runs on a signed Statement of Work in Namibian Dollars with explicit milestone dates, warranty windows, and full repository handoff.
          </p>
        </div>

        {/* Tier Cards */}
        <div className="mt-10">
          <ComponentErrorBoundary sectionLabel="pricing tiers">
            <PricingTiersGrid tiers={PRICING_TIERS} />
          </ComponentErrorBoundary>
        </div>

        {/* Comparison Table */}
        <section aria-labelledby="matrix-heading" className="mt-16 pt-12 border-t border-[#d0d0c8]">
          <div className="max-w-xl mb-6">
            <h2
              id="matrix-heading"
              className="font-editorial text-2xl sm:text-3xl font-medium tracking-[-0.025em]"
            >
              Scope specification comparison
            </h2>
            <p className="text-sm text-[#5e5855] mt-2">
              Standard deliverables and post-launch commitments included across all five tiers.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#e3e3dc] bg-white">
            <table className="w-full min-w-[780px] text-left border-collapse text-sm">
              <caption className="sr-only">
                Comparison of studio investment brackets from SME Pack to Enterprise
              </caption>
              <thead>
                <tr className="border-b border-[#d0d0c8] bg-[#f8f8f7] text-xs font-medium text-[#5e5855]">
                  <th scope="col" className="py-3.5 px-4">Specification</th>
                  <th scope="col" className="py-3.5 px-4 text-[#0f766e]">SME Pack</th>
                  <th scope="col" className="py-3.5 px-4">Foundation</th>
                  <th scope="col" className="py-3.5 px-4">Growth</th>
                  <th scope="col" className="py-3.5 px-4">Scale</th>
                  <th scope="col" className="py-3.5 px-4">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3e3dc]">
                {PRICING_SPEC_MATRIX.map((row) => (
                  <tr key={row.specification} className="hover:bg-[#f8f8f7]/60 transition-colors">
                    <th scope="row" className="py-3.5 px-4 font-medium text-[#140700]">
                      {row.specification}
                    </th>
                    <td className="py-3.5 px-4 text-[#140700] font-medium">{row.smePack}</td>
                    <td className="py-3.5 px-4 text-[#5e5855]">{row.foundation}</td>
                    <td className="py-3.5 px-4 text-[#5e5855]">{row.growth}</td>
                    <td className="py-3.5 px-4 text-[#5e5855]">{row.scale}</td>
                    <td className="py-3.5 px-4 text-[#140700] font-medium">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Pricing FAQ */}
        <section aria-labelledby="pricing-faq-heading" className="mt-16 pt-12 border-t border-[#d0d0c8]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h2
                id="pricing-faq-heading"
                className="font-editorial text-2xl sm:text-3xl font-medium tracking-[-0.025em]"
              >
                Billing and contract questions
              </h2>
              <p className="text-sm text-[#5e5855] leading-relaxed">
                Read our full{' '}
                <Link href="/refund-policy" className="underline text-[#0f766e] font-medium">
                  Milestone and Refund Policy
                </Link>{' '}
                or visit the{' '}
                <Link href="/faq" className="underline text-[#0f766e] font-medium">
                  complete FAQ page
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <ComponentErrorBoundary sectionLabel="pricing FAQs">
                <FaqAccordion items={billingFaqs} />
              </ComponentErrorBoundary>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
