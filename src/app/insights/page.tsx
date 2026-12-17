import React from 'react';
import Link from 'next/link';
import { INSIGHT_STORIES, buildInsightsCollectionJsonLd } from '@/content/insights';
import { ComponentErrorBoundary } from '@/components/ComponentErrorBoundary';
import { InsightsFilterList } from '@/components/InsightsFilterList';
import { JsonLd } from '@/components/JsonLd';
import { buildBreadcrumbJsonLd, buildPageMetadata, buildSchemaGraphJsonLd } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Notes & Insights | The Tangison Studio',
  description:
    'Engineering field notes from Windhoek covering .na domain architecture, custom web portals, and applied AI training with Oryx Institute.',
  path: '/insights',
});

export default function InsightsPage() {
  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildInsightsCollectionJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Insights', path: '/insights' },
          ]),
        ])}
      />

      <div className="max-w-[1160px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium">
            Insights
          </span>
        </nav>

        <div className="max-w-xl">
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-[-0.02em] font-normal">
            Notes from the studio.
          </h1>
          <p className="text-base font-light text-[#5e5855] mt-4 leading-relaxed">
            {INSIGHT_STORIES.length} practical field notes covering our Times Studio Namibia tourism and hunting consulting launch, .na domains, and applied AI work with Oryx Institute.
          </p>
        </div>

        <ComponentErrorBoundary sectionLabel="insights filter">
          <InsightsFilterList stories={INSIGHT_STORIES} />
        </ComponentErrorBoundary>
      </div>
    </section>
  );
}
