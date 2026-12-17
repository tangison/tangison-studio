import React from 'react';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { WorkVisualGallery } from '@/components/WorkVisualGallery';
import { buildCaseStudiesCollectionJsonLd } from '@/content/cases';
import { buildBreadcrumbJsonLd, buildPageMetadata, buildSchemaGraphJsonLd } from '@/lib/site';
import { sortWorkByVisualStrength } from '@/lib/studioLogic';
import { readWorkManifest } from '@/lib/workManifest';

export const metadata = buildPageMetadata({
  title: 'Our Work & Case Studies | The Tangison Studio',
  description:
    'Visual showcase of 29 live production websites, ecommerce builds, and digital platforms designed and engineered by The Tangison Studio in Namibia.',
  path: '/case-studies',
});

export default function CaseStudiesPage() {
  const manifest = readWorkManifest();
  const orderedClients = sortWorkByVisualStrength(manifest.clients);

  return (
    <section className="bg-[#140700] text-[#f8f8f7] pt-24 pb-16 sm:pt-28 sm:pb-24 md:pt-32 md:pb-28 px-4 sm:px-6 md:px-12 min-h-[80vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildCaseStudiesCollectionJsonLd(orderedClients),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Our Work', path: '/case-studies' },
          ]),
        ])}
      />

      <div className="max-w-[1200px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#f8f8f7]/70 flex items-center gap-2">
          <Link href="/" className="hover:text-white underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-white font-medium">
            Our Work
          </span>
        </nav>

        <div className="pb-6 sm:pb-8 border-b border-white/12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-[-0.02em] font-normal text-white">
              Client work in production.
            </h1>
            <p className="text-sm sm:text-base font-light text-[#f8f8f7]/80 mt-3 leading-relaxed">
              Real visual builds captured directly from {manifest.totalClients} live client websites hosted across Namibia.
            </p>
          </div>
          <Link
            href="/contact"
            className="collins-btn shrink-0 px-5 py-2.5 min-h-[44px] inline-flex items-center rounded-full bg-[#f8f8f7] text-[#140700] text-xs font-medium hover:bg-[#0f766e] hover:text-white self-start md:self-auto"
          >
            Start a project brief
          </Link>
        </div>

        <WorkVisualGallery clients={orderedClients} />
      </div>
    </section>
  );
}
