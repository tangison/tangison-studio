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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-[#d0d0c8]">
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
            aria-label="Search frequently asked questions"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pricing, timelines, ownership..."
            className="w-full min-h-[44px] rounded-full border border-[#d0d0c8] bg-white pl-10 pr-4 py-2 text-sm text-[#140700] placeholder:text-[#5e5855] focus:outline-none focus:border-[#140700]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center space-y-4">
          <p className="font-editorial text-2xl text-[#5e5855]">
            No questions match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
            className="px-5 py-2.5 min-h-[44px] rounded-full border border-[#140700]/25 text-xs font-medium text-[#140700] hover:bg-[#140700] hover:text-white transition-colors cursor-pointer"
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
