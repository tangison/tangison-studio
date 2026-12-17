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
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/components/MotionReveal';
import {
  SHOWREEL_CHAPTERS,
  SITE_URL,
  STUDIO_FAQS,
  TRUSTED_CLIENTS,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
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
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/',
            name: 'The Tangison Studio: Brand Systems, Platforms & AI',
            description:
              'Design and web engineering built in Windhoek under written fixed fees. Official joint venture of Tangison Technologies and Oryx Institute.',
            mainEntity: { '@id': `${SITE_URL}/#organization` },
            dateModified: '2026-12-17',
          }),
          buildHowToJsonLd({
            path: '/',
            name: 'How The Tangison Studio delivers brand systems and web software',
            description:
              'Three clear stages from written fixed-fee discovery to weekly engineering sprints and full source ownership handoff.',
            steps: STUDIO_STEPS.map((item) => ({
              name: item.title,
              text: item.body,
            })),
          }),
          buildFaqJsonLd(homeFaqs, '/'),
        ])}
      />

      {/* 1. Hero: Radley thin display headline, compact client strip, and expanding showreel */}
      <ComponentErrorBoundary sectionLabel="studio hero">
        <HomeHeroSection
          chapters={SHOWREEL_CHAPTERS}
          headerContent={
            <h1 className="font-editorial text-[clamp(44px,5.2vw,74px)] leading-[1.0] tracking-[-0.02em] font-normal text-[#140700] max-w-4xl">
              Brand systems that ship.
            </h1>
          }
          clientsContent={
            <div className="w-full max-w-[660px]">
              <p className="text-[12px] sm:text-[13px] font-light text-[#5e5855] mb-5">
                Clients and launches 2025 to 2026
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 sm:gap-y-5 gap-x-5 sm:gap-x-7 items-center">
                {TRUSTED_CLIENTS.map((client) => (
                  <a
                    key={client.id}
                    href={client.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${client.name} (${client.sector})`}
                    title={client.name}
                    className="group flex items-center justify-center py-1 min-h-[40px]"
                  >
                    <ClientLogoMark client={client} />
                  </a>
                ))}
              </div>
            </div>
          }
        />
      </ComponentErrorBoundary>

      {/* 2. Capabilities Preview (COLLINS Programs layout) */}
      <ComponentErrorBoundary sectionLabel="capabilities preview">
        <HomeCapabilitiesPreview programs={featuredPrograms} />
      </ComponentErrorBoundary>

      {/* 3 & 4. Dark Band: Case Studies shelf, minimalist 3-stage delivery row, and Insights color split */}
      <div data-surface="dark-band" className="bg-[#140700] text-[#f8f8f7]">
        <ComponentErrorBoundary sectionLabel="client case studies">
          <HomeCasesCarousel studies={CASE_STUDIES} />
        </ComponentErrorBoundary>

        <section className="px-5 sm:px-8 md:px-14 lg:px-[98px] pb-16 sm:pb-24">
          <div className="max-w-[1244px] mx-auto border-t border-white/12 pt-14 sm:pt-16">
            <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div className="max-w-md">
                <p className="text-sm sm:text-base font-light text-[#f8f8f7]/75">
                  Delivery process
                </p>
                <h2 className="font-editorial text-[28px] sm:text-[34px] leading-[1.06] tracking-[-0.025em] font-normal text-white mt-2">
                  Three clear stages from fixed-fee discovery to handoff.
                </h2>
              </div>
              <Link
                href="/contact"
                className="collins-btn self-start md:self-auto inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] rounded-full bg-[#f8f8f7] text-[#140700] text-[13px] font-normal hover:bg-[#0f766e] hover:text-white"
              >
                <span>Start a project brief</span>
                <CollinsArrow direction="right" className="w-3.5 h-3.5" />
              </Link>
            </MotionReveal>

            <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {STUDIO_STEPS.map((item, idx) => (
                <MotionStaggerItem key={item.step}>
                  <div
                    id={`delivery-step-${idx + 1}`}
                    className="scroll-mt-24 pt-5 border-t border-white/15 space-y-2.5"
                  >
                    <p className="font-mono text-xs text-[#5eead4] tabular-nums">{item.step}</p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-normal text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm font-light text-white/75 leading-relaxed">{item.body}</p>
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStagger>
          </div>
        </section>

        <ComponentErrorBoundary sectionLabel="studio notes preview">
          <HomeInsightsPreview stories={INSIGHT_STORIES} />
        </ComponentErrorBoundary>
      </div>

      {/* 5. Quiet FAQ & Scoping Closing Band before Monumental Dark Footer */}
      <section className="bg-[#f8f8f7] text-[#140700] py-16 sm:py-24 px-5 sm:px-8 md:px-14 lg:px-[98px]">
        <div className="max-w-[1244px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <MotionReveal className="lg:col-span-4 space-y-4">
            <p className="text-sm font-light text-[#5e5855]">
              Common questions
            </p>
            <h2 className="font-editorial text-[30px] sm:text-[36px] leading-[1.06] tracking-[-0.025em] font-normal text-[#140700]">
              Before you write a brief.
            </h2>
            <p className="text-sm font-light text-[#5e5855] leading-relaxed">
              Straight answers on fixed-fee tiers, turnaround schedules, and full repository ownership.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/faq"
                className="group inline-flex items-center gap-2 text-sm font-light text-[#0f766e] hover:text-[#115e59] py-2 min-h-[44px]"
              >
                <span>Browse all studio FAQs</span>
                <CollinsArrow direction="right" className="w-4 h-4" />
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-8">
            <ComponentErrorBoundary sectionLabel="FAQ accordion">
              <FaqAccordion items={homeFaqs} />
            </ComponentErrorBoundary>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
