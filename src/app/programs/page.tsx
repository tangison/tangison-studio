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
import { PricingTiersGrid } from '@/components/PricingTiersGrid';
import { ProgramsSearchList } from '@/components/ProgramsSearchList';
import {
  PRICING_TIERS,
  SITE_URL,
  STUDIO_NAME,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Solutions & Pricing | The Tangison Studio',
  description:
    'Eleven modular solutions spanning brand identity, web software, and private AI. Starting brackets from N$ 2,200 in Windhoek, Namibia.',
  path: '/programs',
  imageUrl: '/og/programs.jpg',
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: 'Modular brand systems, web engineering, and private AI solutions from The Tangison Studio.',
});

export default async function ProgramsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolved = await searchParams;
  const initialQuery = typeof resolved.q === 'string' ? resolved.q : '';

  return (
    <section
      data-surface="dark-band"
      className="bg-ink text-white pt-28 pb-20 sm:pt-32 sm:pb-24 md:pt-40 md:pb-28 px-5 sm:px-8 md:px-12 min-h-[85vh]"
    >
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildProgramsCollectionJsonLd(SITE_URL, STUDIO_NAME),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Solutions', path: '/programs' },
          ]),
          buildProgramsFaqJsonLd(),
        ])}
      />

      <div className="max-w-[1160px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted-on-ink flex items-center gap-2">
          <Link href="/" className="hover:text-white underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-white font-medium">
            Solutions
          </span>
        </nav>

        <div className="max-w-3xl pb-6">
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.04] tracking-[-0.025em] font-normal text-white">
            Solutions
          </h1>
          <p className="text-base sm:text-lg font-light text-muted-on-ink mt-4 leading-relaxed">
            Eleven modular practices spanning brand systems, web engineering, and private AI under written fees.
          </p>
        </div>

        <ComponentErrorBoundary sectionLabel="solutions filter">
          <ProgramsSearchList programs={PROGRAMS} initialQuery={initialQuery} />
        </ComponentErrorBoundary>

        <section aria-labelledby="pricing-heading" className="mt-20 sm:mt-24 pt-14 border-t border-white/15">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted-on-ink">
              Investment brackets
            </p>
            <h2
              id="pricing-heading"
              className="font-editorial text-2xl sm:text-4xl font-normal tracking-[-0.025em] mt-2 text-white"
            >
              Clear starting tiers.
            </h2>
            <p className="text-sm sm:text-base font-light text-muted-on-ink mt-3 leading-relaxed">
              Indicative Namibian Dollar starting points. Exact fixed fees are confirmed in writing after discovery.
            </p>
          </div>

          <div className="mt-10">
            <ComponentErrorBoundary sectionLabel="pricing tiers">
              <PricingTiersGrid tiers={PRICING_TIERS} compact variant="ink" />
            </ComponentErrorBoundary>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-white text-ink text-sm font-medium"
            >
              <span>Scope your project</span>
              <CollinsArrow direction="right" className="w-4 h-4" />
            </Link>
            <Link
              href="/terms"
              className="text-sm font-light text-muted-on-ink underline underline-offset-4 hover:text-white py-2"
            >
              Scoping and milestone terms
            </Link>
          </div>
        </section>

        <section aria-labelledby="faq-heading" className="mt-20 sm:mt-24 pt-14 border-t border-white/15">
          <h2 id="faq-heading" className="font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.025em] text-white">
            Frequently asked questions
          </h2>
          <dl className="mt-8 grid grid-cols-1 md:grid-cols-2 border-t border-white/15">
            {PROGRAM_FAQS.map((item) => (
              <div key={item.question} className="py-6 md:pr-8 border-b border-white/15">
                <dt className="font-editorial text-lg font-normal text-white">
                  {item.question}
                </dt>
                <dd className="text-sm font-light text-muted-on-ink mt-2 leading-relaxed">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </section>
  );
}
