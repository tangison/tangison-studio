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
    <section className="px-5 sm:px-8 md:px-14 lg:px-[98px] pb-20 sm:pb-28 md:pb-36">
      <MotionReveal y={24}>
        <div
          style={{ backgroundColor: currentStory.bannerBg }}
          className="max-w-[1244px] mx-auto rounded-[18px] overflow-hidden text-[#f8f8f7] transition-colors duration-500 ease-[var(--view-transition-easing)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[580px]">
            <div className="lg:col-span-5 p-8 sm:p-10 md:p-14 flex flex-col justify-between">
              <div>
                <p className="text-sm sm:text-base font-light text-white/85">
                  Insights
                </p>
                <h2 className="font-editorial text-[30px] sm:text-[34px] md:text-[38px] leading-[1.06] tracking-[-0.02em] font-normal text-white mt-2">
                  Learning in public.
                </h2>
                <p className="text-base sm:text-lg font-light text-white/95 mt-5 leading-snug">
                  {currentStory.title}
                </p>
                <p className="text-sm font-light text-white/80 mt-2.5 leading-relaxed max-w-sm">
                  {currentStory.excerpt}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/insights/${currentStory.slug}`}
                    className="collins-btn px-6 py-2.5 min-h-[44px] inline-flex items-center rounded-full bg-[#f8f8f7] text-[#140700] text-[13px] font-normal hover:bg-white"
                  >
                    Read note
                  </Link>
                  <Link
                    href="/insights"
                    className="group inline-flex items-center gap-2 text-[13px] font-light text-white/85 hover:text-white transition-colors min-h-[44px]"
                  >
                    <span>All insights</span>
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="pt-10 mt-8 flex items-center justify-between gap-4">
                <div
                  role="tablist"
                  aria-label="Featured insights slides"
                  className="flex items-center gap-2 flex-1 max-w-[240px]"
                >
                  {stories.map((story, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <button
                        key={story.slug}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show insight ${idx + 1}: ${story.title}`}
                        onClick={() => setActiveSlide(idx)}
                        className="py-3 flex-1 cursor-pointer group"
                      >
                        <span
                          className={`block h-[2px] w-full rounded-full transition-colors duration-300 ${
                            isActive ? 'bg-white' : 'bg-white/30 group-hover:bg-white/60'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous insight"
                    onClick={() =>
                      setActiveSlide(getNextSlideIndex(activeSlide, stories.length, 'prev'))
                    }
                    className="w-10 h-10 rounded-full inline-flex items-center justify-center text-white/85 hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <CollinsArrow direction="left" className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next insight"
                    onClick={() =>
                      setActiveSlide(getNextSlideIndex(activeSlide, stories.length, 'next'))
                    }
                    className="w-10 h-10 rounded-full inline-flex items-center justify-center text-white/85 hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-4 sm:p-6 lg:p-7 flex">
              <Link
                href={`/insights/${currentStory.slug}`}
                aria-label={`Read note: ${currentStory.title}`}
                className="group relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-full rounded-[14px] overflow-hidden bg-[#140700]/20 focus-visible:outline-2 focus-visible:outline-white"
              >
                <StoryArtwork
                  story={currentStory}
                  className="w-full h-full group-hover:scale-[1.02] transition-transform duration-700 ease-[var(--view-transition-easing)]"
                />
              </Link>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
};
