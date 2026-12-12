'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { ShowreelChapter } from '@/lib/site';
import { HeroShowcase } from './HeroShowcase';

interface HomeHeroSectionProps {
  headerContent: React.ReactNode;
  clientsContent: React.ReactNode;
  chapters: ShowreelChapter[];
}

const SPRING_CONFIG = {
  stiffness: 120,
  damping: 24,
  mass: 0.5,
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

  // GPU-composited scale + sanctioned clip-path inset rounding from 0.80 inset card to 1.0 full-bleed
  const showcaseScale = useTransform(smoothProgress, [0, 0.4], [0.8, 1]);
  const showcaseClipPath = useTransform(
    smoothProgress,
    [0.24, 0.4],
    ['inset(0px 0px round 20px)', 'inset(0px 0px round 0px)']
  );

  return (
    <section
      ref={heroRef}
      data-testid="home-hero-section"
      className="bg-[#f8f8f7] text-[#140700] pt-32 sm:pt-44 lg:pt-[220px] pb-12 sm:pb-16 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center text-center">
        <div className="flex flex-col items-center text-center w-full">{headerContent}</div>

        <div className="mt-14 sm:mt-20 lg:mt-[104px] w-full flex flex-col items-center">
          {clientsContent}
        </div>
      </div>

      <div className="w-full mt-14 sm:mt-16 lg:mt-[88px]">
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
          className="w-full origin-top shadow-[0px_24px_48px_rgba(20,7,0,0.12)]"
        >
          <HeroShowcase chapters={chapters} />
        </motion.div>
      </div>
    </section>
  );
};
