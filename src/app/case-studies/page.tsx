import React from 'react';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { WorkVisualGallery, type ExtraLiveClient } from '@/components/WorkVisualGallery';
import { buildCaseStudiesCollectionJsonLd } from '@/content/cases';
import { buildBreadcrumbJsonLd, buildPageMetadata, buildSchemaGraphJsonLd } from '@/lib/site';
import { sortWorkByVisualStrength } from '@/lib/studioLogic';
import { readWorkManifest } from '@/lib/workManifest';

const EXTRA_LIVE_CLIENTS: ExtraLiveClient[] = [
  {
    slug: 'dr-hange',
    name: 'Dr. R. Hange',
    domain: 'dr-hange.com',
    sourceUrl: 'https://dr-hange.com',
    sector: 'Healthcare & Surgery',
    location: 'Windhoek West, Namibia',
  },
  {
    slug: 'emerald-spa',
    name: 'Emerald Spa & Wellness',
    domain: 'emeraldspacc.com',
    sourceUrl: 'https://emeraldspacc.com',
    sector: 'Wellness & Spa',
    location: 'Windhoek North, Namibia',
  },
];

export const metadata = buildPageMetadata({
  title: 'Case Studies | The Tangison Studio',
  description:
    'Selected websites, brand systems, document design, and digital platforms built by The Tangison Studio in Namibia.',
  path: '/case-studies',
  imageUrl: '/og/case-studies.jpg',
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: 'Selected brand systems and digital platform case studies by The Tangison Studio in Windhoek, Namibia.',
});

export default function CaseStudiesPage() {
  const manifest = readWorkManifest();
  const orderedClients = sortWorkByVisualStrength(manifest.clients);

  return (
    <section className="bg-ink text-white pt-24 pb-20 sm:pt-28 sm:pb-24 md:pt-32 md:pb-28 px-4 sm:px-6 md:px-10 min-h-[85vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildCaseStudiesCollectionJsonLd(orderedClients),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Case Studies', path: '/case-studies' },
          ]),
        ])}
      />

      <div className="max-w-[1380px] mx-auto">
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <nav aria-label="Breadcrumb" className="text-xs text-muted-on-ink flex items-center gap-2 mb-3">
              <Link href="/" className="hover:text-white underline underline-offset-4">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-white">
                Case Studies
              </span>
            </nav>
            <h1 className="font-editorial text-3xl sm:text-4xl md:text-5xl leading-[1.06] tracking-[-0.025em] font-normal text-white max-w-xl">
              Selected work.
            </h1>
            <p className="text-sm font-light text-muted-on-ink mt-2 max-w-md">
              A selection of brand systems, web platforms, and visual identities. Additional branding and private engagements are shared on request.
            </p>
          </div>
        </div>

        <WorkVisualGallery clients={orderedClients} extraClients={EXTRA_LIVE_CLIENTS} />
      </div>
    </section>
  );
}
