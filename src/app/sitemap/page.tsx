import React from 'react';
import Link from 'next/link';
import { CASE_STUDIES } from '@/content/cases';
import { INSIGHT_STORIES } from '@/content/insights';
import { PROGRAMS } from '@/content/programs';
import { JsonLd } from '@/components/JsonLd';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'HTML Sitemap | The Tangison Studio',
  description:
    'Complete directory of pages, case studies, modular capabilities, studio notes, pricing, FAQs, and legal documents on The Tangison Studio.',
  path: '/sitemap',
});

export default function HtmlSitemapPage() {
  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/sitemap',
            type: 'CollectionPage',
            name: 'HTML Sitemap | The Tangison Studio',
            description:
              'Complete directory of pages, case studies, modular capabilities, studio notes, pricing, FAQs, and legal documents on The Tangison Studio.',
            includeBreadcrumb: true,
            dateModified: '2026-12-17',
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Sitemap', path: '/sitemap' },
          ]),
        ])}
      />

      <div className="max-w-[1040px] mx-auto space-y-12">
        <div className="pb-8 border-b border-[#d0d0c8]">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
            <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#140700] font-medium">
              Sitemap
            </span>
          </nav>

          <h1 className="font-editorial text-3xl sm:text-5xl font-normal tracking-[-0.03em]">
            Site directory
          </h1>
          <p className="text-sm sm:text-base text-[#5e5855] mt-3">
            All published pages, case studies, capabilities, legal policies, and machine-readable endpoints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 text-sm">
          <div>
            <h2 className="font-editorial text-xl font-normal text-[#140700] mb-3">Studio pages</h2>
            <ul className="space-y-2 text-[#0f766e]">
              <li><Link href="/" className="underline underline-offset-4">Home</Link></li>
              <li><Link href="/case-studies" className="underline underline-offset-4">Our Work ({CASE_STUDIES.length})</Link></li>
              <li><Link href="/programs" className="underline underline-offset-4">Capabilities ({PROGRAMS.length})</Link></li>
              <li><Link href="/pricing" className="underline underline-offset-4">Pricing &amp; Scope Tiers</Link></li>
              <li><Link href="/faq" className="underline underline-offset-4">Frequently Asked Questions</Link></li>
              <li><Link href="/insights" className="underline underline-offset-4">Notes &amp; Insights ({INSIGHT_STORIES.length})</Link></li>
              <li><Link href="/about" className="underline underline-offset-4">About &amp; Joint Venture</Link></li>
              <li><Link href="/careers" className="underline underline-offset-4">Careers &amp; Open Roles</Link></li>
              <li><Link href="/brand" className="underline underline-offset-4">Brand System &amp; Tokens</Link></li>
              <li><Link href="/contact" className="underline underline-offset-4">Contact &amp; Project Brief</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="font-editorial text-xl font-normal text-[#140700] mb-3">
              Case studies ({CASE_STUDIES.length})
            </h2>
            <ul className="space-y-2 text-[#0f766e]">
              {CASE_STUDIES.map((study) => (
                <li key={study.slug}>
                  <Link href={`/case-studies/${study.slug}`} className="underline underline-offset-4">
                    {study.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-editorial text-xl font-normal text-[#140700] mb-3">
              Capabilities ({PROGRAMS.length})
            </h2>
            <ul className="space-y-2 text-[#0f766e]">
              {PROGRAMS.map((program) => (
                <li key={program.slug}>
                  <Link href={`/programs/${program.slug}`} className="underline underline-offset-4">
                    {program.index}. {program.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-editorial text-xl font-normal text-[#140700] mb-3">
              Studio notes ({INSIGHT_STORIES.length})
            </h2>
            <ul className="space-y-2 text-[#0f766e]">
              {INSIGHT_STORIES.map((story) => (
                <li key={story.slug}>
                  <Link href={`/insights/${story.slug}`} className="underline underline-offset-4">
                    {story.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-editorial text-xl font-normal text-[#140700] mb-3">
              Legal and compliance
            </h2>
            <ul className="space-y-2 text-[#0f766e]">
              <li><Link href="/accessibility" className="underline underline-offset-4">Accessibility Statement</Link></li>
              <li><Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link></li>
              <li><Link href="/terms" className="underline underline-offset-4">Terms and Conditions</Link></li>
              <li><Link href="/cookies" className="underline underline-offset-4">Cookie Policy</Link></li>
              <li><Link href="/refund-policy" className="underline underline-offset-4">Milestone &amp; Refund Policy</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="font-editorial text-xl font-normal text-[#140700] mb-3">
              Machine-readable index
            </h2>
            <ul className="space-y-2 text-[#0f766e]">
              <li><a href="/sitemap.xml" className="underline underline-offset-4">XML Sitemap (/sitemap.xml)</a></li>
              <li><a href="/robots.txt" className="underline underline-offset-4">Robots Directives (/robots.txt)</a></li>
              <li><a href="/llms.txt" className="underline underline-offset-4">LLMs Directory (/llms.txt)</a></li>
              <li><a href="/AGENTS.md" className="underline underline-offset-4">Agent Guide (/AGENTS.md)</a></li>
              <li><a href="/.well-known/security.txt" className="underline underline-offset-4">Security Disclosure</a></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
