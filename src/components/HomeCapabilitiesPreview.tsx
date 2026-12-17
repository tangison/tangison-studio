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
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const activePreview = programs.find((p) => p.slug === hoveredSlug) ?? programs[0];

  return (
    <section className="py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-14 lg:px-[98px] bg-[#f8f8f7] text-[#140700]">
      <div className="max-w-[1244px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <MotionReveal className="lg:col-span-6 max-w-sm">
            <p className="text-sm sm:text-base font-light text-[#5e5855]">
              Capabilities
            </p>
            <h2 className="font-editorial text-[30px] sm:text-[34px] md:text-[38px] leading-[1.06] tracking-[-0.02em] font-normal text-[#140700] mt-2">
              Eleven ways we build brands and software.
            </h2>
            <div className="mt-6 sm:mt-7">
              <Link
                href="/programs"
                className="collins-btn inline-flex items-center px-6 py-2.5 min-h-[44px] rounded-full bg-[#140700] text-[#f8f8f7] text-[13px] font-normal hover:bg-[#0f766e]"
              >
                Explore Capabilities
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="hidden lg:block lg:col-span-6">
            <div className="ml-auto w-full max-w-[420px] h-[236px] rounded-[16px] overflow-hidden bg-[#eaeae4] border border-[#e3e3dc]">
              <Image
                src={activePreview.imageUrl}
                alt={`${activePreview.title}: ${activePreview.tagline}`}
                width={activePreview.imageWidth}
                height={activePreview.imageHeight}
                sizes="420px"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-opacity duration-500 ease-[var(--view-transition-easing)] ${
                  activePreview.imageUrl.includes('/clients/') ? 'object-top' : 'object-center'
                }`}
              />
            </div>
          </MotionReveal>
        </div>

        <MotionStagger staggerDelay={0.07} className="mt-14 sm:mt-20 border-b border-[#e3e3dc]">
          <ul onMouseLeave={() => setHoveredSlug(null)}>
            {programs.map((program) => {
              const dimmed = hoveredSlug !== null && hoveredSlug !== program.slug;
              return (
                <li key={program.slug} className="border-t border-[#e3e3dc]">
                  <MotionStaggerItem y={16}>
                    <Link
                      href={`/programs/${program.slug}`}
                      onMouseEnter={() => setHoveredSlug(program.slug)}
                      style={{ opacity: dimmed ? 0.42 : 1 }}
                      className="group w-full py-6 sm:py-7 md:py-8 grid grid-cols-12 items-center gap-2 md:gap-6 text-left transition-opacity duration-300 ease-[var(--view-transition-easing)]"
                    >
                      <span className="col-span-10 md:col-span-5 text-[22px] sm:text-[26px] md:text-[28px] font-light tracking-[-0.015em] text-[#140700] transition-transform duration-300 ease-[var(--view-transition-easing)] [@media(hover:hover)_and_(pointer:fine)]:md:group-hover:translate-x-2">
                        {program.title}
                      </span>
                      <span className="col-span-11 md:col-span-6 order-last md:order-none text-sm sm:text-base font-light leading-snug text-[#5e5855]">
                        {program.tagline}
                      </span>
                      <span className="col-span-2 md:col-span-1 flex justify-end text-[#5e5855] group-hover:text-[#140700] transition-colors">
                        <CollinsArrow direction="right" className="w-4 h-4" />
                      </span>
                    </Link>
                  </MotionStaggerItem>
                </li>
              );
            })}
          </ul>
        </MotionStagger>

        <MotionReveal delay={0.1} className="mt-6">
          <Link
            href="/programs"
            className="group inline-flex items-center gap-2.5 text-sm font-light text-[#140700] hover:text-[#0f766e] transition-colors py-2 min-h-[44px]"
          >
            <span>All Capabilities (11)</span>
            <CollinsArrow direction="right" className="w-3.5 h-3.5" />
          </Link>
        </MotionReveal>
      </div>
    </section>
  );
};
