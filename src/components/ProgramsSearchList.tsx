'use client';

import React, { useState } from 'react';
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
      <div className="mt-8 relative w-full sm:w-80">
        <Search
          className="w-4 h-4 text-muted-on-ink absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="search"
          aria-label="Filter solutions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter solutions..."
          className="w-full min-h-[44px] rounded-full border border-white/20 bg-ink pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-muted-on-ink focus:outline-none focus:border-white"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center border-t border-b border-white/15 mt-10">
          <p className="font-editorial text-2xl text-muted-on-ink">
            No solutions match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-5 px-6 py-2.5 min-h-[44px] rounded-full border border-white/30 text-sm font-medium text-white hover:bg-white hover:text-ink transition-colors cursor-pointer"
          >
            Show all 11 solutions
          </button>
        </div>
      ) : (
        <ul
          onMouseLeave={() => setHoveredSlug(null)}
          className="mt-10 divide-y divide-white/15 border-t border-b border-white/15"
        >
          {filtered.map((program) => {
            const dimmed = hoveredSlug !== null && hoveredSlug !== program.slug;
            return (
              <li key={program.slug}>
                <Link
                  href={`/programs/${program.slug}`}
                  onMouseEnter={() => setHoveredSlug(program.slug)}
                  style={{ opacity: dimmed ? 0.45 : 1 }}
                  className="group w-full py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 items-baseline gap-2 md:gap-6 text-left transition-opacity duration-300 ease-[var(--ease-studio)]"
                >
                  <span className="md:col-span-4 font-editorial text-2xl sm:text-[28px] font-normal text-white leading-tight transition-transform duration-300 ease-[var(--ease-studio)] [@media(hover:hover)_and_(pointer:fine)]:md:group-hover:translate-x-1.5">
                    {program.title}
                  </span>
                  <span className="md:col-span-6 text-sm sm:text-base font-light text-muted-on-ink leading-snug">
                    {program.tagline}
                  </span>
                  <span className="md:col-span-2 inline-flex items-center md:justify-end gap-2 text-sm font-light text-white mt-2 md:mt-0 whitespace-nowrap">
                    <span className="underline underline-offset-4 decoration-white/35 group-hover:decoration-white transition-colors">
                      Learn more
                    </span>
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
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
