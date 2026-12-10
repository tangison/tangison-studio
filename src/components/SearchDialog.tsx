'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { CASE_STUDIES } from '@/content/cases';
import { INSIGHT_STORIES } from '@/content/insights';
import { PROGRAMS } from '@/content/programs';
import { CollinsArrow } from './CollinsArrow';

interface SearchResultItem {
  url: string;
  title: string;
  excerpt: string;
  category: string;
}

interface PagefindModule {
  search: (query: string) => Promise<{
    results: Array<{
      data: () => Promise<{
        url: string;
        meta?: { title?: string };
        excerpt?: string;
      }>;
    }>;
  }>;
}

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

const STATIC_SEARCH_ITEMS: SearchResultItem[] = [
  ...CASE_STUDIES.map((c) => ({
    url: `/case-studies/${c.slug}`,
    title: `${c.title}: ${c.discipline}`,
    excerpt: c.summary,
    category: 'Case Study',
  })),
  ...PROGRAMS.map((p) => ({
    url: `/programs/${p.slug}`,
    title: `${p.index}. ${p.title}`,
    excerpt: p.tagline,
    category: 'Capability',
  })),
  ...INSIGHT_STORIES.map((s) => ({
    url: `/insights/${s.slug}`,
    title: s.title,
    excerpt: s.excerpt,
    category: 'Insight',
  })),
  {
    url: '/pricing',
    title: 'Pricing & Scope Tiers (From N$ 4,500)',
    excerpt: 'Foundation sprints, full website builds, custom portals, and enterprise private AI tiers.',
    category: 'Pricing',
  },
  {
    url: '/faq',
    title: 'Frequently Asked Questions',
    excerpt: 'Pricing brackets, delivery timelines, code ownership, security headers, and joint venture facts.',
    category: 'FAQ',
  },
  {
    url: '/contact',
    title: 'Contact & Start a Project Brief',
    excerpt: 'Scope a brand rebuild, software platform, AI workflow, or free site audit.',
    category: 'Contact',
  },
  {
    url: '/about',
    title: 'About & Joint Venture: The Tangison Studio',
    excerpt: 'Windhoek West joint venture of Tangison Technologies CC and Oryx Institute.',
    category: 'Studio',
  },
  {
    url: '/careers',
    title: 'Careers & Open Roles',
    excerpt: 'Apply to open design, engineering, and applied AI roles in Windhoek or remote.',
    category: 'Careers',
  },
  {
    url: '/brand',
    title: 'Brand System & Design Tokens',
    excerpt: 'Warm Paper, Espresso Ink, WCAG AA Studio Teal (#0f766e), and Inter typography.',
    category: 'Brand',
  },
  {
    url: '/sitemap',
    title: 'HTML Sitemap & Directory',
    excerpt: 'Complete index of pages, case studies, capabilities, notes, and XML endpoints.',
    category: 'Directory',
  },
  {
    url: '/accessibility',
    title: 'Accessibility Statement (WCAG 2.1 AA)',
    excerpt: 'Accessibility standards, keyboard support, and contrast benchmarks.',
    category: 'Compliance',
  },
];

function stripHtmlTags(raw: string): string {
  return raw.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export const SearchDialog: React.FC<SearchDialogProps> = ({
  open,
  onClose,
  returnFocusRef,
}) => {
  const [query, setQuery] = useState('');
  const [pagefindState, setPagefindState] = useState<{
    query: string;
    items: SearchResultItem[];
  } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const pagefindRef = useRef<PagefindModule | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      returnFocusRef?.current?.focus();
    }
  }, [open, returnFocusRef]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!open || !trimmed) {
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        if (!pagefindRef.current) {
          const pfPath = '/pagefind/pagefind.js';
          const mod = (await import(/* webpackIgnore: true */ pfPath)) as PagefindModule;
          pagefindRef.current = mod;
        }
        const searchRes = await pagefindRef.current.search(trimmed);
        const hydrated = await Promise.all(
          searchRes.results.slice(0, 8).map(async (entry) => {
            const data = await entry.data();
            return {
              url: data.url.replace(/\.html$/, '').replace(/\/index$/, '') || '/',
              title: data.meta?.title || data.url,
              excerpt: stripHtmlTags(data.excerpt || ''),
              category: 'Pagefind Index',
            };
          })
        );
        if (!cancelled) {
          setPagefindState({ query: trimmed, items: hydrated });
        }
      } catch {
        if (!cancelled) {
          setPagefindState(null);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [open, query]);

  const fallbackResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return STATIC_SEARCH_ITEMS.slice(0, 6);
    }
    return STATIC_SEARCH_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  if (!open) return null;

  const trimmedQuery = query.trim();
  const pagefindResults =
    trimmedQuery &&
    pagefindState?.query === trimmedQuery &&
    pagefindState.items.length > 0
      ? pagefindState.items
      : null;

  const visibleResults = pagefindResults ?? fallbackResults;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Search The Tangison Studio"
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24 bg-black/65 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#f8f8f7] text-[#140700] border border-[#d0d0c8] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#d0d0c8] bg-white">
          <Search className="w-4 h-4 text-[#5e5855] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            aria-label="Search pages, case studies, capabilities, and pricing"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search case studies, pricing, capabilities, or Windhoek..."
            className="w-full bg-transparent text-sm text-[#140700] placeholder:text-[#5e5855] focus:outline-none py-1"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="p-2.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full hover:bg-[#140700]/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60dvh] overflow-y-auto divide-y divide-[#e3e3dc]">
          {visibleResults.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm text-[#5e5855]">
                No matches found for &ldquo;{query}&rdquo;.
              </p>
            </div>
          ) : (
            visibleResults.map((item) => (
              <Link
                key={`${item.url}-${item.title}`}
                href={item.url}
                onClick={onClose}
                className="group flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-white transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#0f766e]">
                    {item.category}
                  </p>
                  <p className="text-sm font-medium text-[#140700] truncate mt-0.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#5e5855] line-clamp-1 mt-0.5">{item.excerpt}</p>
                </div>
                <CollinsArrow
                  direction="right"
                  className="w-4 h-4 text-[#5e5855] group-hover:text-[#140700] shrink-0"
                />
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
