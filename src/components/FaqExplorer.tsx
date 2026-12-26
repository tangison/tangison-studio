'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import type { FaqEntry } from '@/lib/site';
import { filterFaqs } from '@/lib/studioLogic';
import { FaqAccordion } from './FaqAccordion';

interface FaqExplorerProps {
  faqs: FaqEntry[];
}

const FAQ_CATEGORIES = [
  'All',
  'Pricing & Billing',
  'Timelines & Process',
  'Technical & Security',
  'Policies & Joint Venture',
] as const;

export const FaqExplorer: React.FC<FaqExplorerProps> = ({ faqs }) => {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filtered = filterFaqs(faqs, category, query);

  return (
    <div className="mt-8 sm:mt-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-border">
        <div role="group" aria-label="Filter questions by topic" className="flex flex-wrap gap-2">
          {FAQ_CATEGORIES.map((item) => {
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
                    : 'bg-white border border-border text-ink hover:border-ink'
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
            aria-label="Search frequently asked questions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pricing, timelines, ownership..."
            className="w-full min-h-[44px] rounded-full border border-border bg-white pl-10 pr-4 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-ink"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center space-y-4">
          <p className="font-editorial text-2xl text-muted">
            No questions match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="px-5 py-2.5 min-h-[44px] rounded-full border border-ink/25 text-xs font-medium text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer"
          >
            Reset FAQ filters
          </button>
        </div>
      ) : (
        <FaqAccordion items={filtered} defaultOpenId={filtered[0]?.id} />
      )}
    </div>
  );
};
