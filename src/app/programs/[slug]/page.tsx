import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CASE_STUDIES } from '@/content/cases';
import { PROGRAMS, buildProgramServiceJsonLd } from '@/content/programs';
import { CollinsArrow } from '@/components/CollinsArrow';
import { CaseArtwork } from '@/components/EditorialArtwork';
import { JsonLd } from '@/components/JsonLd';
import {
  SITE_URL,
  STUDIO_NAME,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
  formatMetaDescription,
} from '@/lib/site';
import { getProgramBySlug } from '@/lib/studioLogic';

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) {
    return buildPageMetadata({
      title: 'Capability Not Found | The Tangison Studio',
      description: 'Requested studio capability was not found on The Tangison Studio.',
      path: `/programs/${slug}`,
      noindex: true,
    });
  }
  const description = formatMetaDescription(
    program.summary,
    `${program.tagline} Scoped in Windhoek from N$ 4,500.`
  );
  return buildPageMetadata({
    title: `${program.title} | Capabilities | The Tangison Studio`,
    description,
    path: `/programs/${program.slug}`,
    imageUrl: program.imageUrl,
    imageWidth: program.imageWidth,
    imageHeight: program.imageHeight,
    imageAlt: `${program.title} — ${program.tagline}`,
  });
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) {
    notFound();
  }
  const linkedCase =
    CASE_STUDIES.find((c) => c.slug === program.featuredCaseStudySlug) ?? CASE_STUDIES[0];

  const pageDescription = formatMetaDescription(
    program.summary,
    `${program.tagline} Scoped in Windhoek from N$ 4,500.`
  );

  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildWebPageJsonLd({
          path: `/programs/${program.slug}`,
          name: `${program.title} | Capabilities | The Tangison Studio`,
          description: pageDescription,
          imagePath: program.imageUrl,
          imageWidth: program.imageWidth,
          imageHeight: program.imageHeight,
          dateModified: program.updatedAt,
        })}
      />
      <JsonLd data={buildProgramServiceJsonLd(program, SITE_URL, STUDIO_NAME)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Capabilities', path: '/programs' },
          { name: program.title, path: `/programs/${program.slug}` },
        ])}
      />

      <div className="max-w-[1160px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/programs" className="hover:text-[#140700] underline underline-offset-4">
            Capabilities
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium">
            {program.title}
          </span>
        </nav>

        <Link
          href="/programs"
          className="group inline-flex items-center gap-2 text-xs font-medium text-[#5e5855] hover:text-[#140700] transition-colors mb-8 sm:mb-10 py-2"
        >
          <CollinsArrow direction="left" className="w-3.5 h-3.5" />
          <span>All capabilities (11)</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium">
              {program.title}
            </h1>
            <p className="font-editorial text-lg sm:text-xl md:text-2xl font-normal tracking-[-0.015em] text-[#5e5855] mt-3 sm:mt-4">
              {program.tagline}
            </p>

            <p className="text-base leading-relaxed text-[#140700]/90 mt-6 sm:mt-8 max-w-2xl">
              {program.summary}
            </p>

            <div className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#d0d0c8]">
              <h2 className="text-sm font-medium text-[#5e5855] mb-3">When to deploy</h2>
              <p className="text-sm leading-relaxed text-[#140700]/90 max-w-xl">
                {program.whenToUse}
              </p>
            </div>

            <div className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#d0d0c8]">
              <h2 className="text-sm font-medium text-[#5e5855] mb-4">Core deliverables</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {program.deliverables.map((item) => (
                  <li
                    key={item}
                    className="py-3 px-4 rounded-xl border border-[#e3e3dc] bg-white text-sm text-[#140700]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
              <Link
                href={`/contact?program=${program.slug}`}
                className="collins-btn px-6 py-3 min-h-[44px] inline-flex items-center rounded-full bg-[#0f766e] text-white text-[13px] font-medium hover:bg-[#115e59]"
              >
                Start a {program.title} brief
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-medium text-[#5e5855] underline underline-offset-4 hover:text-[#140700] py-2"
              >
                See investment tiers
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8">
            <div className="h-[220px] sm:h-[240px] rounded-[16px] overflow-hidden border border-[#e3e3dc] bg-white">
              <Image
                src={program.imageUrl}
                alt={`${program.title} studio visual`}
                width={program.imageWidth}
                height={program.imageHeight}
                sizes="(max-width: 1024px) 100vw, 460px"
                priority
                className={`w-full h-full object-cover ${
                  program.imageUrl.includes('/clients/') ? 'object-top' : 'object-center'
                }`}
              />
            </div>

            <div>
              <p className="text-sm font-medium text-[#5e5855] mb-3.5">
                Applied in client work
              </p>
              <Link
                href={`/case-studies/${linkedCase.slug}`}
                className="group block w-full rounded-[16px] overflow-hidden bg-[#140700] text-white text-left border border-[#d0d0c8]"
              >
                <div className="h-[220px] sm:h-[240px] overflow-hidden">
                  <CaseArtwork
                    study={linkedCase}
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <div className="p-5 flex items-end justify-between gap-4 bg-[#140700]">
                  <div>
                    <p className="text-xs text-white/75 mb-1 tabular-nums">
                      {linkedCase.discipline} · {linkedCase.year}
                    </p>
                    <p className="font-editorial text-xl sm:text-2xl font-medium">
                      {linkedCase.title}
                    </p>
                  </div>
                  <CollinsArrow direction="right" className="w-4 h-4 text-white/90 shrink-0" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
