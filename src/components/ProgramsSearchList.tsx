'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search } from 'lucide-react';
import type { ProgramItem } from '@/content/programs';
import { filterPrograms } from '@/lib/studioLogic';
import { CollinsArrow } from './CollinsArrow';

interface ProgramsSearchListProps {
  programs: ProgramItem[];
  initialQuery?: string;
}

export const ProgramsSearchList: React.FC<ProgramsSearchListProps> = ({
  programs,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const filtered = filterPrograms(programs, query);

  return (
    <>
      <div className="mt-6 relative w-full md:w-80">
        <Search
          className="w-4 h-4 text-[#5e5855] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          aria-label="Filter capabilities"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter capabilities..."
          className="w-full min-h-[44px] rounded-full border border-[#d0d0c8] bg-white pl-10 pr-4 py-2.5 text-sm text-[#140700] placeholder:text-[#5e5855] focus:outline-none focus:border-[#140700]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-editorial text-2xl text-[#5e5855]">
            No capabilities match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-4 px-5 py-2.5 min-h-[44px] rounded-full border border-[#140700]/25 text-sm font-medium hover:bg-[#140700] hover:border-[#140700] hover:text-white transition-colors cursor-pointer"
          >
            Show all 11 capabilities
          </button>
        </div>
      ) : (
        <ul
          onMouseLeave={() => setHoveredSlug(null)}
          className="mt-10 divide-y divide-[#d0d0c8] border-t border-b border-[#d0d0c8]"
        >
          {filtered.map((program) => {
            const dimmed = hoveredSlug !== null && hoveredSlug !== program.slug;
            return (
              <li key={program.slug}>
                <Link
                  href={`/programs/${program.slug}`}
                  onMouseEnter={() => setHoveredSlug(program.slug)}
                  style={{ opacity: dimmed ? 0.42 : 1 }}
                  className="group w-full py-5 sm:py-6 grid grid-cols-12 items-center gap-2 sm:gap-4 md:gap-6 text-left transition-opacity duration-200"
                >
                  <span className="col-span-2 md:col-span-1 text-[13px] font-medium tabular-nums text-[#5e5855]">
                    {program.index}
                  </span>
                  <div className="hidden md:block md:col-span-2 h-14 rounded-lg overflow-hidden bg-[#eaeaea]">
                    <Image
                      src={program.imageUrl}
                      alt={program.title}
                      width={program.imageWidth}
                      height={program.imageHeight}
                      sizes="160px"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className="col-span-8 md:col-span-4 text-lg sm:text-xl md:text-2xl font-normal text-[#140700] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-2">
                    {program.title}
                  </span>
                  <span className="col-span-11 col-start-3 md:col-span-4 md:col-start-auto order-last md:order-none text-sm text-[#5e5855]">
                    {program.tagline}
                  </span>
                  <span className="col-span-2 md:col-span-1 flex justify-end text-[#5e5855] group-hover:text-[#140700] transition-colors">
                    <CollinsArrow direction="right" className="w-4 h-4" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
};
