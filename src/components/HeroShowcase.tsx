'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import type { ShowreelChapter } from '@/lib/site';

interface HeroShowcaseProps {
  chapters: ShowreelChapter[];
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  mq?.addEventListener?.('change', callback);
  return () => mq?.removeEventListener?.('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ chapters }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (reducedMotion || chapters.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIdx((idx) => (idx + 1) % chapters.length);
    }, 5200);

    return () => {
      window.clearInterval(timer);
    };
  }, [chapters.length, reducedMotion]);

  return (
    <div
      data-testid="hero-showcase"
      data-active-slide={activeIdx}
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      role="region"
      aria-label="Studio work previews"
      className="w-full overflow-hidden bg-[#140700]"
    >
      <div className="relative w-full h-[58vw] min-h-[240px] sm:h-[68vh] lg:h-[84vh] max-h-[840px] overflow-hidden">
        {chapters.map((chapter, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={chapter.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 bg-[#140700] transition-opacity duration-1000 ease-[var(--view-transition-easing)] ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <Image
                src={chapter.imageUrl}
                alt={`${chapter.title}: ${chapter.caption}`}
                width={chapter.width}
                height={chapter.height}
                priority={idx === 0}
                loading={idx === 0 ? 'eager' : undefined}
                sizes="100vw"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-[5200ms] ease-out ${
                  !reducedMotion && isActive ? 'scale-[1.03]' : 'scale-100'
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
