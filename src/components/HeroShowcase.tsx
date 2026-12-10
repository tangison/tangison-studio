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
    }, 5500);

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
      className="mt-8 sm:mt-12 w-full rounded-[14px] sm:rounded-[18px] overflow-hidden bg-[#140700] shadow-[0px_21px_13px_0px_rgba(0,0,0,0.06),0px_9px_9px_0px_rgba(0,0,0,0.1)]"
    >
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
        {chapters.map((chapter, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={chapter.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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
                sizes="(max-width: 768px) 100vw, 1320px"
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
