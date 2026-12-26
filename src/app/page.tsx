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
import { ScrollStaffRail } from '@/components/ScrollStaffRail';
import {
  HERO_FILM,
  LEADERSHIP_PROFILES,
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
    'Commercial web and brand practice of Tangison Technologies CC (CC/2026/10147) in Windhoek, collaborating with Oryx Institute on applied training.',
  path: '/',
});

const STUDIO_STEPS = [
  {
    step: '01',
    title: 'Scope under fixed fees',
    body: 'Deliverables, stack, and Namibian Dollar milestones agreed in writing.',
  },
  {
    step: '02',
    title: 'Build in weekly sprints',
    body: 'Direct contact with engineers via weekly review links and WhatsApp.',
  },
  {
    step: '03',
    title: 'Transfer full ownership',
    body: 'Production handoff with design tokens, SVG marks, DNS, and Git repo.',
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
              'Commercial web and brand practice of Tangison Technologies CC (CC/2026/10147) in Windhoek, collaborating with Oryx Institute on applied training.',
            mainEntity: { '@id': `${SITE_URL}/#organization` },
            dateModified: '2026-12-25',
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

      <ComponentErrorBoundary sectionLabel="studio hero">
        <HomeHeroSection
          film={HERO_FILM}
          headerContent={
            <h1 className="font-editorial text-[clamp(44px,5.2vw,74px)] leading-[1.0] tracking-[-0.02em] font-normal text-ink max-w-4xl">
              Brand systems that ship.
            </h1>
          }
          clientsContent={
            <div className="w-full max-w-[780px]">
              <p className="text-[12px] sm:text-[13px] font-light text-muted mb-5">
                Selected clients
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-y-4 sm:gap-y-5 gap-x-5 sm:gap-x-7 items-center">
                {TRUSTED_CLIENTS.map((client) => (
                  <a
                    key={client.id}
                    href={client.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${client.name} (${client.sector})`}
                    title={client.name}
                    className="group flex items-center justify-center py-1 min-h-[44px]"
                  >
                    <ClientLogoMark client={client} />
                  </a>
                ))}
              </div>
              <div className="mt-5">
                <Link
                  href="/case-studies"
                  className="inline-flex items-center gap-1.5 text-xs font-light text-muted hover:text-ink underline underline-offset-4 transition-colors py-1"
                >
                  <span>View case studies</span>
                  <CollinsArrow direction="right" className="w-3 h-3" />
                </Link>
              </div>
            </div>
          }
        />
      </ComponentErrorBoundary>

      <ComponentErrorBoundary sectionLabel="capabilities preview">
        <HomeCapabilitiesPreview programs={featuredPrograms} />
      </ComponentErrorBoundary>

      <div data-surface="dark-band" className="bg-ink text-white">
        <ComponentErrorBoundary sectionLabel="client case studies">
          <HomeCasesCarousel studies={CASE_STUDIES} />
        </ComponentErrorBoundary>

        <section className="px-5 sm:px-8 md:px-14 lg:px-[98px] pb-16 sm:pb-24">
          <div className="max-w-[1244px] mx-auto border-t border-white/15 pt-14 sm:pt-16">
            <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div className="max-w-md">
                <p className="text-sm font-light text-muted-on-ink">
                  Process
                </p>
                <h2 className="font-editorial text-[28px] sm:text-[34px] leading-[1.06] tracking-[-0.025em] font-normal text-white mt-2">
                  Three stages to handoff.
                </h2>
              </div>
              <Link
                href="/contact"
                className="collins-btn self-start md:self-auto inline-flex items-center gap-2 px-6 py-2.5 min-h-[44px] rounded-full bg-white text-ink text-[13px] font-medium"
              >
                <span>Start a brief</span>
                <CollinsArrow direction="right" className="w-3.5 h-3.5" />
              </Link>
            </MotionReveal>

            <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              {STUDIO_STEPS.map((item, idx) => (
                <MotionStaggerItem key={item.step}>
                  <div
                    id={`delivery-step-${idx + 1}`}
                    className="scroll-mt-24 pt-5 border-t border-white/15 space-y-2"
                  >
                    <p className="font-mono text-xs text-muted-on-ink tabular-nums">{item.step}</p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-normal text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm font-light text-muted-on-ink leading-relaxed">{item.body}</p>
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

      <ScrollStaffRail
        profiles={LEADERSHIP_PROFILES}
        variant="light"
        eyebrow="Team"
        heading="Built by principals."
      />

      <section className="bg-surface-soft text-ink py-16 sm:py-24 px-5 sm:px-8 md:px-14 lg:px-[98px] border-t border-border">
        <div className="max-w-[1244px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <MotionReveal className="lg:col-span-4 space-y-4">
            <p className="text-sm font-light text-muted">
              FAQ
            </p>
            <h2 className="font-editorial text-[30px] sm:text-[36px] leading-[1.06] tracking-[-0.025em] font-normal text-ink">
              Before you write a brief.
            </h2>
            <p className="text-sm font-light text-muted leading-relaxed">
              Fixed-fee brackets, timelines, and full repository ownership.
            </p>
            <div className="pt-2">
              <Link
                href="/faq"
                className="group inline-flex items-center gap-2 text-sm font-light text-ink hover:text-muted py-2 min-h-[44px]"
              >
                <span>All FAQs</span>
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
