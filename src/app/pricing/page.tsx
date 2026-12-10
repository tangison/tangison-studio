import React from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { CollinsArrow } from '@/components/CollinsArrow';
import { ComponentErrorBoundary } from '@/components/ComponentErrorBoundary';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import {
  PRICING_SPEC_MATRIX,
  PRICING_TIERS,
  STUDIO_FAQS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildPricingCatalogJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Pricing & Scope Tiers | The Tangison Studio',
  description:
    'Transparent starting brackets in Namibian Dollars: From N$ 4,500 sprints, From N$ 10,500 full builds, and custom enterprise AI platforms.',
  path: '/pricing',
});

export default function PricingPage() {
  const billingFaqs = STUDIO_FAQS.filter(
    (item) => item.category === 'Pricing & Billing' || item.category === 'Technical & Security'
  );

  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildWebPageJsonLd({
          path: '/pricing',
          name: 'Pricing & Scope Tiers | The Tangison Studio',
          description:
            'Transparent starting brackets in Namibian Dollars: From N$ 4,500 sprints, From N$ 10,500 full builds, and custom enterprise AI platforms.',
          dateModified: '2026-12-10',
        })}
      />
      <JsonLd data={buildPricingCatalogJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(billingFaqs)} />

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
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="rounded-2xl bg-white border border-[#e3e3dc] p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5e5855]">
                    {tier.cadence}
                  </p>
                  <h2 className="font-editorial text-xl font-medium text-[#140700] mt-1.5">
                    {tier.name}
                  </h2>
                  <p className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#0f766e] mt-3 tabular-nums">
                    {tier.priceLabel}
                  </p>
                  <p className="text-sm text-[#5e5855] mt-2 leading-relaxed">{tier.summary}</p>
                </div>

                <ul className="space-y-2 pt-3 border-t border-[#e3e3dc] text-xs text-[#140700]/90">
                  {tier.deliverablesIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#0f766e] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#e3e3dc]">
                <dl className="space-y-1 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#5e5855]">Warranty</dt>
                    <dd className="font-medium text-[#140700] text-right">{tier.supportSla}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#5e5855]">Reviews</dt>
                    <dd className="font-medium text-[#140700] text-right">{tier.revisionRounds}</dd>
                  </div>
                </dl>
                <Link
                  href="/contact"
                  className="collins-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0f766e]"
                >
                  <span>Scope this tier</span>
                  <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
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
              Standard deliverables and post-launch commitments included across all four tiers.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#e3e3dc] bg-white">
            <table className="w-full min-w-[680px] text-left border-collapse text-sm">
              <caption className="sr-only">
                Comparison of studio investment brackets from Foundation to Enterprise
              </caption>
              <thead>
                <tr className="border-b border-[#d0d0c8] bg-[#f8f8f7] text-xs font-medium text-[#5e5855]">
                  <th scope="col" className="py-3.5 px-4">Specification</th>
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
