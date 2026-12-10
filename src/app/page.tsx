import React from 'react';
import Link from 'next/link';
import { CASE_STUDIES } from '@/content/cases';
import { INSIGHT_STORIES } from '@/content/insights';
import { PROGRAMS } from '@/content/programs';
import { CollinsArrow } from '@/components/CollinsArrow';
import { ComponentErrorBoundary } from '@/components/ComponentErrorBoundary';
import { ClientLogoMark } from '@/components/EditorialArtwork';
import { FaqAccordion } from '@/components/FaqAccordion';
import { HomeCapabilitiesPreview } from '@/components/HomeCapabilitiesPreview';
import { HomeCasesCarousel } from '@/components/HomeCasesCarousel';
import { HomeHeroSection } from '@/components/HomeHeroSection';
import { HomeInsightsPreview } from '@/components/HomeInsightsPreview';
import { JsonLd } from '@/components/JsonLd';
import {
  JV_HOST,
  SHOWREEL_CHAPTERS,
  STUDIO_FAQS,
  TANGISON_CONTACT,
  TRUSTED_CLIENTS,
  buildFaqJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'The Tangison Studio: Brand Systems, Platforms & AI',
  description:
    'Design and web engineering built in Windhoek under written fixed fees. Official joint venture of Tangison Technologies and Oryx Institute.',
  path: '/',
});

const STUDIO_STEPS = [
  {
    step: '01',
    title: 'Scope under fixed fees',
    body: 'Agree on deliverables, technical stack, and Namibian Dollar milestones in writing before work starts.',
  },
  {
    step: '02',
    title: 'Build in weekly sprints',
    body: 'Senior designers and TypeScript engineers work directly with your team over weekly review links and WhatsApp.',
  },
  {
    step: '03',
    title: 'Transfer full source ownership',
    body: 'Launch on hardened infrastructure and receive every Figma token, SVG mark, domain record, and Git repo.',
  },
];

