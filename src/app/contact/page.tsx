import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ComponentErrorBoundary } from '@/components/ComponentErrorBoundary';
import { ContactBriefForm } from '@/components/ContactBriefForm';
import { JsonLd } from '@/components/JsonLd';
import {
  PRICING_TIERS,
  SITE_URL,
  TANGISON_CONTACT,
  WINDHOEK_STUDIO_PHOTO,
  buildBreadcrumbJsonLd,
  buildLocalBusinessJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/studioLogic';

export const metadata = buildPageMetadata({
  title: 'Contact & Start a Project | The Tangison Studio',
  description:
    'Scope a brand system, software platform, AI workflow, or free site audit in Windhoek West. Starting tiers from N$ 2,200.',
  path: '/contact',
  imageUrl: '/og/contact.jpg',
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: WINDHOEK_STUDIO_PHOTO.alt,
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ program?: string; tier?: string }>;
}) {
  const resolved = await searchParams;

  return (
    <section className="bg-white text-ink pt-28 pb-20 sm:pt-32 sm:pb-24 md:pt-40 md:pb-28 px-5 sm:px-8 md:px-12 min-h-[80vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/contact',
            type: 'ContactPage',
            name: 'Contact & Start a Project | The Tangison Studio',
            description:
              'Scope a brand system, software platform, AI workflow, or free site audit in Windhoek West. Starting tiers from N$ 2,200.',
            includeBreadcrumb: true,
            mainEntity: { '@id': `${SITE_URL}/contact#localbusiness` },
            dateModified: '2026-12-25',
          }),
          buildLocalBusinessJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ])}
      />

      <div className="max-w-[1160px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted flex items-center gap-2">
          <Link href="/" className="hover:text-ink underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink font-medium">
            Contact
          </span>
        </nav>

        {/* 1. Large Title */}
        <div className="max-w-3xl">
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-7xl leading-[1.02] tracking-[-0.025em] font-normal text-ink">
            Contact
          </h1>
          <p className="text-base sm:text-lg font-light text-muted mt-4 leading-relaxed">
            Direct scoping with studio principals in Windhoek West. Starting tiers run from{' '}
            <span className="text-ink font-normal">
              {PRICING_TIERS[0].priceLabel.replace(/^(Starting at|From)\s+/i, '')}
            </span>{' '}
            to{' '}
            <span className="text-ink font-normal">
              {PRICING_TIERS[PRICING_TIERS.length - 1].priceLabel.replace(/^(Starting at|From)\s+/i, '')}
            </span>
            .
          </p>
        </div>

        {/* 2. Wide Editorial Studio Photo */}
        <div className="mt-10 sm:mt-12 w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-surface border border-border">
          <Image
            src={WINDHOEK_STUDIO_PHOTO.url}
            alt={WINDHOEK_STUDIO_PHOTO.alt}
            width={WINDHOEK_STUDIO_PHOTO.width}
            height={WINDHOEK_STUDIO_PHOTO.height}
            priority
            sizes="(max-width: 1160px) 100vw, 1160px"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* 3. Ways to reach us — Two Columns */}
        <section
          aria-labelledby="ways-to-reach-heading"
          className="mt-14 sm:mt-16 pt-10 border-t border-border"
        >
          <h2
            id="ways-to-reach-heading"
            className="font-editorial text-2xl sm:text-4xl font-normal tracking-[-0.02em] text-ink"
          >
            Ways to reach us
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <div className="space-y-3 border-t border-border pt-6">
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted">
                Direct desk
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-normal text-ink">
                WhatsApp &amp; Email
              </h3>
              <p className="text-sm font-light text-muted leading-relaxed">
                Fastest path for project quotes, audits, or scheduling a scoping call during business hours.
              </p>
              <div className="pt-2 flex flex-col items-start gap-2 text-sm">
                <a
                  href={buildWhatsAppUrl(
                    'Hello The Tangison Studio, I would like to discuss a project.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline underline-offset-4 hover:text-muted min-h-[36px] inline-flex items-center"
                >
                  WhatsApp: {TANGISON_CONTACT.whatsappDisplay}
                </a>
                <a
                  href={`mailto:${TANGISON_CONTACT.email}`}
                  className="text-ink underline underline-offset-4 hover:text-muted min-h-[36px] inline-flex items-center"
                >
                  {TANGISON_CONTACT.email}
                </a>
              </div>
            </div>

            <div className="space-y-3 border-t border-border pt-6">
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted">
                New engagements
              </p>
              <h3 className="font-editorial text-xl sm:text-2xl font-normal text-ink">
                Written brief
              </h3>
              <p className="text-sm font-light text-muted leading-relaxed">
                Prepare your scope, timeline, or public URL below and send it via WhatsApp or email for a written proposal or site audit.
              </p>
              <div className="pt-2 flex flex-wrap gap-6 text-sm">
                <a
                  href="#brief-form"
                  className="text-ink underline underline-offset-4 hover:text-muted min-h-[36px] inline-flex items-center"
                >
                  Jump to brief form
                </a>
                <Link
                  href="/faq"
                  className="text-ink underline underline-offset-4 hover:text-muted min-h-[36px] inline-flex items-center"
                >
                  Read studio FAQs
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Locations */}
        <section
          aria-labelledby="locations-heading"
          className="mt-14 sm:mt-16 pt-10 border-t border-border"
        >
          <h2
            id="locations-heading"
            className="font-editorial text-2xl sm:text-4xl font-normal tracking-[-0.02em] text-ink"
          >
            Locations
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="border-t border-border pt-5 space-y-2">
              <p className="font-mono text-xs text-muted">NA / KHOMAS</p>
              <h3 className="font-editorial text-xl font-normal text-ink">
                Windhoek West, Namibia
              </h3>
              <p className="text-sm font-light text-muted leading-relaxed">
                Remote-first · Cnr Dr Frans Indongo St &amp; John Meinert St, Windhoek West · PO Box 1662.
              </p>
              <p className="text-xs font-mono text-ink pt-1 tabular-nums">
                22.5609° S, 17.0658° E
              </p>
            </div>

            <div className="border-t border-border pt-5 space-y-2">
              <p className="font-mono text-xs text-muted">HOURS</p>
              <h3 className="font-editorial text-xl font-normal text-ink">
                Studio Schedule
              </h3>
              <p className="text-sm font-light text-muted leading-relaxed">
                {TANGISON_CONTACT.hours}
              </p>
              <p className="text-xs font-light text-muted">
                In-person scoping by confirmed appointment.
              </p>
            </div>

            <div className="border-t border-border pt-5 space-y-2">
              <p className="font-mono text-xs text-muted">ENTITY</p>
              <h3 className="font-editorial text-xl font-normal text-ink">
                Contracting Entity
              </h3>
              <p className="text-sm font-light text-muted leading-relaxed">
                Tangison Technologies CC (CC/2026/10147) · Training collaboration with Oryx Institute.
              </p>
              <p className="text-xs font-mono text-ink pt-1">
                studio.tangison.com
              </p>
            </div>
          </div>
        </section>

        {/* 5. Brief Form */}
        <section id="brief-form" className="mt-16 sm:mt-20 pt-12 border-t border-border scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <ComponentErrorBoundary sectionLabel="project brief form">
                <ContactBriefForm
                  initialProgramSlug={resolved.program}
                  initialTierSlug={resolved.tier}
                />
              </ComponentErrorBoundary>
            </div>

            <div className="lg:col-span-4">
              <div className="p-6 bg-ink text-white space-y-4">
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted-on-ink">
                  Investment guide
                </p>
                <ul className="divide-y divide-white/15 text-sm">
                  {PRICING_TIERS.map((tier) => (
                    <li key={tier.id} className="py-2.5 flex items-baseline justify-between gap-3">
                      <span className="text-muted-on-ink font-light">{tier.name}</span>
                      <span className="font-medium text-white tabular-nums whitespace-nowrap shrink-0">
                        {tier.priceLabel}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
