import React from 'react';
import Link from 'next/link';
import {
  PROGRAM_FAQS,
  PROGRAMS,
  buildProgramsCollectionJsonLd,
  buildProgramsFaqJsonLd,
} from '@/content/programs';
import { CollinsArrow } from '@/components/CollinsArrow';
import { ComponentErrorBoundary } from '@/components/ComponentErrorBoundary';
import { JsonLd } from '@/components/JsonLd';
import { ProgramsSearchList } from '@/components/ProgramsSearchList';
import {
  PRICING_TIERS,
  SITE_URL,
  STUDIO_NAME,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Capabilities & Pricing | The Tangison Studio',
  description:
    'Eleven modular capabilities spanning brand identity, web software, and private AI. Starting brackets From N$ 4,500 in Windhoek, Namibia.',
  path: '/programs',
});

export default async function ProgramsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolved = await searchParams;
  const initialQuery = typeof resolved.q === 'string' ? resolved.q : '';

  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd data={buildProgramsCollectionJsonLd(SITE_URL, STUDIO_NAME)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Capabilities', path: '/programs' },
        ])}
      />
      <JsonLd data={buildProgramsFaqJsonLd()} />

      <div className="max-w-[1160px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium">
            Capabilities
          </span>
        </nav>

        <div className="max-w-2xl pb-8 border-b border-[#d0d0c8]">
          <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium">
            Eleven ways we build brands and software.
          </h1>
          <p className="text-base text-[#5e5855] mt-4 leading-relaxed">
            Modular sprints built in Windhoek for local businesses and regional institutions under written fees and full source handoff.
          </p>
        </div>

        <ComponentErrorBoundary sectionLabel="capabilities filter">
          <ProgramsSearchList programs={PROGRAMS} initialQuery={initialQuery} />
        </ComponentErrorBoundary>

        <section aria-labelledby="pricing-heading" className="mt-16 sm:mt-20 pt-12 border-t border-[#d0d0c8]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
              Investment brackets
            </p>
            <h2
              id="pricing-heading"
              className="font-editorial text-2xl sm:text-4xl font-medium tracking-[-0.025em] mt-2"
            >
              Clear starting tiers before we talk.
            </h2>
            <p className="text-sm sm:text-base text-[#5e5855] mt-3 leading-relaxed">
              Figures below are indicative starting points in Namibian Dollars for scoping orientation. Exact fixed fees and milestones are confirmed in writing after discovery.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="rounded-2xl bg-white border border-[#e3e3dc] p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5e5855]">
                    {tier.cadence}
                  </p>
                  <h3 className="font-editorial text-xl font-medium text-[#140700] mt-2">
                    {tier.name}
                  </h3>
                  <p className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#0f766e] mt-3 tabular-nums">
                    {tier.priceLabel}
                  </p>
                  <p className="text-sm text-[#140700]/85 mt-3 leading-relaxed">
                    {tier.summary}
                  </p>
                </div>
                <p className="text-xs text-[#5e5855] mt-5 pt-4 border-t border-[#e3e3dc]">
                  For: {tier.idealFor}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#0f766e] text-white text-sm font-medium hover:bg-[#115e59]"
            >
              <span>Scope your project</span>
              <CollinsArrow direction="right" className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] hover:border-[#140700]"
            >
              Full pricing specification matrix
            </Link>
            <Link
              href="/terms"
              className="text-sm font-medium text-[#5e5855] underline underline-offset-4 hover:text-[#140700] py-2"
            >
              Read scoping and milestone terms
            </Link>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="mt-16 sm:mt-20 pt-12 border-t border-[#d0d0c8]">
          <h2 id="faq-heading" className="font-editorial text-2xl sm:text-3xl font-medium tracking-[-0.025em]">
            Frequently asked questions
          </h2>
          <dl className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {PROGRAM_FAQS.map((item) => (
              <div key={item.question} className="p-6 rounded-2xl bg-white border border-[#e3e3dc]">
                <dt className="font-editorial text-lg font-medium text-[#140700]">
                  {item.question}
                </dt>
                <dd className="text-sm text-[#5e5855] mt-2.5 leading-relaxed">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </section>
  );
}
