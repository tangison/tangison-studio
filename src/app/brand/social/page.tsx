import React from 'react';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { PuzzleGridStudio } from '@/components/PuzzleGridStudio';
import { SocialTemplateStudio } from '@/components/SocialTemplateStudio';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Social Media Kit & 6-Tile Puzzle Grid | The Tangison Studio',
  description:
    'Seamless 6-tile Instagram puzzle grid, LinkedIn 6-slide horizontal carousel, branded post templates, LinkedIn posts, X threads, and downloadable PNG exports from The Tangison Studio.',
  path: '/brand/social',
});

export default function BrandSocialPage() {
  return (
    <section className="bg-white text-ink pt-24 pb-20 sm:pt-28 sm:pb-24 md:pt-36 md:pb-28 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/brand/social',
            name: 'Social Media Kit & 6-Tile Puzzle Grid | The Tangison Studio',
            description:
              'Seamless 6-tile Instagram puzzle grid, LinkedIn 6-slide horizontal carousel, branded post templates, LinkedIn posts, X threads, and downloadable PNG exports from The Tangison Studio.',
            includeBreadcrumb: true,
            dateModified: '2026-12-26',
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Brand System', path: '/brand' },
            { name: 'Social Media Kit', path: '/brand/social' },
          ]),
        ])}
      />
      <div className="max-w-[1180px] mx-auto space-y-12">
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
          <p className="text-sm text-muted">
            Campaign assets and exportable templates
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.04] tracking-[-0.02em] font-normal mt-2">
            Social Media Kit
          </h1>
          <p className="text-base font-light text-muted mt-3 max-w-2xl leading-relaxed">
            Seamless 6-tile puzzle grid, horizontal LinkedIn carousel, and editorial post templates built on our live client captures, archival plates,{' '}
            <span className="text-ink">Radley</span> display type,{' '}
            <span className="text-ink">Plus Jakarta Sans</span> body text, and Windhoek color tokens. Export print-ready PNG files directly in the browser.
          </p>
        </div>

        <PuzzleGridStudio />

        <SocialTemplateStudio />
      </div>
    </section>
  );
}
