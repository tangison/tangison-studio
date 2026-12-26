'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import type { InsightStoryItem } from '@/content/insights';
import { filterInsights } from '@/lib/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { StoryArtwork } from './EditorialArtwork';

interface InsightsFilterListProps {
  stories: InsightStoryItem[];
}

const CATEGORIES = ['All', 'Studio Notes', 'Intelligence'] as const;

export const InsightsFilterList: React.FC<InsightsFilterListProps> = ({ stories }) => {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = filterInsights(stories, category, query);

  return (
    <div className="mt-10 sm:mt-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-border">
        <div role="group" aria-label="Filter insights by category" className="flex flex-wrap gap-2">
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item)}
                className={`px-4 py-2 min-h-[44px] rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-ink text-white'
                    : 'bg-surface text-ink border border-border hover:border-ink'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search notes and insights"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search insights..."
            className="w-full min-h-[44px] rounded-full border border-border bg-surface-soft pl-10 pr-4 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-ink"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center space-y-4 border-b border-border">
          <p className="font-editorial text-2xl text-muted">
            No notes match that search or category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="px-5 py-2.5 min-h-[44px] rounded-full border border-border text-xs font-medium text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer"
          >
            Show all insights
          </button>
        </div>
      ) : (
        <div className="divide-y divide-border border-b border-border">
          {filtered.map((story, idx) => (
            <article key={story.slug} className="py-12 sm:py-16">
              <Link
                href={`/insights/${story.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center text-left focus-visible:outline-2 focus-visible:outline-ink"
              >
                <div className="lg:col-span-7 w-full aspect-[16/10] overflow-hidden bg-surface border border-border">
                  <StoryArtwork
                    story={story}
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="group-hover:scale-[1.02] transition-transform duration-700 ease-[var(--ease-studio)]"
                  />
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                  <p className="text-xs font-mono uppercase tracking-[0.1em] text-muted">
                    {story.kicker} · <time dateTime={story.publishedIso}>{story.dateLabel}</time> · {story.readTime}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl leading-[1.08] tracking-[-0.02em] font-normal text-ink group-hover:opacity-75 transition-opacity">
                    {story.title}
                  </h2>
                  <p className="text-sm sm:text-base font-light text-muted leading-relaxed">
                    {story.excerpt}
                  </p>
                  <div className="pt-2 inline-flex items-center gap-2 text-sm font-medium text-ink">
                    <span className="underline underline-offset-4 decoration-border group-hover:decoration-ink transition-colors">
                      Read note
                    </span>
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
