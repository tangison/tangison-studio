'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import type { CaseStudyItem } from '@/content/cases';
import { trackStudioEvent } from '@/lib/analytics';
import { CollinsArrow } from './CollinsArrow';
import { CaseArtwork } from './EditorialArtwork';
import { MotionReveal } from './MotionReveal';

interface HomeCasesCarouselProps {
  studies: CaseStudyItem[];
}

export const HomeCasesCarousel: React.FC<HomeCasesCarouselProps> = ({ studies }) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollCases = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'right' ? 420 : -420, behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 md:py-28">
      <MotionReveal className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
        <div className="max-w-lg">
          <h2 className="font-editorial text-[28px] sm:text-[34px] md:text-[42px] leading-[1.08] tracking-[-0.025em] font-medium text-[#f8f8f7]">
            Live platforms shipped across Namibia.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#f8f8f7]/75 leading-relaxed">
            {studies.length} featured case studies selected from over 25 live production websites, excluding internal demos.
          </p>
          <div className="mt-6 sm:mt-7">
            <Link
              href="/case-studies"
              className="collins-btn inline-flex items-center px-6 py-2.5 min-h-[44px] rounded-full bg-[#f8f8f7] text-[#140700] text-[13px] font-medium hover:bg-white"
            >
              See all {studies.length} case studies
            </Link>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Scroll case studies left"
            onClick={() => scrollCases('left')}
            className="group w-11 h-11 rounded-full border border-white/25 inline-flex items-center justify-center text-[#f8f8f7] hover:bg-white hover:border-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
          >
            <CollinsArrow direction="left" className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Scroll case studies right"
            onClick={() => scrollCases('right')}
            className="group w-11 h-11 rounded-full border border-white/25 inline-flex items-center justify-center text-[#f8f8f7] hover:bg-white hover:border-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
          >
            <CollinsArrow direction="right" className="w-4 h-4" />
          </button>
        </div>
      </MotionReveal>

      {/* Single responsive DOM mount of all featured case studies — stacks cleanly on mobile, scrolls smoothly on desktop */}
      <MotionReveal delay={0.1} y={24}>
        <div
          ref={trackRef}
          className="mt-10 sm:mt-14 px-4 sm:px-6 md:px-12 lg:pl-[max(3rem,calc((100vw-1280px)/2+3rem))] flex flex-col sm:flex-row sm:items-end gap-5 sm:overflow-x-auto no-scrollbar"
        >
          {studies.map((study) => {
            const heightClass =
              study.heightVariant === 'tall'
                ? 'h-[220px] sm:h-[320px] md:h-[350px]'
                : study.heightVariant === 'medium'
                ? 'h-[220px] sm:h-[280px] md:h-[305px]'
                : 'h-[220px] sm:h-[250px] md:h-[275px]';

            return (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                data-case-card={study.slug}
                onClick={() => trackStudioEvent('case_view', { slug: study.slug, source: 'home' })}
                className="group w-full sm:shrink-0 sm:w-[290px] md:w-[320px] rounded-[14px] sm:rounded-[16px] overflow-hidden bg-[#1b1008] border border-white/12 text-left focus-visible:outline-2 focus-visible:outline-white"
              >
                <div className={`w-full ${heightClass} overflow-hidden`}>
                  <CaseArtwork
                    study={study}
                    sizes="(max-width: 640px) 100vw, 320px"
                    className="[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03] transition-transform duration-300 ease-[var(--ease-out)]"
                  />
                </div>
                <div className="p-4 sm:p-5 flex items-end justify-between gap-3 bg-[#1b1008]">
                  <div className="min-w-0">
                    <p className="text-[13px] text-white/75 mb-0.5 tabular-nums truncate">
                      {study.discipline} · {study.year}
                    </p>
                    <p className="text-base font-medium text-white leading-snug">{study.title}</p>
                  </div>
                  <CollinsArrow direction="up-right" className="w-4 h-4 text-white/90 shrink-0" />
                </div>
              </Link>
            );
          })}
        </div>
      </MotionReveal>
    </section>
  );
};
