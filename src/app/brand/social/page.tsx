import React from 'react';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { SocialTemplateStudio } from '@/components/SocialTemplateStudio';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Social Media Kit & Template Studio | The Tangison Studio',
  description:
    'Client case study cards, a 12-poster editorial wall, a 6-tile seamless grid, a LinkedIn PDF carousel, logos, captions, and PNG exports.',
  path: '/brand/social',
});

export default function BrandSocialPage() {
  return (
    <section className="bg-white text-ink pt-24 pb-20 sm:pt-28 sm:pb-24 md:pt-36 md:pb-28 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/brand/social',
            name: 'Social Media Kit & Template Studio | The Tangison Studio',
            description:
              'Client case study cards, a 12-poster editorial wall, a 6-tile seamless grid, a LinkedIn PDF carousel, logos, captions, and PNG exports.',
            includeBreadcrumb: true,
            dateModified: '2026-12-27',
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Brand System', path: '/brand' },
            { name: 'Social Media Kit', path: '/brand/social' },
          ]),
        ])}
      />

      <div className="max-w-[1180px] mx-auto space-y-10">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted flex items-center gap-2">
            <Link href="/" className="hover:text-ink underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/brand" className="hover:text-ink underline underline-offset-4">
              Brand System
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-ink font-medium">
              Social Media Kit
            </span>
          </nav>

          <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted">
            Campaign assets and client library
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.04] tracking-[-0.025em] font-normal mt-2">
            Social Media Kit
          </h1>
          <p className="text-base font-light text-muted mt-3 max-w-2xl leading-relaxed">
            This page holds the 12-poster editorial wall, 4:5 client case study cards, and the 6-tile seamless grid. Each asset uses studio plates, client logos,{' '}
            <span className="text-ink">Radley</span> display type, and{' '}
            <span className="text-ink">Plus Jakarta Sans</span>. Use the tabs below to download posters, individual grid tiles, the LinkedIn PDF carousel, the Facebook cover, the Google Business Profile hero, and plain captions.
          </p>
        </div>

        <SocialTemplateStudio />
      </div>
    </section>
  );
}
