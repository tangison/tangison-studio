'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { InsightStoryItem } from '@/content/insights';
import { getNextSlideIndex } from '@/lib/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { StoryArtwork } from './EditorialArtwork';
import { MotionReveal, STUDIO_EASE } from './MotionReveal';

interface HomeInsightsPreviewProps {
  stories: InsightStoryItem[];
}

const SLIDE_INTERVAL_MS = 6000;

export const HomeInsightsPreview: React.FC<HomeInsightsPreviewProps> = ({ stories }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const currentStory = stories[activeSlide] ?? stories[0];

  useEffect(() => {
    if (reducedMotion || paused || stories.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((idx) => getNextSlideIndex(idx, stories.length, 'next'));
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, stories.length]);

  return (
    <section className="px-5 sm:px-8 md:px-14 lg:px-[98px] pb-16 sm:pb-24 md:pb-28">
      <MotionReveal y={20}>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="max-w-[1244px] mx-auto border-t border-white/15 pt-14 sm:pt-16 text-white"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-8 lg:gap-12">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-sm sm:text-base font-light text-muted-on-ink">
                  Insights
                </p>
                <h2 className="font-editorial text-[30px] sm:text-[34px] md:text-[38px] leading-[1.06] tracking-[-0.025em] font-normal text-white mt-2">
                  Learning in public.
                </h2>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStory.slug}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: reducedMotion ? 0.15 : 0.36, ease: STUDIO_EASE }}
                  >
                    <p className="text-base sm:text-lg font-light text-white mt-6 leading-snug">
                      {currentStory.title}
                    </p>
                    <p className="text-sm font-light text-muted-on-ink mt-2.5 leading-relaxed max-w-sm">
                      {currentStory.excerpt}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    href={`/insights/${currentStory.slug}`}
                    className="collins-btn px-6 py-2.5 min-h-[44px] inline-flex items-center rounded-full bg-white text-ink text-[13px] font-medium"
                  >
                    Read note
                  </Link>
                  <Link
                    href="/insights"
                    className="group inline-flex items-center gap-2 text-[13px] font-light text-white hover:text-muted-on-ink transition-colors min-h-[44px]"
                  >
                    <span>All insights</span>
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="pt-10 mt-8 flex items-center justify-between gap-4 border-t border-white/15">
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
                        <span className="relative block h-[2px] w-full overflow-hidden bg-white/20 group-hover:bg-white/40 transition-colors">
                          {isActive && (
                            <motion.span
                              key={`fill-${story.slug}-${paused ? 'paused' : 'run'}`}
                              initial={{ scaleX: reducedMotion || paused ? 1 : 0 }}
                              animate={{ scaleX: 1 }}
                              transition={{
                                duration: reducedMotion || paused ? 0 : SLIDE_INTERVAL_MS / 1000,
                                ease: 'linear',
                              }}
                              className="absolute inset-0 origin-left bg-white"
                            />
                          )}
                        </span>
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
                    className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-full border border-white/25 inline-flex items-center justify-center text-white hover:bg-white hover:text-ink transition-colors cursor-pointer"
                  >
                    <CollinsArrow direction="left" className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next insight"
                    onClick={() =>
                      setActiveSlide(getNextSlideIndex(activeSlide, stories.length, 'next'))
                    }
                    className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-full border border-white/25 inline-flex items-center justify-center text-white hover:bg-white hover:text-ink transition-colors cursor-pointer"
                  >
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex">
              <Link
                href={`/insights/${currentStory.slug}`}
                aria-label={`Read note: ${currentStory.title}`}
                className="group relative w-full aspect-[16/10] overflow-hidden bg-ink border border-white/15 focus-visible:outline-2 focus-visible:outline-white"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStory.slug}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0.15 : 0.4, ease: STUDIO_EASE }}
                    className="w-full h-full"
                  >
                    <StoryArtwork
                      story={currentStory}
                      className="w-full h-full group-hover:scale-[1.02] transition-transform duration-700 ease-[var(--ease-studio)]"
                    />
                  </motion.div>
                </AnimatePresence>
              </Link>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
};
