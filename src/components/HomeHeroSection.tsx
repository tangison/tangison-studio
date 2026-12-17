'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { ShowreelChapter } from '@/lib/site';
import { HeroShowcase } from './HeroShowcase';
import { STUDIO_EASE } from './MotionReveal';

interface HomeHeroSectionProps {
  headerContent: React.ReactNode;
  clientsContent: React.ReactNode;
  chapters: ShowreelChapter[];
}

const SPRING_CONFIG = {
  stiffness: 110,
  damping: 26,
  mass: 0.55,
} as const;

export const HomeHeroSection: React.FC<HomeHeroSectionProps> = ({
  headerContent,
  clientsContent,
  chapters,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  // GPU-composited scale + inset rounding from 0.80 centered card to 1.0 full-bleed
  const showcaseScale = useTransform(smoothProgress, [0, 0.4], [0.8, 1]);
  const showcaseClipPath = useTransform(
    smoothProgress,
    [0.24, 0.4],
    ['inset(0px 0px round 18px)', 'inset(0px 0px round 0px)']
  );

  return (
    <section
      ref={heroRef}
      data-testid="home-hero-section"
      className="bg-[#f8f8f7] text-[#140700] pt-28 sm:pt-32 lg:pt-[136px] pb-12 sm:pb-16 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-14 lg:px-[98px] flex flex-col items-center text-center">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.72, ease: STUDIO_EASE }}
          className="flex flex-col items-center text-center w-full"
        >
          {headerContent}
        </motion.div>

        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0.15 : 0.72,
            delay: reducedMotion ? 0 : 0.12,
            ease: STUDIO_EASE,
          }}
          className="mt-16 sm:mt-24 lg:mt-[126px] w-full flex flex-col items-center"
        >
          {clientsContent}
        </motion.div>
      </div>

      <div className="w-full mt-10 sm:mt-14 lg:mt-[64px]">
        <motion.div
          data-testid="hero-scale-wrapper"
          style={
            reducedMotion
              ? undefined
              : {
                  scale: showcaseScale,
                  clipPath: showcaseClipPath,
                  willChange: 'transform, clip-path',
                }
          }
          className="w-full origin-top shadow-[0px_24px_48px_rgba(20,7,0,0.1)]"
        >
          <HeroShowcase chapters={chapters} />
        </motion.div>
      </div>
    </section>
  );
};
