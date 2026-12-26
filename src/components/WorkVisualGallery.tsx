'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, LayoutGrid, Rows3, Search, X } from 'lucide-react';
import { trackStudioEvent } from '@/lib/analytics';
import {
  getEditorialPlateForSlug,
  getMasonryAspectClass,
} from '@/lib/editorialImagery';
import {
  filterWorkBySector,
  getWorkSectors,
} from '@/lib/studioLogic';
import type { WorkManifestClient } from '@/lib/workManifest';
import { ClientLogoMark } from './ClientLogoMark';

export interface ExtraLiveClient {
  slug: string;
  name: string;
  domain: string;
  sourceUrl: string;
  sector: string;
  location: string;
}

type GalleryViewMode = 'shelf' | 'spines';

type ShelfEntry =
  | { kind: 'manifest'; client: WorkManifestClient; index: number }
  | { kind: 'extra'; extra: ExtraLiveClient; index: number };

const SPINE_WIDTH_PATTERN = [
  'w-full lg:w-[88%]',
  'w-full lg:w-[76%]',
  'w-full lg:w-[94%]',
  'w-full lg:w-[82%]',
  'w-full lg:w-[90%]',
  'w-full lg:w-[72%]',
  'w-full lg:w-[96%]',
  'w-full lg:w-[84%]',
];

const SPINE_HEIGHT_PATTERN = [
  'min-h-[76px] sm:min-h-[86px]',
  'min-h-[62px] sm:min-h-[68px]',
  'min-h-[92px] sm:min-h-[104px]',
  'min-h-[68px] sm:min-h-[76px]',
  'min-h-[82px] sm:min-h-[92px]',
  'min-h-[60px] sm:min-h-[66px]',
];

interface WorkVisualGalleryProps {
  clients: WorkManifestClient[];
  extraClients?: ExtraLiveClient[];
}

