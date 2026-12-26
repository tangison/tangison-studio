'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { HeroFilmAsset } from '@/lib/site';
import { HeroShowcase } from './HeroShowcase';
import { STUDIO_EASE } from './MotionReveal';

interface HomeHeroSectionProps {
  headerContent: React.ReactNode;
  clientsContent: React.ReactNode;
  film: HeroFilmAsset;
}

const SPRING_CONFIG = {
  stiffness: 120,
  damping: 26,
  mass: 0.5,
} as const;

export const HomeHeroSection: React.FC<HomeHeroSectionProps> = ({
  headerContent,
  clientsContent,
  film,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, SPRING_CONFIG);

  const showcaseScale = useTransform(smoothProgress, [0, 0.38], [0.88, 1]);
  const showcaseRadius = useTransform(smoothProgress, [0, 0.38], [18, 0]);

  return (
    <section
      ref={heroRef}
      data-testid="home-hero-section"
      className="bg-white text-ink pt-24 sm:pt-28 lg:pt-[124px] pb-4 sm:pb-8 overflow-x-clip"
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
          className="mt-12 sm:mt-16 lg:mt-[84px] w-full flex flex-col items-center"
        >
          {clientsContent}
        </motion.div>
      </div>

      <div className="w-full mt-10 sm:mt-12 lg:mt-[54px]">
        <motion.div
          data-testid="hero-scale-wrapper"
          style={
            reducedMotion
              ? undefined
              : {
                  scale: showcaseScale,
                  borderRadius: showcaseRadius,
                  willChange: 'transform, border-radius',
                }
          }
          className="w-full origin-top overflow-hidden"
        >
          <HeroShowcase film={film} />
        </motion.div>
      </div>
    </section>
  );
};
