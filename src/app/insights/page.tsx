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
  imageUrl: '/og/insights.jpg',
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: 'Field notes and insights from The Tangison Studio in Windhoek, Namibia.',
});

export default function InsightsPage() {
  return (
    <section className="bg-white text-ink pt-28 pb-20 sm:pt-32 sm:pb-24 md:pt-40 md:pb-28 px-5 sm:px-8 md:px-12 min-h-[80vh]">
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
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted flex items-center gap-2">
          <Link href="/" className="hover:text-ink underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink font-medium">
            Insights
          </span>
        </nav>

        <div className="max-w-3xl">
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-7xl leading-[1.02] tracking-[-0.025em] font-normal text-ink">
            Insights
          </h1>
          <p className="text-base sm:text-lg font-light text-muted mt-4 leading-relaxed">
            {INSIGHT_STORIES.length} field notes on tourism publishing, .na domain architecture, and applied AI systems built in Windhoek.
          </p>
        </div>

        <ComponentErrorBoundary sectionLabel="insights filter">
          <InsightsFilterList stories={INSIGHT_STORIES} />
        </ComponentErrorBoundary>
      </div>
    </section>
  );
}
