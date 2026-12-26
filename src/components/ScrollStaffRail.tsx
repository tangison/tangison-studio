'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import type { LeadershipProfile } from '@/lib/site';
import { STUDIO_EASE } from './MotionReveal';

interface ScrollStaffRailProps {
  profiles: LeadershipProfile[];
  variant?: 'light' | 'ink';
  heading?: string;
  eyebrow?: string;
}

const RAIL_SPRING = {
  stiffness: 110,
  damping: 24,
  mass: 0.4,
} as const;

export const ScrollStaffRail: React.FC<ScrollStaffRailProps> = ({
  profiles,
  variant = 'light',
  heading = 'Principals.',
  eyebrow = 'Team',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, RAIL_SPRING);
  const slideX = useTransform(smoothProgress, [0.1, 0.9], ['4%', '-14%']);
  const progressBar = useTransform(smoothProgress, [0.1, 0.9], [0, 1]);

  const isInk = variant === 'ink';
  const surfaceClass = isInk ? 'bg-ink text-white' : 'bg-white text-ink';
  const mutedClass = isInk ? 'text-muted-on-ink' : 'text-muted';
  const ruleClass = isInk ? 'border-white/15' : 'border-border';
  const barTrackClass = isInk ? 'bg-white/15' : 'bg-border';
  const barFillClass = isInk ? 'bg-white' : 'bg-ink';

  return (
    <section
      ref={containerRef}
      data-testid="scroll-staff-rail"
      aria-labelledby="leadership-heading"
      className={`${surfaceClass} py-16 sm:py-24 overflow-x-clip border-t ${ruleClass}`}
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className={`text-sm font-light ${mutedClass}`}>{eyebrow}</p>
            <h2
              id="leadership-heading"
              className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] mt-2"
            >
              {heading}
            </h2>
          </div>

          <div
            aria-hidden="true"
            className={`w-full sm:w-44 h-[2px] ${barTrackClass} overflow-hidden`}
          >
            <motion.div
              style={{
                scaleX: reducedMotion ? 1 : progressBar,
                transformOrigin: 'left',
              }}
              className={`h-full ${barFillClass}`}
            />
          </div>
        </div>
      </div>

      {/* Auto-scrolling horizontal rail driven smoothly by vertical page scroll */}
      <div className="w-full overflow-x-clip">
        <motion.div
          style={reducedMotion ? undefined : { x: slideX, willChange: 'transform' }}
          className="flex flex-col md:flex-row gap-6 sm:gap-8 px-5 sm:px-8 md:px-12 lg:px-[max(3rem,calc((100vw-1160px)/2))] md:w-[116%]"
        >
          {profiles.map((leader, idx) => (
            <motion.article
              key={leader.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0.15 : 0.65,
                delay: reducedMotion ? 0 : idx * 0.08,
                ease: STUDIO_EASE,
              }}
              className={`flex-1 min-w-[260px] md:min-w-[320px] flex flex-col border-t ${ruleClass} pt-4`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                <Image
                  src={leader.imageUrl}
                  alt={leader.alt}
                  width={960}
                  height={720}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="w-full h-full object-cover object-[50%_20%]"
                />
              </div>
              <div className="pt-4 space-y-1">
                <p className={`text-xs font-mono ${mutedClass}`}>{leader.entity}</p>
                <h3 className="font-editorial text-xl sm:text-2xl font-normal">
                  {leader.name}
                </h3>
                <p className={`text-sm font-light ${mutedClass}`}>{leader.role}</p>
                <p className={`text-xs font-light ${mutedClass} pt-1`}>{leader.bio}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
