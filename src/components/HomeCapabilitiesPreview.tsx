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
    <section className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-12 bg-[#f8f8f7] text-[#140700]">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <MotionReveal className="lg:col-span-6 max-w-md">
            <h2 className="font-editorial text-[28px] sm:text-[34px] md:text-[42px] leading-[1.08] tracking-[-0.025em] font-medium text-[#140700]">
              Eleven ways we build brands and software.
            </h2>
            <div className="mt-6 sm:mt-7">
              <Link
                href="/programs"
                className="collins-btn inline-flex items-center px-6 py-2.5 min-h-[44px] rounded-full bg-[#140700] text-white text-[13px] font-medium hover:bg-[#0f766e]"
              >
                Explore capabilities and pricing
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="hidden lg:block lg:col-span-6">
            <div className="ml-auto w-full max-w-[440px] h-[248px] rounded-[14px] overflow-hidden bg-[#eaeae4] border border-[#e3e3dc]">
              <Image
                src={activePreview.imageUrl}
                alt={`${activePreview.title}: ${activePreview.tagline}`}
                width={activePreview.imageWidth}
                height={activePreview.imageHeight}
                sizes="440px"
                className={`w-full h-full object-cover transition-opacity duration-300 ${
                  activePreview.imageUrl.includes('/clients/') ? 'object-top' : 'object-center'
                }`}
              />
            </div>
          </MotionReveal>
        </div>

        <MotionStagger staggerDelay={0.06} className="mt-12 sm:mt-16 border-b border-[#d0d0c8]">
          <ul onMouseLeave={() => setHoveredSlug(null)}>
            {programs.map((program) => {
              const dimmed = hoveredSlug !== null && hoveredSlug !== program.slug;
              return (
                <li key={program.slug} className="border-t border-[#d0d0c8]">
                  <MotionStaggerItem y={14}>
                    <Link
                      href={`/programs/${program.slug}`}
                      onMouseEnter={() => setHoveredSlug(program.slug)}
                      style={{ opacity: dimmed ? 0.42 : 1 }}
                      className="group w-full py-5 sm:py-6 md:py-7 grid grid-cols-12 items-center gap-2 md:gap-6 text-left transition-opacity duration-200"
                    >
                      <span className="col-span-10 md:col-span-5 text-lg sm:text-xl md:text-2xl font-normal text-[#140700] transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:md:group-hover:translate-x-2">
                        {program.title}
                      </span>
                      <span className="col-span-11 md:col-span-6 order-last md:order-none text-sm leading-snug text-[#5e5855]">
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

        <MotionReveal delay={0.1} className="mt-5 sm:mt-6">
          <Link
            href="/programs"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[#140700] hover:text-[#0f766e] transition-colors py-2 min-h-[44px]"
          >
            <span>View all 11 capabilities &amp; pricing</span>
            <CollinsArrow direction="right" className="w-3.5 h-3.5" />
          </Link>
        </MotionReveal>
      </div>
    </section>
  );
};
