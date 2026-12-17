import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink, MapPin } from 'lucide-react';
import { CASE_STUDIES, buildWorkClientJsonLd } from '@/content/cases';
import { BrowserFrame } from '@/components/BrowserFrame';
import { ClientLogoMark } from '@/components/ClientLogoMark';
import { CollinsArrow } from '@/components/CollinsArrow';
import { JsonLd } from '@/components/JsonLd';
import { WorkAssetGalleryLightbox } from '@/components/WorkAssetGalleryLightbox';
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
  formatMetaDescription,
} from '@/lib/site';
import { getRelatedWorkClients, getWorkHeroMedia, sortWorkByVisualStrength } from '@/lib/studioLogic';
import { readWorkManifest } from '@/lib/workManifest';

export function generateStaticParams() {
  const manifest = readWorkManifest();
  return manifest.clients.map((client) => ({ slug: client.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const manifest = readWorkManifest();
  const client = manifest.clients.find((c) => c.slug === slug);
  const study = CASE_STUDIES.find((c) => c.slug === slug);

  if (!client) {
    return buildPageMetadata({
      title: 'Case Study Not Found | The Tangison Studio',
      description: 'Requested client project was not found on The Tangison Studio.',
      path: `/case-studies/${slug}`,
      noindex: true,
    });
  }

  const rasterHero =
    client.assets.find((a) => !a.path.endsWith('.svg')) ?? client.captures.fold;
  const description = formatMetaDescription(
    study?.summary ??
      `${client.name} (${client.sector}) live website build in ${client.location} by The Tangison Studio.`,
    study
      ? `Built in Windhoek by The Tangison Studio for ${client.location} (${client.sector}).`
      : `Designed, engineered, and deployed in Namibia with mobile performance and direct inquiry flows.`
  );

  return buildPageMetadata({
    title: `${client.name} | Our Work | The Tangison Studio`,
    description,
    path: `/case-studies/${client.slug}`,
    imageUrl: rasterHero?.path,
    imageWidth: rasterHero?.width,
    imageHeight: rasterHero?.height,
    imageAlt: `${client.name} live website in ${client.location} — ${client.sector}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const manifest = readWorkManifest();
  const orderedClients = sortWorkByVisualStrength(manifest.clients);
  const client = orderedClients.find((c) => c.slug === slug);

  if (!client) {
    notFound();
  }

  const editorialStudy = CASE_STUDIES.find((c) => c.slug === slug);
  const heroMedia = getWorkHeroMedia(client);
  const fullCapture = client.captures.full ?? client.captures.fold;
  const relatedClients = getRelatedWorkClients(client.slug, orderedClients, 3);
  const rasterHero =
    client.assets.find((a) => !a.path.endsWith('.svg')) ?? client.captures.fold;

  const galleryAssets =
    client.assets.length >= 2
      ? client.assets
      : [
          ...client.assets,
          ...(client.captures.fold
            ? [
                {
                  path: client.captures.fold.path,
                  width: client.captures.fold.width,
                  height: client.captures.fold.height,
                  role: 'section' as const,
                  below800: false,
                },
              ]
            : []),
        ];

  const servicesList = editorialStudy?.services ?? [
    client.sector,
    'Custom Web Architecture',
    'Production Hosting',
  ];

  const outcomesList = editorialStudy?.outcomes ?? [
    { label: 'Production Deployment', value: 'Withheld — reference on file' },
    { label: 'Client Reference', value: 'Withheld — reference on file' },
  ];

  const pageDescription = formatMetaDescription(
    editorialStudy?.summary ??
      `${client.name} (${client.sector}) live website build in ${client.location} by The Tangison Studio.`,
    editorialStudy
      ? `Built in Windhoek by The Tangison Studio for ${client.location} (${client.sector}).`
      : `Designed, engineered, and deployed in Namibia with mobile performance and direct inquiry flows.`
  );

  return (
    <article className="bg-[#140700] text-[#f8f8f7] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-32 md:pb-24 px-4 sm:px-6 md:px-12">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: `/case-studies/${client.slug}`,
            name: `${client.name} | Our Work | The Tangison Studio`,
            description: pageDescription,
            imagePath: rasterHero?.path,
            imageWidth: rasterHero?.width,
            imageHeight: rasterHero?.height,
            includeBreadcrumb: true,
            mainEntity: { '@id': `${SITE_URL}/case-studies/${client.slug}#work` },
            dateModified: editorialStudy?.updatedAt ?? client.capturedAt,
          }),
          buildWorkClientJsonLd(client, editorialStudy),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Our Work', path: '/case-studies' },
            { name: client.name, path: `/case-studies/${client.slug}` },
          ]),
        ])}
      />

      <div className="max-w-[1180px] mx-auto space-y-12 sm:space-y-16">
        {/* Navigation + 1. Full-width Hero Asset with Logo Overlay */}
        <header className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="text-xs text-[#f8f8f7]/70 flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-white underline underline-offset-4">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/case-studies" className="hover:text-white underline underline-offset-4">
                Our Work
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-white font-medium">
                {client.name}
              </span>
            </nav>

            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-2 text-xs font-medium text-[#f8f8f7]/80 hover:text-white transition-colors py-2 min-h-[44px]"
            >
              <CollinsArrow direction="left" className="w-3.5 h-3.5" />
              <span>All Client Work</span>
            </Link>
          </div>

          <div className="relative aspect-[16/9] sm:aspect-[16/8] w-full rounded-[18px] overflow-hidden border border-white/12 bg-[#1a130e]">
            {heroMedia ? (
              <Image
                src={heroMedia.path}
                alt={`Home page of ${client.name}, ${client.location}`}
                width={heroMedia.width}
                height={heroMedia.height}
                priority
                sizes="(max-width: 768px) 100vw, 1180px"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full" style={{ backgroundColor: client.accentHex }} />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/40 to-black/15"
            />

            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 md:p-10 flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div className="space-y-3 max-w-2xl">
                <ClientLogoMark name={client.name} logo={client.logo} size="lg" decorative />
                <div>
                  <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.03] tracking-[-0.03em] font-medium text-white">
                    {client.name}
                  </h1>
                  <p className="text-sm sm:text-base text-white/85 mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>{client.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      {client.location}
                    </span>
                  </p>
                </div>
              </div>

              <a
                href={client.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="collins-btn shrink-0 inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-white text-[#140700] text-xs font-medium hover:bg-[#0f766e] hover:text-white self-start md:self-auto"
              >
                <span>Visit live site</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        {/* 2. Interactive Scrollable BrowserFrame */}
        {fullCapture && (
          <section aria-labelledby="live-preview-heading" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="live-preview-heading"
                className="font-editorial text-2xl sm:text-3xl font-medium text-white"
              >
                Live site walkthrough
              </h2>
              <span className="text-xs text-[#f8f8f7]/70 tabular-nums">
                Captured {client.capturedAt}
              </span>
            </div>

            <BrowserFrame
              clientName={client.name}
              domain={client.domain}
              liveUrl={client.sourceUrl}
              desktopCapture={fullCapture}
              mobileCapture={client.captures.mobileFull ?? null}
              accentHex={client.accentHex}
            />
          </section>
        )}

        {/* 3. Harvested Client Asset Gallery + Lightbox */}
        {galleryAssets.length > 0 && (
          <section aria-labelledby="asset-gallery-heading" className="space-y-4">
            <h2
              id="asset-gallery-heading"
              className="font-editorial text-2xl sm:text-3xl font-medium text-white"
            >
              Production visuals
            </h2>
            <WorkAssetGalleryLightbox clientName={client.name} assets={galleryAssets} />
          </section>
        )}

        {/* 4. Short Facts + Outcomes ("Withheld — reference on file") */}
        <section
          aria-labelledby="project-facts-heading"
          className="rounded-2xl border border-white/12 bg-[#1a130e] p-6 sm:p-8 space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2
                id="project-facts-heading"
                className="font-editorial text-2xl sm:text-3xl font-medium text-white"
              >
                Project facts
              </h2>

              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/60">Client</dt>
                  <dd className="text-white font-medium mt-1">
                    {editorialStudy?.client ?? client.name}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/60">Location</dt>
                  <dd className="text-white/90 mt-1">{client.location}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/60">
                    Services delivered
                  </dt>
                  <dd className="text-white/90 mt-1">{servicesList.join(' · ')}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.12em] text-white/60">Live URL</dt>
                  <dd className="mt-1">
                    <a
                      href={client.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#5eead4] hover:text-white underline underline-offset-4"
                    >
                      <span>{client.domain}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {editorialStudy && (
                <div className="space-y-4">
                  <p className="text-base sm:text-lg text-white/95 leading-relaxed">
                    {editorialStudy.summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.12em] text-white/60 mb-1.5">
                        Challenge
                      </h3>
                      <p className="text-sm text-white/80 leading-relaxed">
                        {editorialStudy.challenge}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xs uppercase tracking-[0.12em] text-white/60 mb-1.5">
                        Solution
                      </h3>
                      <p className="text-sm text-white/80 leading-relaxed">
                        {editorialStudy.transformation}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-5 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {outcomesList.map((outcome) => (
                  <div key={outcome.label}>
                    <p className="text-sm font-medium text-white">{outcome.value}</p>
                    <p className="text-xs text-white/65 mt-1">{outcome.label}</p>
                  </div>
                ))}
              </div>

              {client.notes.length > 0 && (
                <div className="pt-4 border-t border-white/10 text-xs text-white/60 space-y-1">
                  {client.notes.map((note) => (
                    <p key={note}>Note: {note}</p>
                  ))}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="collins-btn px-6 py-3 min-h-[44px] inline-flex items-center rounded-full bg-[#f8f8f7] text-[#140700] text-xs font-medium hover:bg-[#0f766e] hover:text-white"
                >
                  Start a similar project
                </Link>
                <a
                  href={client.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full border border-white/25 text-xs font-medium text-white hover:bg-white hover:text-[#140700] transition-colors"
                >
                  <span>Visit {client.domain}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Related Case Studies as Visual Image Tiles */}
        <section aria-labelledby="related-work-heading" className="pt-4 border-t border-white/12 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="related-work-heading"
              className="font-editorial text-2xl sm:text-3xl font-medium text-white"
            >
              Related client work
            </h2>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white min-h-[44px]"
            >
              <span>All {manifest.totalClients} builds</span>
              <CollinsArrow direction="right" className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {relatedClients.map((related) => {
              const relMedia = getWorkHeroMedia(related);
              return (
                <Link
                  key={related.slug}
                  href={`/case-studies/${related.slug}`}
                  className="group relative aspect-[4/3] rounded-[16px] overflow-hidden bg-[#1a130e] border border-white/12 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-white"
                >
                  {relMedia ? (
                    <Image
                      src={relMedia.path}
                      alt={`Home page of ${related.name}, ${related.location}`}
                      width={relMedia.width}
                      height={relMedia.height}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 370px"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div
                      className="w-full h-full"
                      style={{ backgroundColor: related.accentHex }}
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                    <div className="min-w-0 space-y-1.5">
                      <ClientLogoMark name={related.name} logo={related.logo} size="sm" decorative />
                      <h3 className="font-editorial text-base sm:text-lg font-medium text-white truncate">
                        {related.name}
                      </h3>
                      <p className="text-xs text-white/80 truncate">{related.sector}</p>
                    </div>
                    <CollinsArrow direction="up-right" className="w-4 h-4 text-white shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </article>
  );
}