export const WorkVisualGallery: React.FC<WorkVisualGalleryProps> = ({
  clients,
  extraClients = [],
}) => {
  const [viewMode, setViewMode] = useState<GalleryViewMode>('shelf');
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [columnCount, setColumnCount] = useState<number>(4);

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth;
      if (width >= 1280) setColumnCount(4);
      else if (width >= 1024) setColumnCount(3);
      else if (width >= 640) setColumnCount(2);
      else setColumnCount(1);
    };
    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  const orderedClients = useMemo(() => {
    const priority = [
      'truly-tours-namibia',
      'smarth2o',
      'c4-restaurant',
      'big-brother-guesthouse',
      'mundesha',
      'weca-offroad',
      'oryx-institute',
      'c4-student-stay',
      'gods-hope-kitchen',
    ];
    const rank = (slug: string) => {
      const idx = priority.indexOf(slug);
      return idx === -1 ? priority.length : idx;
    };
    return [...clients].sort((a, b) => rank(a.slug) - rank(b.slug));
  }, [clients]);

  const sectors = useMemo(() => getWorkSectors(orderedClients), [orderedClients]);

  const visibleClients = useMemo(() => {
    const bySector = filterWorkBySector(orderedClients, selectedSector);
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return bySector;
    return bySector.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.sector.toLowerCase().includes(trimmed) ||
        c.location.toLowerCase().includes(trimmed)
    );
  }, [orderedClients, selectedSector, query]);

  const visibleExtras = useMemo(() => {
    const bySector =
      selectedSector === 'All'
        ? extraClients
        : extraClients.filter((c) => c.sector === selectedSector);
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return bySector;
    return bySector.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.sector.toLowerCase().includes(trimmed) ||
        c.location.toLowerCase().includes(trimmed)
    );
  }, [extraClients, selectedSector, query]);

  const shelfColumns = useMemo(() => {
    const entries: ShelfEntry[] = [
      ...visibleClients.map((client, index) => ({
        kind: 'manifest' as const,
        client,
        index,
      })),
      ...visibleExtras.map((extra, idx) => ({
        kind: 'extra' as const,
        extra,
        index: visibleClients.length + idx,
      })),
    ];
    const buckets: ShelfEntry[][] = Array.from({ length: columnCount }, () => []);
    entries.forEach((entry, idx) => {
      buckets[idx % columnCount].push(entry);
    });
    return buckets;
  }, [visibleClients, visibleExtras, columnCount]);

  const hasActiveFilter = selectedSector !== 'All' || query.trim().length > 0;

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Minimal centered Shelf / Spines / Search control bar */}
      <div className="flex flex-col items-center gap-4">
        <div
          role="toolbar"
          aria-label="Gallery view controls"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-ink border border-white/15"
        >
          <button
            type="button"
            aria-pressed={viewMode === 'shelf'}
            onClick={() => setViewMode('shelf')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              viewMode === 'shelf'
                ? 'bg-white text-ink'
                : 'text-muted-on-ink hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Shelf</span>
          </button>

          <button
            type="button"
            aria-pressed={viewMode === 'spines'}
            onClick={() => setViewMode('spines')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              viewMode === 'spines'
                ? 'bg-white text-ink'
                : 'text-muted-on-ink hover:text-white'
            }`}
          >
            <Rows3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Spines</span>
          </button>

          <button
            type="button"
            aria-label={filtersOpen ? 'Hide search and filters' : 'Search and filter work'}
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((prev) => !prev)}
            className={`inline-flex items-center justify-center w-10 h-10 min-h-[40px] min-w-[40px] rounded-full transition-colors cursor-pointer ${
              filtersOpen || hasActiveFilter
                ? 'bg-white text-ink'
                : 'text-muted-on-ink hover:text-white'
            }`}
          >
            {filtersOpen ? (
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {(filtersOpen || hasActiveFilter) && (
          <div className="w-full max-w-3xl pt-2 pb-4 border-b border-white/15 space-y-4">
            <div className="relative max-w-md mx-auto">
              <Search
                className="w-3.5 h-3.5 text-muted-on-ink absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects..."
                aria-label="Search case studies"
                className="w-full pl-10 pr-4 py-2.5 min-h-[44px] rounded-full bg-transparent border border-white/20 text-sm text-white placeholder:text-muted-on-ink focus:outline-none focus:border-white"
              />
            </div>

            <div
              role="group"
              aria-label="Filter client work by sector"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {sectors.map((sector) => {
                const active = selectedSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedSector(sector)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                      active
                        ? 'bg-white text-ink border-white'
                        : 'bg-transparent text-muted-on-ink border-white/20 hover:border-white hover:text-white'
                    }`}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {visibleClients.length === 0 && visibleExtras.length === 0 ? (
        <div className="py-20 text-center border-t border-b border-white/15">
          <p className="font-editorial text-2xl text-white">
            No matching projects.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedSector('All');
              setQuery('');
            }}
            className="mt-5 px-5 py-2.5 min-h-[44px] rounded-full bg-white text-ink text-xs font-medium hover:opacity-88 transition-opacity cursor-pointer"
          >
            Reset view
          </button>
        </div>
      ) : viewMode === 'shelf' ? (
        /* Gallery-first minimalist masonry shelf (row-first distribution) */
        <div
          data-testid="work-masonry-grid"
          className="flex flex-col sm:flex-row items-stretch gap-5"
        >
          {shelfColumns.map((column, colIdx) => (
            <div key={`shelf-col-${colIdx}`} className="flex-1 min-w-0 flex flex-col gap-7">
              {column.map((entry) => {
                if (entry.kind === 'manifest') {
                  const { client, index } = entry;
                  const plate = getEditorialPlateForSlug(client.slug, client.sector);
                  const aspectClass = getMasonryAspectClass(client.slug, index);
                  const isAboveFold = index < 8;

                  return (
                    <Link
                      key={client.slug}
                      href={`/case-studies/${client.slug}`}
                      data-case-card={client.slug}
                      onClick={() =>
                        trackStudioEvent('case_view', { slug: client.slug, source: 'index' })
                      }
                      className="group block focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <div className={`relative w-full ${aspectClass} overflow-hidden rounded-[12px] bg-ink border border-white/10`}>
                        <Image
                          src={plate.src}
                          alt={`${client.name} — ${plate.alt}`}
                          width={plate.width}
                          height={plate.height}
                          priority={isAboveFold}
                          loading={isAboveFold ? undefined : 'lazy'}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                          className="w-full h-full object-cover object-center transition-transform duration-700 ease-[var(--ease-studio)] group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="pt-2.5 px-0.5 flex items-baseline justify-between gap-3">
                        <h2 className="text-sm font-light text-white group-hover:text-white/80 transition-colors truncate">
                          {client.name}
                        </h2>
                        <span className="text-xs font-light text-muted-on-ink shrink-0 truncate max-w-[44%]">
                          {client.sector}
                        </span>
                      </div>
                    </Link>
                  );
                }

                const { extra, index } = entry;
                const plate = getEditorialPlateForSlug(extra.slug, extra.sector);
                const aspectClass = getMasonryAspectClass(extra.slug, index);

                return (
                  <a
                    key={extra.slug}
                    href={extra.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-case-card={extra.slug}
                    className="group block focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <div className={`relative w-full ${aspectClass} overflow-hidden rounded-[12px] bg-ink border border-white/10`}>
                      <Image
                        src={plate.src}
                        alt={`${extra.name} — ${plate.alt}`}
                        width={plate.width}
                        height={plate.height}
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-[var(--ease-studio)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="pt-2.5 px-0.5 flex items-baseline justify-between gap-3">
                      <h2 className="text-sm font-light text-white group-hover:text-white/80 transition-colors truncate inline-flex items-center gap-1.5">
                        <span>{extra.name}</span>
                        <ExternalLink className="w-3 h-3 text-muted-on-ink shrink-0" aria-hidden="true" />
                      </h2>
                      <span className="text-xs font-light text-muted-on-ink shrink-0 truncate max-w-[44%]">
                        {extra.sector}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        /* Editorial book-spines stack inspired by Collins Spines view */
        <div
          data-testid="work-spines-stack"
          className="flex flex-col items-center gap-2.5"
        >
          {visibleClients.map((client, idx) => {
            const plate = getEditorialPlateForSlug(client.slug, client.sector);
            const widthClass = SPINE_WIDTH_PATTERN[idx % SPINE_WIDTH_PATTERN.length];
            const heightClass = SPINE_HEIGHT_PATTERN[idx % SPINE_HEIGHT_PATTERN.length];

            return (
              <Link
                key={`spine-${client.slug}`}
                href={`/case-studies/${client.slug}`}
                onClick={() =>
                  trackStudioEvent('case_view', { slug: client.slug, source: 'index' })
                }
                className={`group ${widthClass} ${heightClass} relative overflow-hidden rounded-[8px] border border-white/15 bg-ink hover:bg-white text-white hover:text-ink transition-colors duration-300 ease-[var(--ease-studio)] flex items-center justify-between gap-4 px-5 sm:px-7`}
              >
                <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-4">
                  <h2 className="font-editorial text-xl sm:text-2xl font-normal truncate">
                    {client.name}
                  </h2>
                  <span className="text-xs font-light text-muted-on-ink group-hover:text-muted truncate">
                    {client.sector}
                  </span>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="hidden sm:block w-24 h-12 rounded-[4px] overflow-hidden border border-white/10">
                    <Image
                      src={plate.src}
                      alt=""
                      aria-hidden="true"
                      width={plate.width}
                      height={plate.height}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <ClientLogoMark
                    name={client.name}
                    logo={client.logo}
                    size="sm"
                    grayscaleOnRest
                    decorative
                  />
                </div>
              </Link>
            );
          })}

          {visibleExtras.map((extra, idx) => {
            const widthClass = SPINE_WIDTH_PATTERN[(visibleClients.length + idx) % SPINE_WIDTH_PATTERN.length];
            const heightClass = SPINE_HEIGHT_PATTERN[(visibleClients.length + idx) % SPINE_HEIGHT_PATTERN.length];

            return (
              <a
                key={`spine-${extra.slug}`}
                href={extra.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`group ${widthClass} ${heightClass} relative overflow-hidden rounded-[8px] border border-white/15 bg-ink hover:bg-white text-white hover:text-ink transition-colors duration-300 ease-[var(--ease-studio)] flex items-center justify-between gap-4 px-5 sm:px-7`}
              >
                <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-4">
                  <h2 className="font-editorial text-xl sm:text-2xl font-normal truncate">
                    {extra.name}
                  </h2>
                  <span className="text-xs font-light text-muted-on-ink group-hover:text-muted truncate">
                    {extra.sector}
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-on-ink group-hover:text-ink shrink-0" aria-hidden="true" />
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};
