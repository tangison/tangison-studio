import React from 'react';
import Link from 'next/link';
import { CollinsArrow } from '@/components/CollinsArrow';
import { ComponentErrorBoundary } from '@/components/ComponentErrorBoundary';
import { FaqExplorer } from '@/components/FaqExplorer';
import { JsonLd } from '@/components/JsonLd';
import {
  SITE_URL,
  STUDIO_FAQS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Frequently Asked Questions | The Tangison Studio',
  description:
    'Answers on project fees From N$ 4,500, sprint turnaround schedules, source code ownership, security headers, and the Oryx Institute joint venture.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/faq',
            name: 'Frequently Asked Questions | The Tangison Studio',
            description:
              'Answers on project fees From N$ 4,500, sprint turnaround schedules, source code ownership, security headers, and the Oryx Institute joint venture.',
            includeBreadcrumb: true,
            mainEntity: { '@id': `${SITE_URL}/faq#faq` },
            dateModified: '2026-12-17',
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
          buildFaqJsonLd(STUDIO_FAQS, '/faq'),
        ])}
      />

      <div className="max-w-[1040px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium">
            FAQ
          </span>
        </nav>

        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
            Studio knowledge base
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium mt-2">
            Frequently asked questions.
          </h1>
          <p className="text-base text-[#5e5855] mt-4 leading-relaxed">
            Clear answers covering Namibian Dollar pricing brackets, turnaround schedules, repository handoff, and security standards.
          </p>
        </div>

        <ComponentErrorBoundary sectionLabel="FAQ explorer">
          <FaqExplorer faqs={STUDIO_FAQS} />
        </ComponentErrorBoundary>

        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white border border-[#e3e3dc] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-editorial text-xl font-medium text-[#140700]">
              Have a project-specific question?
            </h2>
            <p className="text-sm text-[#5e5855] mt-1">
              Message the Windhoek desk directly for a written scoping estimate within one business day.
            </p>
          </div>
          <Link
            href="/contact"
            className="collins-btn inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59] shrink-0"
          >
            <span>Contact the studio</span>
            <CollinsArrow direction="right" className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
