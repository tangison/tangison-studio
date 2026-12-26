'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { ProgramItem } from '@/content/programs';
import { CollinsArrow } from './CollinsArrow';
import { MotionReveal, MotionStagger, MotionStaggerItem } from './MotionReveal';

interface HomeCapabilitiesPreviewProps {
  programs: ProgramItem[];
}

export const HomeCapabilitiesPreview: React.FC<HomeCapabilitiesPreviewProps> = ({ programs }) => {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const currentSlug = activeSlug ?? programs[0]?.slug ?? '';

  return (
    <section className="py-16 sm:py-24 md:py-28 px-5 sm:px-8 md:px-14 lg:px-[98px] bg-white text-ink">
      <div className="max-w-[1244px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <MotionReveal className="lg:col-span-6 max-w-sm">
            <p className="text-sm sm:text-base font-light text-muted">
              Solutions
            </p>
            <h2 className="font-editorial text-[30px] sm:text-[34px] md:text-[38px] leading-[1.06] tracking-[-0.025em] font-normal text-ink mt-2">
              Eleven ways we build brands and software.
            </h2>
            <div className="mt-6 sm:mt-7">
              <Link
                href="/programs"
                className="collins-btn inline-flex items-center px-6 py-2.5 min-h-[44px] rounded-full bg-ink text-white text-[13px] font-medium"
              >
                Explore Solutions
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="hidden lg:block lg:col-span-6">
            <div className="relative ml-auto w-full max-w-[420px] h-[236px] rounded-md overflow-hidden bg-surface border border-border">
              {programs.map((program) => {
                const isActive = program.slug === currentSlug;
                return (
                  <div
                    key={program.slug}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-[var(--ease-studio)] ${
                      isActive ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-[1.02] z-0 pointer-events-none'
                    }`}
                  >
                    <Image
                      src={program.imageUrl}
                      alt={`${program.title}: ${program.tagline}`}
                      width={program.imageWidth}
                      height={program.imageHeight}
                      sizes="420px"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                );
              })}
            </div>
          </MotionReveal>
        </div>

        <MotionStagger staggerDelay={0.06} className="mt-12 sm:mt-16 border-b border-border">
          <ul
            onMouseLeave={() => setActiveSlug(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setActiveSlug(null);
              }
            }}
          >
            {programs.map((program) => {
              const dimmed = activeSlug !== null && activeSlug !== program.slug;
              return (
                <li key={program.slug} className="border-t border-border">
                  <MotionStaggerItem y={14}>
                    <Link
                      href={`/programs/${program.slug}`}
                      onMouseEnter={() => setActiveSlug(program.slug)}
                      onFocus={() => setActiveSlug(program.slug)}
                      style={{ opacity: dimmed ? 0.45 : 1 }}
                      className="group w-full py-6 sm:py-7 grid grid-cols-12 items-center gap-2 md:gap-6 text-left transition-opacity duration-300 ease-[var(--ease-studio)]"
                    >
                      <span className="col-span-10 md:col-span-5 text-[22px] sm:text-[26px] md:text-[28px] font-light tracking-[-0.015em] text-ink transition-transform duration-300 ease-[var(--ease-studio)] [@media(hover:hover)_and_(pointer:fine)]:md:group-hover:translate-x-2">
                        {program.title}
                      </span>
                      <span className="col-span-11 md:col-span-6 order-last md:order-none text-sm sm:text-base font-light leading-snug text-muted">
                        {program.tagline}
                      </span>
                      <span className="col-span-2 md:col-span-1 flex justify-end text-muted group-hover:text-ink transition-colors">
                        <CollinsArrow direction="right" className="w-4 h-4" />
                      </span>
                    </Link>
                  </MotionStaggerItem>
                </li>
              );
            })}
          </ul>
        </MotionStagger>

        <MotionReveal delay={0.08} className="mt-6">
          <Link
            href="/programs"
            className="group inline-flex items-center gap-2.5 text-sm font-light text-ink hover:text-muted transition-colors py-2 min-h-[44px]"
          >
            <span>All Solutions (11)</span>
            <CollinsArrow direction="right" className="w-3.5 h-3.5" />
          </Link>
        </MotionReveal>
      </div>
    </section>
  );
};
