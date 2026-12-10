import React from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { TANGISON_CONTACT } from '@/lib/site';
import { getHttpErrorSpec } from '@/lib/studioLogic';
import { CollinsArrow } from './CollinsArrow';

interface HttpErrorViewProps {
  code: number;
  onReset?: () => void;
}

export const HttpErrorView: React.FC<HttpErrorViewProps> = ({ code, onReset }) => {
  const spec = getHttpErrorSpec(code);

  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-32 pb-20 md:pt-44 md:pb-28 px-4 sm:px-6 md:px-12 min-h-[75vh] flex items-center">
      <div className="max-w-[960px] mx-auto w-full">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e] tabular-nums">
          HTTP {spec.code} · {spec.title}
        </p>

        <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.06] tracking-[-0.03em] font-medium mt-3 max-w-2xl">
          {spec.heading}
        </h1>

        <p className="text-sm sm:text-base text-[#5e5855] mt-5 max-w-xl leading-relaxed">
          {spec.summary} {spec.actionHint}
        </p>

        <form
          action="/programs"
          method="GET"
          role="search"
          aria-label="Search studio capabilities"
          className="mt-8 flex flex-col sm:flex-row gap-2.5 max-w-lg"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#5e5855] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              name="q"
              aria-label="Search studio capabilities"
              placeholder="Search capabilities, AI, or brand work..."
              className="w-full min-h-[44px] rounded-full border border-[#d0d0c8] bg-white pl-10 pr-4 py-2.5 text-sm text-[#140700] placeholder:text-[#5e5855] focus:outline-none focus:border-[#140700]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 min-h-[44px] rounded-full bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59] transition-colors cursor-pointer shrink-0"
          >
            Search site
          </button>
        </form>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          {spec.allowRetry && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="px-6 py-3 min-h-[44px] rounded-full bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59] transition-colors cursor-pointer"
            >
              Try again
            </button>
          )}

          <Link
            href="/"
            className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#140700] text-[#f8f8f7] text-xs font-medium hover:bg-[#0f766e]"
          >
            <CollinsArrow direction="left" className="w-3.5 h-3.5" />
            <span>Back to home</span>
          </Link>

          <Link
            href="/case-studies"
            className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] hover:border-[#140700] transition-colors"
          >
            View client work
          </Link>

          <Link
            href="/contact"
            className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-[#0f766e]/50 text-xs font-medium text-[#0f766e] hover:bg-[#0f766e] hover:text-white transition-colors"
          >
            Contact support
          </Link>
        </div>

        <p className="mt-6 text-xs text-[#5e5855]">
          Direct Windhoek engineering desk:{' '}
          <a
            href={`mailto:${TANGISON_CONTACT.email}`}
            className="underline text-[#0f766e] font-medium"
          >
            {TANGISON_CONTACT.email}
          </a>
        </p>
      </div>
    </section>
  );
};
