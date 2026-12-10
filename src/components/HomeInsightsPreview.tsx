'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { InsightStoryItem } from '@/content/insights';
import { getNextSlideIndex } from '@/lib/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { StoryArtwork } from './EditorialArtwork';
import { MotionReveal } from './MotionReveal';

interface HomeInsightsPreviewProps {
  stories: InsightStoryItem[];
}

export const HomeInsightsPreview: React.FC<HomeInsightsPreviewProps> = ({ stories }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentStory = stories[activeSlide] ?? stories[0];

  return (
    <section className="px-4 sm:px-6 md:px-12 pb-16 sm:pb-24">
      <MotionReveal y={24}>
        <div
          style={{ backgroundColor: currentStory.bannerBg }}
          className="max-w-[1360px] mx-auto rounded-[14px] sm:rounded-[16px] overflow-hidden text-[#f8f8f7] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border border-white/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[520px]">
            <div className="lg:col-span-5 p-6 sm:p-8 md:p-12 flex flex-col justify-between">
              <div>
                <h2 className="font-editorial text-[28px] sm:text-[36px] md:text-[44px] leading-[1.08] tracking-[-0.025em] font-medium text-white">
                  Notes from the studio.
                </h2>
                <p className="text-base sm:text-lg font-medium text-white mt-5 leading-snug">
                  {currentStory.title}
                </p>
                <p className="text-sm text-white/85 mt-2.5 leading-relaxed max-w-sm">
                  {currentStory.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/insights/${currentStory.slug}`}
                    className="collins-btn px-5 py-2.5 min-h-[44px] inline-flex items-center rounded-full bg-[#f8f8f7] text-[#140700] text-[13px] font-medium hover:bg-white"
                  >
                    Read Note
                  </Link>
                  <Link
                    href="/insights"
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/85 hover:text-white transition-colors py-2 min-h-[44px]"
                  >
                    <span>All Insights ({stories.length})</span>
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-white/12 flex items-center justify-between gap-4">
                <span className="text-[13px] font-medium tabular-nums text-white/80">
                  0{activeSlide + 1} / 0{stories.length}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous insight"
                    onClick={() =>
                      setActiveSlide(getNextSlideIndex(activeSlide, stories.length, 'prev'))
                    }
                    className="group w-11 h-11 rounded-full border border-white/30 inline-flex items-center justify-center text-white/90 hover:bg-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
                  >
                    <CollinsArrow direction="left" className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next insight"
                    onClick={() =>
                      setActiveSlide(getNextSlideIndex(activeSlide, stories.length, 'next'))
                    }
                    className="group w-11 h-11 rounded-full border border-white/30 inline-flex items-center justify-center text-white/90 hover:bg-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
                  >
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-4 sm:p-6 lg:py-5 lg:pr-5 flex">
              <Link
                href={`/insights/${currentStory.slug}`}
                aria-label={`Read note: ${currentStory.title}`}
                className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-full rounded-[12px] sm:rounded-[14px] overflow-hidden bg-[#140700]/20 focus-visible:outline-2 focus-visible:outline-white"
              >
                <StoryArtwork story={currentStory} className="w-full h-full" />
              </Link>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
};
