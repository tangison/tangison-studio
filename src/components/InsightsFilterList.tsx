'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import type { InsightStoryItem } from '@/content/insights';
import { filterInsights, paginateItems } from '@/lib/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { StoryArtwork } from './EditorialArtwork';

interface InsightsFilterListProps {
  stories: InsightStoryItem[];
}

const CATEGORIES = ['All', 'Studio Notes', 'Intelligence'] as const;

export const InsightsFilterList: React.FC<InsightsFilterListProps> = ({ stories }) => {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = filterInsights(stories, category, query);
  const { items: visibleStories, totalPages, currentPage } = paginateItems(filtered, page, 2);

  const handleCategoryChange = (nextCategory: string) => {
    setCategory(nextCategory);
    setPage(1);
  };

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setPage(1);
  };

  return (
    <div className="mt-8 sm:mt-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#d0d0c8]">
        <div role="group" aria-label="Filter insights by category" className="flex flex-wrap gap-2">
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => handleCategoryChange(item)}
                className={`px-4 py-2 min-h-[44px] rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#140700] text-[#f8f8f7]'
                    : 'bg-white border border-[#d0d0c8] text-[#140700] hover:border-[#140700]'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-[#5e5855] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search notes and insights"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search studio notes..."
            className="w-full min-h-[44px] rounded-full border border-[#d0d0c8] bg-white pl-10 pr-4 py-2 text-sm text-[#140700] placeholder:text-[#5e5855] focus:outline-none focus:border-[#140700]"
          />
        </div>
      </div>

      {visibleStories.length === 0 ? (
        <div className="py-16 text-center space-y-4">
          <p className="font-editorial text-2xl text-[#5e5855]">
            No notes match that search or category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
              setPage(1);
            }}
            className="px-5 py-2.5 min-h-[44px] rounded-full border border-[#140700]/25 text-xs font-medium text-[#140700] hover:bg-[#140700] hover:text-white transition-colors cursor-pointer"
          >
            Show all studio notes
          </button>
        </div>
      ) : (
        <>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {visibleStories.map((story) => (
              <Link
                key={story.slug}
                href={`/insights/${story.slug}`}
                className="group text-left flex flex-col focus-visible:outline-2 focus-visible:outline-[#140700]"
              >
                <div className="w-full h-[220px] sm:h-[300px] rounded-[14px] sm:rounded-[16px] overflow-hidden bg-[#d0d0c8]">
                  <StoryArtwork
                    story={story}
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                </div>
                <div className="pt-4 sm:pt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[13px] text-[#5e5855] mb-1.5">
                      {story.kicker} · <time dateTime={story.publishedIso}>{story.dateLabel}</time> ·{' '}
                      {story.readTime}
                    </p>
                    <h2 className="font-editorial text-xl sm:text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#140700] group-hover:opacity-75 transition-opacity">
                      {story.title}
                    </h2>
                    <p className="text-sm text-[#5e5855] mt-2 leading-relaxed line-clamp-2">
                      {story.excerpt}
                    </p>
                  </div>
                  <CollinsArrow
                    direction="up-right"
                    className="w-4 h-4 text-[#5e5855] group-hover:text-[#140700] shrink-0 mt-5"
                  />
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Insights pagination"
              className="mt-12 pt-8 border-t border-[#d0d0c8] flex items-center justify-between gap-4"
            >
              <p className="text-xs text-[#5e5855] tabular-nums">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-2 min-h-[44px] rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] disabled:opacity-40 hover:border-[#140700] cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    aria-current={pageNum === currentPage ? 'page' : undefined}
                    onClick={() => setPage(pageNum)}
                    className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-full text-xs font-medium cursor-pointer ${
                      pageNum === currentPage
                        ? 'bg-[#140700] text-[#f8f8f7]'
                        : 'border border-[#d0d0c8] bg-white text-[#140700] hover:border-[#140700]'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="px-4 py-2 min-h-[44px] rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] disabled:opacity-40 hover:border-[#140700] cursor-pointer disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
};
