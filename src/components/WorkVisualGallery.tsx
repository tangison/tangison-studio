'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { trackStudioEvent } from '@/lib/analytics';
import {
  filterWorkBySector,
  getWorkHeroMedia,
  getWorkSectors,
  isLargeBentoTile,
} from '@/lib/studioLogic';
import type { WorkManifestClient } from '@/lib/workManifest';
import { ClientLogoMark } from './ClientLogoMark';
import { CollinsArrow } from './CollinsArrow';

interface WorkVisualGalleryProps {
  clients: WorkManifestClient[];
}

export const WorkVisualGallery: React.FC<WorkVisualGalleryProps> = ({ clients }) => {
  const [selectedSector, setSelectedSector] = useState<string>('All');

  const sectors = useMemo(() => getWorkSectors(clients), [clients]);
  const visibleClients = useMemo(
    () => filterWorkBySector(clients, selectedSector),
    [clients, selectedSector]
  );

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Live Client Logo Strip: grayscale at rest, full colour on hover/focus */}
      <section aria-label="Verified live client logos" className="pt-6 sm:pt-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#f8f8f7]/70">
            {clients.length} verified live client sites
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {clients.map((client) => {
            const tileContent = (
              <>
                <ClientLogoMark
                  name={client.name}
                  logo={client.logo}
                  size="sm"
                  grayscaleOnRest
                  decorative
                />
                <span className="sr-only">
                  {client.featured
                    ? `${client.name} case study`
                    : `${client.name} live website`}
                </span>
              </>
            );

            if (client.featured) {
              return (
                <Link
                  key={`strip-${client.slug}`}
                  href={`/case-studies/${client.slug}`}
                  title={`${client.name} — View case study`}
                  onClick={() =>
                    trackStudioEvent('case_view', {
                      slug: client.slug,
                      source: 'logo_strip',
                    })
                  }
                  className="group inline-flex items-center rounded-xl p-1 min-h-[44px] focus-visible:outline-2 focus-visible:outline-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {tileContent}
                </Link>
              );
            }

            return (
              <a
                key={`strip-${client.slug}`}
                href={client.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`${client.name} (${client.domain})`}
                className="group inline-flex items-center gap-1 rounded-xl p-1 min-h-[44px] focus-visible:outline-2 focus-visible:outline-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                {tileContent}
              </a>
            );
          })}
        </div>
      </section>

      {/* Compact Sector Filters */}
      <div className="flex flex-col gap-3">
        <div
          role="group"
          aria-label="Filter client work by sector"
          className="flex flex-wrap items-center gap-2"
        >
          {sectors.map((sector) => {
            const active = selectedSector === sector;
            return (
              <button
                key={sector}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSector(sector)}
                className={`px-3.5 py-2 min-h-[44px] rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#f8f8f7] text-[#140700] border-[#f8f8f7]'
                    : 'bg-transparent text-[#f8f8f7]/80 border-white/15 hover:border-white/40 hover:text-white'
                }`}
              >
                {sector}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Visual Bento Grid */}
      {visibleClients.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-white/12 bg-[#1a130e]">
          <p className="font-editorial text-2xl text-white">
            No client projects match &ldquo;{selectedSector}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSelectedSector('All')}
            className="mt-4 px-5 py-2.5 min-h-[44px] rounded-full bg-white text-[#140700] text-xs font-medium hover:bg-[#0f766e] hover:text-white transition-colors cursor-pointer"
          >
            Show all {clients.length} client works
          </button>
        </div>
      ) : (
        <div
          data-testid="work-bento-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 grid-flow-dense"
        >
          {visibleClients.map((client, idx) => {
            const isLarge = isLargeBentoTile(idx, selectedSector);
            const media = getWorkHeroMedia(client);
            const isFirstRow = idx < 3;

            return (
              <Link
                key={client.slug}
                href={`/case-studies/${client.slug}`}
                data-case-card={client.slug}
                data-bento-size={isLarge ? 'large' : 'standard'}
                onClick={() =>
                  trackStudioEvent('case_view', { slug: client.slug, source: 'index' })
                }
                className={`group relative overflow-hidden rounded-[16px] bg-[#1a130e] border border-white/12 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline-2 focus-visible:outline-white ${
                  isLarge
                    ? 'md:col-span-2 lg:col-span-2 aspect-[16/10]'
                    : 'col-span-1 aspect-[4/3]'
                }`}
              >
                {media ? (
                  <Image
                    src={media.path}
                    alt={`Home page of ${client.name}, ${client.location}`}
                    width={media.width}
                    height={media.height}
                    priority={isFirstRow}
                    loading={isFirstRow ? undefined : 'lazy'}
                    sizes={
                      isLarge
                        ? '(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 570px'
                        : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 285px'
                    }
                    className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ backgroundColor: client.accentHex }}
                  >
                    <ClientLogoMark
                      name={client.name}
                      logo={client.logo}
                      size="lg"
                      decorative
                    />
                  </div>
                )}

                {/* Bottom contrast scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/45 to-black/10"
                />

                {/* Hover / focus / touch reveal pill */}
                <div className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#140700]/80 border border-white/20 text-[11px] font-medium text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100 transition-opacity duration-200">
                  <span>View case study</span>
                  <CollinsArrow direction="up-right" className="w-3 h-3" />
                </div>

                {/* Bottom identity lockup: logo + name + 1 line sector */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                  <div className="min-w-0 space-y-2">
                    <ClientLogoMark
                      name={client.name}
                      logo={client.logo}
                      size="sm"
                      decorative
                    />
                    <div className="min-w-0">
                      <h2
                        className={`font-editorial font-medium text-white leading-tight truncate ${
                          isLarge ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                        }`}
                      >
                        {client.name}
                      </h2>
                      <p className="text-xs text-white/80 truncate mt-0.5">
                        {client.sector}
                      </p>
                    </div>
                  </div>

                  {!client.featured && (
                    <ExternalLink
                      className="w-3.5 h-3.5 text-white/60 shrink-0 hidden"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