export default function HomePage() {
  const featuredPrograms = PROGRAMS.slice(0, 4);
  const homeFaqs = STUDIO_FAQS.slice(0, 4);

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          path: '/',
          name: 'The Tangison Studio: Brand Systems, Platforms & AI',
          description:
            'Design and web engineering built in Windhoek under written fixed fees. Official joint venture of Tangison Technologies and Oryx Institute.',
          dateModified: '2026-12-10',
        })}
      />
      <JsonLd data={buildFaqJsonLd(homeFaqs)} />

      {/* 1. Attention: Primary value proposition, CTAs, client roster, scroll-expanding showcase */}
      <ComponentErrorBoundary sectionLabel="studio hero">
        <HomeHeroSection
          chapters={SHOWREEL_CHAPTERS}
          headerContent={
            <>
              <h1 className="font-editorial text-[clamp(36px,6.2vw,74px)] leading-[1.06] tracking-[-0.03em] font-medium text-[#140700] max-w-4xl">
                Brand systems that ship.
              </h1>

              <p className="mt-4 sm:mt-5 text-base sm:text-lg md:text-xl text-[#5e5855] max-w-2xl leading-relaxed">
                We design brand systems and build production websites or internal AI tools in Windhoek. Every sprint runs on a written fee with senior engineers answering on WhatsApp.
              </p>

              <p className="mt-3 text-[13px] font-medium text-[#5e5855] tabular-nums">
                BIPA-registered CC · {CASE_STUDIES.length} case studies · 25+ live sites · Replies within 1 business day ·{' '}
                {JV_HOST.enabled
                  ? `Joint venture with ${TANGISON_CONTACT.oryxName}`
                  : TANGISON_CONTACT.parentName}
              </p>

              <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/contact"
                  className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#0f766e] text-white text-sm font-medium hover:bg-[#115e59]"
                >
                  <span>Start a project brief</span>
                  <CollinsArrow direction="right" className="w-4 h-4" />
                </Link>
                <Link
                  href="/case-studies"
                  className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full border border-[#140700]/25 bg-white text-[#140700] text-sm font-medium hover:border-[#140700]"
                >
                  <span>See {CASE_STUDIES.length} case studies</span>
                </Link>
              </div>
            </>
          }
          clientsContent={
            <div className="mt-12 sm:mt-16 w-full max-w-4xl">
              <p className="text-[13px] font-medium text-[#5e5855] mb-5 sm:mb-6">
                Clients and launches 2025 to 2026
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 sm:gap-y-6 gap-x-6 sm:gap-x-8 items-center">
                {TRUSTED_CLIENTS.map((client) => (
                  <a
                    key={client.id}
                    href={client.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${client.name} (${client.sector})`}
                    title={client.name}
                    className="group flex items-center justify-center py-2 min-h-[44px]"
                  >
                    <ClientLogoMark client={client} />
                  </a>
                ))}
              </div>
            </div>
          }
        />
      </ComponentErrorBoundary>

      {/* 2. Interest: Clear problem and mechanism section */}
      <section className="bg-[#f8f8f7] text-[#140700] py-12 sm:py-16 px-4 sm:px-6 md:px-12 border-t border-[#d0d0c8]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
              How we solve delivery bottlenecks
            </p>
            <h2 className="font-editorial text-2xl sm:text-4xl font-medium tracking-[-0.025em] mt-2">
              Design and software engineering in one team.
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-[#e3e3dc]">
              <h3 className="font-editorial text-lg font-medium text-[#140700]">
                Why fragmented handoffs stall
              </h3>
              <p className="text-sm text-[#5e5855] mt-2 leading-relaxed">
                Separate brand agencies and freelance developers leave regional businesses with slow templates, unclear pricing, and broken mobile quote forms.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-[#e3e3dc]">
              <h3 className="font-editorial text-lg font-medium text-[#140700]">
                One senior build cycle
              </h3>
              <p className="text-sm text-[#5e5855] mt-2 leading-relaxed">
                Tangison Technologies CC builds the web infrastructure and private AI tooling while our Windhoek studio shapes messaging, tokens, and identity in one sprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ComponentErrorBoundary sectionLabel="capabilities preview">
        <HomeCapabilitiesPreview programs={featuredPrograms} />
      </ComponentErrorBoundary>

      {/* 3. Desire: Featured case studies + 3-step studio process + studio notes */}
      <div data-surface="dark-band" className="bg-[#140700] text-[#f8f8f7]">
        <ComponentErrorBoundary sectionLabel="client case studies">
          <HomeCasesCarousel studies={CASE_STUDIES} />
        </ComponentErrorBoundary>

        <section className="px-4 sm:px-6 md:px-12 pb-16 sm:pb-24 border-t border-white/10 pt-14 sm:pt-20">
          <div className="max-w-[1280px] mx-auto">
            <div className="max-w-xl mb-10">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/70">
                Delivery process
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-medium tracking-[-0.025em] text-white mt-2">
                Three clear stages from discovery to handoff.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STUDIO_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-2xl bg-white/[0.04] border border-white/12 space-y-2.5"
                >
                  <p className="text-xs font-medium text-[#5eead4] tabular-nums">{item.step}</p>
                  <h3 className="font-editorial text-xl font-medium text-white">{item.title}</h3>
                  <p className="text-sm text-white/75 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ComponentErrorBoundary sectionLabel="studio notes preview">
          <HomeInsightsPreview stories={INSIGHT_STORIES} />
        </ComponentErrorBoundary>
      </div>

      {/* 4. Action: FAQ accordion + final conversion band */}
      <section className="bg-[#f8f8f7] text-[#140700] py-16 sm:py-24 px-4 sm:px-6 md:px-12">
        <div className="max-w-[1160px] mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
                Common questions
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-medium tracking-[-0.025em]">
                Before you write a brief.
              </h2>
              <p className="text-sm text-[#5e5855] leading-relaxed">
                Straight answers on pricing tiers, turnaround times, and source code ownership.
              </p>
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0f766e] hover:text-[#115e59] py-2"
              >
                <span>Browse all studio FAQs</span>
                <CollinsArrow direction="right" className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-8">
              <ComponentErrorBoundary sectionLabel="FAQ accordion">
                <FaqAccordion items={homeFaqs} />
              </ComponentErrorBoundary>
            </div>
          </div>

          <div className="p-8 sm:p-12 rounded-2xl bg-white border border-[#d0d0c8] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
                Ready when you are
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl font-medium tracking-[-0.025em] mt-2">
                Start your sprint or request a free site review.
              </h2>
              <p className="text-sm sm:text-base text-[#5e5855] mt-3 leading-relaxed">
                Planning brackets start at N$ 2,200 for SME Pack launches up to custom private AI infrastructure.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/contact"
                className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#0f766e] text-white text-sm font-medium hover:bg-[#115e59]"
              >
                <span>Start a project brief</span>
                <CollinsArrow direction="right" className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-[#d0d0c8] bg-[#f8f8f7] text-sm font-medium text-[#140700] hover:border-[#140700] transition-colors"
              >
                Compare pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
