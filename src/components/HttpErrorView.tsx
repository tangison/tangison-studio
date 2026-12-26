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
    <section className="bg-white text-ink pt-32 pb-20 md:pt-44 md:pb-28 px-4 sm:px-6 md:px-12 min-h-[75vh] flex items-center">
      <div className="max-w-[960px] mx-auto w-full">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink tabular-nums">
          HTTP {spec.code} · {spec.title}
        </p>

        <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.06] tracking-[-0.03em] font-normal mt-3 max-w-2xl">
          {spec.heading}
        </h1>

        <p className="text-sm sm:text-base text-muted mt-5 max-w-xl leading-relaxed">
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
              className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              name="q"
              aria-label="Search studio capabilities"
              placeholder="Search capabilities, AI, or brand work..."
              className="w-full min-h-[44px] rounded-full border border-border bg-white pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-ink"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 min-h-[44px] rounded-full bg-ink text-white text-xs font-medium hover:bg-ink transition-colors cursor-pointer shrink-0"
          >
            Search site
          </button>
        </form>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          {spec.allowRetry && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="px-6 py-3 min-h-[44px] rounded-full bg-ink text-white text-xs font-medium hover:bg-ink transition-colors cursor-pointer"
            >
              Try again
            </button>
          )}

          <Link
            href="/"
            className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-ink text-white text-xs font-medium hover:bg-ink"
          >
            <CollinsArrow direction="left" className="w-3.5 h-3.5" />
            <span>Back to home</span>
          </Link>

          <Link
            href="/case-studies"
            className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-border bg-white text-xs font-medium text-ink hover:border-ink transition-colors"
          >
            View client work
          </Link>

          <Link
            href="/contact"
            className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-ink/50 text-xs font-medium text-ink hover:bg-ink hover:text-white transition-colors"
          >
            Contact support
          </Link>
        </div>

        <p className="mt-6 text-xs text-muted">
          Direct Windhoek engineering desk:{' '}
          <a
            href={`mailto:${TANGISON_CONTACT.email}`}
            className="underline text-ink font-medium"
          >
            {TANGISON_CONTACT.email}
          </a>
        </p>
      </div>
    </section>
  );
};
