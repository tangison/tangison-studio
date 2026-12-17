'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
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
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const syncScrollControls = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 12);
    setCanScrollRight(el.scrollLeft < maxScroll - 12);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (el.scrollLeft !== 0) {
      el.scrollLeft = 0;
    }
    syncScrollControls();
    el.addEventListener('scroll', syncScrollControls, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncScrollControls);
      ro.observe(el);
      return () => {
        el.removeEventListener('scroll', syncScrollControls);
        ro.disconnect();
      };
    }
    return () => el.removeEventListener('scroll', syncScrollControls);
  }, [syncScrollControls]);

  const scrollCases = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(340, Math.round(el.clientWidth * 0.55));
    el.scrollBy({ left: direction === 'right' ? step : -step, behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 md:py-28">
      <MotionReveal className="max-w-[1244px] mx-auto px-5 sm:px-8 md:px-14 lg:px-0 flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
        <div className="max-w-sm">
          <p className="text-sm sm:text-base font-light text-[#f8f8f7]/80">
            Case Studies
          </p>
          <h2 className="font-editorial text-[30px] sm:text-[34px] md:text-[38px] leading-[1.06] tracking-[-0.025em] font-normal text-[#f8f8f7] mt-2">
            Design platforms so clear, they become the first call.
          </h2>
          <div className="mt-6 sm:mt-7">
            <Link
              href="/case-studies"
              className="collins-btn inline-flex items-center px-6 py-2.5 min-h-[44px] rounded-full bg-[#f8f8f7] text-[#140700] text-[13px] font-normal hover:bg-[#0f766e] hover:text-white"
            >
              Explore
            </Link>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2.5">
          <button
            type="button"
            disabled={!canScrollLeft}
            aria-label="Scroll case studies left"
            onClick={() => scrollCases('left')}
            className={`group w-11 h-11 rounded-full border inline-flex items-center justify-center transition-colors duration-250 ease-[var(--view-transition-easing)] ${
              canScrollLeft
                ? 'border-white/30 text-[#f8f8f7] hover:bg-white hover:border-white hover:text-[#140700] cursor-pointer'
                : 'border-white/12 text-white/30 cursor-not-allowed'
            }`}
          >
            <CollinsArrow direction="left" className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={!canScrollRight}
            aria-label="Scroll case studies right"
            onClick={() => scrollCases('right')}
            className={`group w-11 h-11 rounded-full border inline-flex items-center justify-center transition-colors duration-250 ease-[var(--view-transition-easing)] ${
              canScrollRight
                ? 'border-white/30 text-[#f8f8f7] hover:bg-white hover:border-white hover:text-[#140700] cursor-pointer'
                : 'border-white/12 text-white/30 cursor-not-allowed'
            }`}
          >
            <CollinsArrow direction="right" className="w-4 h-4" />
          </button>
        </div>
      </MotionReveal>

      {/* Staggered full-bleed portrait shelf matching wearecollins.com Case Studies */}
      <MotionReveal delay={0.08} y={20}>
        <div
          ref={trackRef}
          className="mt-10 sm:mt-14 px-5 sm:px-8 md:px-14 lg:pl-[max(98px,calc((100vw-1244px)/2))] lg:pr-14 scroll-pl-5 sm:scroll-pl-8 md:scroll-pl-14 lg:scroll-pl-[max(98px,calc((100vw-1244px)/2))] flex flex-col sm:flex-row sm:items-end gap-5 sm:overflow-x-auto sm:snap-x sm:snap-proximity no-scrollbar"
        >
          {studies.map((study) => {
            const heightClass =
              study.heightVariant === 'tall'
                ? 'h-[320px] sm:h-[410px] md:h-[440px]'
                : study.heightVariant === 'medium'
                ? 'h-[300px] sm:h-[365px] md:h-[390px]'
                : 'h-[280px] sm:h-[325px] md:h-[350px]';

            return (
              <Link
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                data-case-card={study.slug}
                onClick={() => trackStudioEvent('case_view', { slug: study.slug, source: 'home' })}
                className={`group relative sm:snap-start w-full sm:shrink-0 sm:w-[300px] md:w-[330px] ${heightClass} rounded-[16px] overflow-hidden bg-[#1d1d1d] border border-white/10 text-left focus-visible:outline-2 focus-visible:outline-white`}
              >
                <CaseArtwork
                  study={study}
                  sizes="(max-width: 640px) 100vw, 330px"
                  className="[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04] transition-transform duration-700 ease-[var(--view-transition-easing)]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/90"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-editorial text-xl sm:text-2xl font-normal text-white leading-tight truncate">
                      {study.title}
                    </p>
                    <p className="text-xs font-light text-white/75 mt-1 tabular-nums truncate">
                      {study.discipline} · {study.year}
                    </p>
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
