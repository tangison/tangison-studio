import React from 'react';
import Link from 'next/link';
import { Clock, Compass, Mail, MapPin, MessageCircle } from 'lucide-react';
import { ComponentErrorBoundary } from '@/components/ComponentErrorBoundary';
import { ContactBriefForm } from '@/components/ContactBriefForm';
import { JsonLd } from '@/components/JsonLd';
import {
  PRICING_TIERS,
  TANGISON_CONTACT,
  buildBreadcrumbJsonLd,
  buildLocalBusinessJsonLd,
  buildPageMetadata,
  buildWebPageJsonLd,
} from '@/lib/site';
import { buildWhatsAppUrl } from '@/lib/studioLogic';

export const metadata = buildPageMetadata({
  title: 'Contact & Start a Project | The Tangison Studio',
  description:
    'Scope a brand system, software platform, AI workflow, or free site audit in Windhoek West. Starting tiers from N$ 2,200.',
  path: '/contact',
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ program?: string; tier?: string }>;
}) {
  const resolved = await searchParams;

  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildWebPageJsonLd({
          path: '/contact',
          type: 'ContactPage',
          name: 'Contact & Start a Project | The Tangison Studio',
          description:
            'Scope a brand system, software platform, AI workflow, or free site audit in Windhoek West. Starting tiers from N$ 2,200.',
          dateModified: '2026-12-10',
        })}
      />
      <JsonLd data={buildLocalBusinessJsonLd()} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />

      <div className="max-w-[1160px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium">
            Contact
          </span>
        </nav>

        <div className="pb-10 border-b border-[#d0d0c8] max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
            Windhoek web and brand desk
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium mt-2">
            Start a scoped project brief.
          </h1>
          <p className="text-base sm:text-lg text-[#5e5855] mt-4 leading-relaxed">
            Direct work with principals in Windhoek West. Published planning brackets run from{' '}
            <strong className="text-[#140700] font-medium">{PRICING_TIERS[0].priceLabel}</strong>{' '}
            to{' '}
            <strong className="text-[#140700] font-medium">
              {PRICING_TIERS[PRICING_TIERS.length - 1].priceLabel}
            </strong>
            .
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8">
            <ComponentErrorBoundary sectionLabel="project brief form">
              <ContactBriefForm
                initialProgramSlug={resolved.program}
                initialTierSlug={resolved.tier}
              />
            </ComponentErrorBoundary>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-[#e3e3dc] space-y-5">
              <h2 className="font-editorial text-xl font-medium text-[#140700]">
                Direct channels
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#0f766e] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#140700]">WhatsApp desk</p>
                    <a
                      href={buildWhatsAppUrl(
                        'Hello The Tangison Studio, I would like to discuss a project.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0f766e] underline underline-offset-4 hover:text-[#115e59]"
                    >
                      {TANGISON_CONTACT.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0f766e] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#140700]">Email</p>
                    <a
                      href={`mailto:${TANGISON_CONTACT.email}`}
                      className="text-[#0f766e] underline underline-offset-4 hover:text-[#115e59]"
                    >
                      {TANGISON_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0f766e] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#140700]">Studio location</p>
                    <p className="text-[#5e5855]">{TANGISON_CONTACT.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0f766e] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[#140700]">Studio hours</p>
                    <p className="text-[#5e5855]">{TANGISON_CONTACT.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#e3e3dc] space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Windhoek West directions</span>
              </div>
              <p className="text-sm text-[#5e5855] leading-relaxed">
                Five minutes west of Independence Avenue near Beethoven Street and Brahms Street, adjacent to Oryx Institute workshops. Reference coordinates: <span className="font-medium text-[#140700] tabular-nums">22.5609° S, 17.0658° E</span>.
              </p>
              <p className="text-xs text-[#5e5855]">
                In-person scoping sessions run by confirmed WhatsApp or email appointment Monday through Friday.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#140700] text-[#f8f8f7] space-y-3">
              <p className="text-xs uppercase tracking-[0.12em] text-[#f8f8f7]/70">
                Investment guide
              </p>
              <ul className="space-y-2.5 text-sm">
                {PRICING_TIERS.map((tier) => (
                  <li key={tier.id} className="flex items-baseline justify-between gap-3">
                    <span className="text-[#f8f8f7]/80">{tier.name}</span>
                    <span className="font-medium text-white tabular-nums whitespace-nowrap shrink-0">
                      {tier.priceLabel}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/pricing"
                  className="text-xs font-medium text-[#f8f8f7] underline underline-offset-4 hover:opacity-80"
                >
                  Compare all pricing tiers
                </Link>
                <Link
                  href="/faq"
                  className="text-xs font-medium text-[#f8f8f7]/80 underline underline-offset-4 hover:text-white"
                >
                  Read studio FAQs
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
