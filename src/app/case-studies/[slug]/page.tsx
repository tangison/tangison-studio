import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import { CASE_STUDIES, buildWorkClientJsonLd } from '@/content/cases';
import { ORYX_EDITORIAL_POSTERS, ORYX_EDITORIAL_SHEET_SRC } from '@/content/oryxSocial';
import { ClientLogoMark } from '@/components/ClientLogoMark';
import { CollinsArrow } from '@/components/CollinsArrow';
import { JsonLd } from '@/components/JsonLd';
import {
  getEditorialPlateForSlug,
  getSecondaryEditorialPlate,
} from '@/lib/editorialImagery';
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
  formatMetaDescription,
} from '@/lib/site';
import { getRelatedWorkClients, sortWorkByVisualStrength } from '@/lib/studioLogic';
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

  const plate = getEditorialPlateForSlug(client.slug, client.sector);
  const description = formatMetaDescription(
    study?.summary ??
      `${client.name} (${client.sector}) in ${client.location} by The Tangison Studio.`,
    study
      ? `Built in Windhoek by The Tangison Studio for ${client.location} (${client.sector}).`
      : `Designed, engineered, and deployed in Namibia with mobile performance and direct inquiry flows.`
  );

  return buildPageMetadata({
    title: `${client.name} | Case Studies | The Tangison Studio`,
    description,
    path: `/case-studies/${client.slug}`,
    imageUrl: plate.src,
    imageWidth: plate.width,
    imageHeight: plate.height,
    imageAlt: `${client.name} — ${client.sector} in ${client.location}`,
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
  const primaryPlate = getEditorialPlateForSlug(client.slug, client.sector);
  const fallbackSecondaryPlate = getSecondaryEditorialPlate(client.slug);
  const relatedClients = getRelatedWorkClients(client.slug, orderedClients, 2);

  // Pair primary retouched OG image with real secondary project photos when available
  const extraRealAssets = (client.assets ?? []).slice(1, 3).map((asset, i) => ({
    src: asset.path,
    width: asset.width,
    height: asset.height,
    alt: `${client.name} visual ${i + 2}`,
  }));

  const galleryStrip = [
    {
      src: primaryPlate.src,
      width: primaryPlate.width,
      height: primaryPlate.height,
      alt: `${client.name} — ${primaryPlate.alt}`,
    },
    ...(extraRealAssets.length > 0
      ? extraRealAssets
      : [
          {
            src: fallbackSecondaryPlate.src,
            width: fallbackSecondaryPlate.width,
            height: fallbackSecondaryPlate.height,
            alt: fallbackSecondaryPlate.alt,
          },
        ]),
  ];

  const servicesList = editorialStudy?.services ?? [
    client.sector,
    'Web Architecture',
    'Production Hosting',
  ];

  const outcomesList = editorialStudy?.outcomes ?? [
    { label: 'Production Deployment', value: 'Withheld — reference on file' },
    { label: 'Client Reference', value: 'Withheld — reference on file' },
  ];

  const leadStory =
    editorialStudy?.challenge ??
    `${client.name} needed a clear digital presence built for fast mobile browsing in ${client.location}.`;
  const continuationStory =
    editorialStudy?.transformation ??
    `We engineered a minimalist, responsive platform tailored to ${client.sector.toLowerCase()} inquiries and direct contact.`;

  const pageDescription = formatMetaDescription(
    editorialStudy?.summary ??
      `${client.name} (${client.sector}) in ${client.location} by The Tangison Studio.`,
    editorialStudy
      ? `Built in Windhoek by The Tangison Studio for ${client.location} (${client.sector}).`
      : `Designed, engineered, and deployed in Namibia with mobile performance and direct inquiry flows.`
  );

  const primaryRelated = relatedClients[0];
  const primaryRelatedPlate = primaryRelated
    ? getEditorialPlateForSlug(primaryRelated.slug, primaryRelated.sector)
    : null;
  const secondaryRelated = relatedClients[1];
  const secondaryRelatedPlate = secondaryRelated
    ? getEditorialPlateForSlug(secondaryRelated.slug, secondaryRelated.sector)
    : null;

  return (
    <article className="bg-white text-ink pt-24 pb-20 sm:pt-28 sm:pb-24 md:pt-32 md:pb-28">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: `/case-studies/${client.slug}`,
            name: `${client.name} | Case Studies | The Tangison Studio`,
            description: pageDescription,
            imagePath: primaryPlate.src,
            imageWidth: primaryPlate.width,
            imageHeight: primaryPlate.height,
            includeBreadcrumb: true,
            mainEntity: { '@id': `${SITE_URL}/case-studies/${client.slug}#work` },
            dateModified: editorialStudy?.updatedAt ?? client.capturedAt,
          }),
          buildWorkClientJsonLd(client, editorialStudy),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Case Studies', path: '/case-studies' },
            { name: client.name, path: `/case-studies/${client.slug}` },
          ]),
        ])}
      />

      {/* 1. Centered Editorial Title Header (Collins Match pattern) */}
      <header className="max-w-[1180px] mx-auto px-5 sm:px-8 md:px-12 pb-10 sm:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          <div className="md:col-span-3">
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-2 text-xs font-light text-muted hover:text-ink transition-colors py-1"
            >
              <CollinsArrow direction="left" className="w-3.5 h-3.5" />
              <span>Case Studies</span>
            </Link>
          </div>

          <div className="md:col-span-6 space-y-3">
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-[-0.025em] font-normal text-ink">
              {client.name}
            </h1>
            <p className="text-sm sm:text-base font-light text-muted leading-relaxed max-w-md">
              {editorialStudy?.summary ?? `${client.sector} in ${client.location}.`}
            </p>
          </div>
        </div>
      </header>

      {/* 2. Full-bleed Horizontal Dual-Plate Gallery Strip */}
      <section aria-label={`${client.name} visual showcase`} className="w-full">
        <div className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 md:px-12 pb-2 no-scrollbar">
          {galleryStrip.map((item, idx) => (
            <figure
              key={`${item.src}-${idx}`}
              className={`snap-start shrink-0 overflow-hidden rounded-[16px] bg-surface border border-border ${
                idx === 0
                  ? 'w-[86vw] sm:w-[68vw] lg:w-[62vw] max-w-[920px] aspect-[4/3] sm:aspect-[16/10]'
                  : 'w-[78vw] sm:w-[54vw] lg:w-[46vw] max-w-[680px] aspect-[4/3] sm:aspect-[16/10]'
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                priority={idx === 0}
                loading={idx === 0 ? undefined : 'lazy'}
                sizes={idx === 0 ? '(max-width: 768px) 86vw, 62vw' : '(max-width: 768px) 78vw, 46vw'}
                className="w-full h-full object-cover object-center"
              />
            </figure>
          ))}
        </div>
      </section>

      {/* 3. Two-Column Narrative Block (Metadata + Two-Tone Radley Story) */}
      <section className="max-w-[1060px] mx-auto px-5 sm:px-8 md:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
          <dl className="md:col-span-4 space-y-5 text-sm">
            <div>
              <dt className="text-xs font-light text-muted">Scope</dt>
              <dd className="text-ink font-normal mt-1">{servicesList.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-xs font-light text-muted">Industry</dt>
              <dd className="text-ink font-normal mt-1">{client.sector}</dd>
            </div>
            <div>
              <dt className="text-xs font-light text-muted">Location</dt>
              <dd className="text-ink font-normal mt-1">{client.location}</dd>
            </div>
            {editorialStudy?.year && (
              <div>
                <dt className="text-xs font-light text-muted">Year</dt>
                <dd className="text-ink font-normal mt-1 tabular-nums">{editorialStudy.year}</dd>
              </div>
            )}
            <div className="pt-2">
              <a
                href={client.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4 hover:text-muted transition-colors"
              >
                <span>{client.domain}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </dl>

          <div className="md:col-span-8 space-y-8">
            <p className="font-editorial text-2xl sm:text-3xl md:text-[34px] leading-[1.24] tracking-[-0.02em] font-normal">
              <span className="text-ink">{leadStory} </span>
              <span className="text-muted">{continuationStory}</span>
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-ink text-white text-xs font-medium"
              >
                <span>Start a similar brief</span>
                <CollinsArrow direction="right" className="w-3.5 h-3.5" />
              </Link>
              <a
                href={client.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full border border-border text-xs font-medium text-ink hover:border-ink transition-colors"
              >
                <span>Visit live site</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Minimalist Identity & Outcomes Card */}
      <section className="max-w-[1060px] mx-auto px-5 sm:px-8 md:px-12 pb-16 sm:pb-24">
        <div className="rounded-[20px] bg-surface-soft border border-border p-8 sm:p-14 text-center space-y-8">
          <div className="flex flex-col items-center gap-4 max-w-md mx-auto">
            <ClientLogoMark name={client.name} logo={client.logo} size="lg" decorative />
            <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-ink">
              Deliverables
            </h2>
            <p className="text-sm font-light text-muted leading-relaxed">
              {servicesList.join(' · ')}
            </p>
          </div>

          <div className="pt-8 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-6 text-left max-w-3xl mx-auto">
            {outcomesList.map((outcome) => (
              <div key={outcome.label} className="space-y-1">
                <p className="text-xs font-light text-muted">{outcome.label}</p>
                <p className="text-sm font-normal text-ink">{outcome.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {slug === 'oryx-institute' && (
        <section
          aria-labelledby="oryx-case-posters-heading"
          className="max-w-[1060px] mx-auto px-5 sm:px-8 md:px-12 pt-14 pb-16 border-t border-border"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-muted">Editorial poster series</p>
              <h2
                id="oryx-case-posters-heading"
                className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1.5"
              >
                Oryx Institute campaign set
              </h2>
            </div>
            <a
              href={ORYX_EDITORIAL_SHEET_SRC}
              download="oryx-institute-posters-grid.jpg"
              className="min-h-[44px] px-5 rounded-full bg-ink text-white hover:opacity-88 text-xs font-normal inline-flex items-center justify-center shrink-0"
            >
              Download overview sheet
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
            {ORYX_EDITORIAL_POSTERS.map((poster) => (
              <a
                key={poster.id}
                href={poster.src}
                download={`${poster.id}.jpg`}
                className="group block border border-border bg-white overflow-hidden"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-surface-soft">
                  <img
                    src={poster.src}
                    alt={poster.alt}
                    loading="lazy"
                    className="w-full h-full object-cover block transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4 flex items-baseline justify-between gap-2">
                  <p className="font-editorial text-lg font-normal text-ink">{poster.title}</p>
                  <span className="text-[11px] font-mono text-muted">{poster.index} / 06</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 5. Next / Related Case Studies Stacked Deck (Collins Match pattern) */}
      {primaryRelated && primaryRelatedPlate && (
        <section
          aria-labelledby="related-work-heading"
          className="max-w-[1060px] mx-auto px-5 sm:px-8 md:px-12 pt-8 border-t border-border text-center"
        >
          <p className="text-xs font-light text-muted mt-10">Case Studies</p>
          <h2
            id="related-work-heading"
            className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-2"
          >
            More selected work.
          </h2>

          <div className="relative mt-10 flex items-center justify-center">
            {secondaryRelated && secondaryRelatedPlate && (
              <div
                aria-hidden="true"
                className="hidden sm:block absolute w-[260px] h-[320px] rounded-[16px] overflow-hidden border border-border bg-surface translate-x-10 rotate-3 opacity-80"
              >
                <Image
                  src={secondaryRelatedPlate.src}
                  alt=""
                  width={secondaryRelatedPlate.width}
                  height={secondaryRelatedPlate.height}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            )}

            <Link
              href={`/case-studies/${primaryRelated.slug}`}
              className="group relative z-10 block w-[270px] sm:w-[300px] focus-visible:outline-2 focus-visible:outline-ink"
            >
              <div className="aspect-[4/5] w-full rounded-[16px] overflow-hidden border border-border bg-surface">
                <Image
                  src={primaryRelatedPlate.src}
                  alt={`${primaryRelated.name} — ${primaryRelatedPlate.alt}`}
                  width={primaryRelatedPlate.width}
                  height={primaryRelatedPlate.height}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-[var(--ease-studio)] group-hover:scale-[1.03]"
                />
              </div>
              <p className="font-editorial text-xl font-normal text-ink mt-4">
                {primaryRelated.name}
              </p>
              <p className="text-xs font-light text-muted mt-0.5">
                {primaryRelated.sector}
              </p>
            </Link>
          </div>
        </section>
      )}
    </article>
  );
}
