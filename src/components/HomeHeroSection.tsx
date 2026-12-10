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

  // Hero container scales outward from subtle 0.92 inset frame to full-bleed 1.04 expansion
  const showcaseScale = useTransform(smoothProgress, [0, 0.42], [0.92, 1.04]);
  const showcaseY = useTransform(smoothProgress, [0, 0.5], [0, -24]);

  // Intro typography fades & lifts subtly as the user scrolls past the hero
  const introOpacity = useTransform(smoothProgress, [0, 0.42], [1, 0.18]);
  const introY = useTransform(smoothProgress, [0, 0.48], [0, -28]);

  return (
    <section
      ref={heroRef}
      data-testid="home-hero-section"
      className="bg-[#f8f8f7] text-[#140700] pt-24 sm:pt-32 md:pt-40 pb-12 sm:pb-16 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center text-center">
        <motion.div
          data-testid="hero-intro-copy"
          style={
            reducedMotion
              ? undefined
              : {
                  opacity: introOpacity,
                  y: introY,
                  willChange: 'transform, opacity',
                }
          }
          className="flex flex-col items-center text-center w-full"
        >
          {headerContent}
          {clientsContent}
        </motion.div>
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-4 md:px-8 flex justify-center">
        <motion.div
          data-testid="hero-scale-wrapper"
          style={
            reducedMotion
              ? undefined
              : {
                  scale: showcaseScale,
                  y: showcaseY,
                  willChange: 'transform',
                }
          }
          className="w-full origin-center"
        >
          <HeroShowcase chapters={chapters} />
        </motion.div>
      </div>
    </section>
  );
};
