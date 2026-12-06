import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { CASE_STUDIES, PROGRAMS } from '../data/studioData';
import { filterPrograms, getProgramBySlug } from '../utils/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { CaseArtwork } from './EditorialArtwork';
import { AppRoute } from './Header';

interface ProgramsViewProps {
  selectedSlug?: string;
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: (programSlug?: string) => void;
}

const EXPO_OUT: [number, number, number, number] = [0.19, 1, 0.22, 1];

export const ProgramsView: React.FC<ProgramsViewProps> = ({
  selectedSlug,
  onNavigate,
  onOpenInquiry,
}) => {
  const [query, setQuery] = useState('');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  if (selectedSlug) {
    const program = getProgramBySlug(selectedSlug) ?? PROGRAMS[0];
    const linkedCase =
      CASE_STUDIES.find((c) => c.slug === program.featuredCaseStudySlug) ?? CASE_STUDIES[0];

    return (
      <section className="bg-[#f8f8f7] text-[#140700] pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-12 min-h-[75vh]">
        <div className="max-w-[1160px] mx-auto">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'programs' })}
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#5e5855] hover:text-[#140700] transition-colors cursor-pointer mb-10"
          >
            <CollinsArrow direction="left" className="w-3.5 h-3.5" />
            <span>All Capabilities (11)</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EXPO_OUT }}
              className="lg:col-span-7"
            >
              <p className="text-xs font-medium tabular-nums text-[#5e5855] mb-3">
                {program.pillar} · Capability {program.index}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium">
                {program.title}
              </h1>
              <p className="font-editorial text-xl md:text-2xl font-normal tracking-[-0.015em] text-[#5e5855] mt-4">
                {program.tagline}
              </p>

              <p className="text-base leading-relaxed text-[#140700]/85 mt-8 max-w-2xl">
                {program.summary}
              </p>

              <div className="mt-10 pt-8 border-t border-[#d0d0c8]">
                <h2 className="text-xs uppercase tracking-[0.12em] text-[#5e5855] mb-3">
                  When to deploy
                </h2>
                <p className="text-sm leading-relaxed text-[#140700]/85 max-w-xl">
                  {program.whenToUse}
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#d0d0c8]">
                <h2 className="text-xs uppercase tracking-[0.12em] text-[#5e5855] mb-4">
                  Core Deliverables
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {program.deliverables.map((item) => (
                    <li
                      key={item}
                      className="py-3 px-4 rounded-xl border border-[#eaeaea] bg-white text-sm text-[#140700]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenInquiry(program.slug)}
                  className="collins-btn px-6 py-3 rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0d9488] cursor-pointer"
                >
                  Start a {program.title} brief
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24, rotateX: 8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EXPO_OUT }}
              className="lg:col-span-5 space-y-8"
            >
              {program.imageUrl && (
                <div className="h-[240px] rounded-[16px] overflow-hidden border border-[#eaeaea] bg-white">
                  <img
                    src={program.imageUrl}
                    alt={`${program.title} studio visual`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#5e5855] mb-4">
                  Applied in Client Work
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'case-studies', slug: linkedCase.slug })}
                  className="group relative w-full h-[320px] rounded-[16px] overflow-hidden text-left cursor-pointer"
                >
                  <CaseArtwork
                    study={linkedCase}
                    className="group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs text-white/75 mb-1">
                      {linkedCase.discipline} · {linkedCase.year}
                    </p>
                    <p className="font-editorial text-2xl font-medium">{linkedCase.title}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs mt-3 text-white/90 group-hover:underline">
                      <span>Read Case Study</span>
                      <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }

  const filtered = filterPrograms(PROGRAMS, query);

  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-12 min-h-[75vh]">
      <div className="max-w-[1160px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#d0d0c8]">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#5e5855] mb-3">Studio &amp; Intelligence</p>
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium">
              Eleven ways we help brands clarify, build, and add intelligence.
            </h1>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#5e5855] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              aria-label="Filter capabilities"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter capabilities..."
              className="w-full rounded-full border border-[#d0d0c8] bg-white pl-10 pr-4 py-2.5 text-sm text-[#140700] placeholder:text-[#7a7a7a] focus:outline-none focus:border-[#140700]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-editorial text-2xl text-[#5e5855]">
              No capabilities match &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 px-5 py-2 rounded-full border border-[#140700]/25 text-xs font-medium hover:bg-[#140700] hover:border-[#140700] hover:text-white transition-colors cursor-pointer"
            >
              Show all 11 capabilities
            </button>
          </div>
        ) : (
          <ul
            onMouseLeave={() => setHoveredSlug(null)}
            className="divide-y divide-[#d0d0c8] border-b border-[#d0d0c8]"
          >
            {filtered.map((program, idx) => {
              const dimmed = hoveredSlug !== null && hoveredSlug !== program.slug;
              return (
                <motion.li
                  key={program.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: Math.min(idx * 0.035, 0.3), ease: EXPO_OUT }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredSlug(program.slug)}
                    onClick={() => onNavigate({ page: 'programs', slug: program.slug })}
                    style={{ opacity: dimmed ? 0.35 : 1 }}
                    className="group w-full py-6 grid grid-cols-1 md:grid-cols-12 items-center gap-4 md:gap-6 text-left transition-opacity duration-300 cursor-pointer"
                  >
                    <span className="md:col-span-1 text-xs font-medium tabular-nums text-[#7a7a7a]">
                      {program.index}
                    </span>
                    <div className="hidden md:block md:col-span-2 h-14 rounded-lg overflow-hidden bg-[#eaeaea]">
                      {program.imageUrl && (
                        <img
                          src={program.imageUrl}
                          alt={program.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                    </div>
                    <span className="md:col-span-4 text-xl md:text-2xl font-normal text-[#140700] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-2">
                      {program.title}
                    </span>
                    <span className="md:col-span-4 text-sm text-[#5e5855]">
                      {program.tagline}
                    </span>
                    <span className="hidden md:flex md:col-span-1 justify-end text-[#5e5855] group-hover:text-[#140700] transition-colors">
                      <CollinsArrow direction="right" className="w-4 h-4" />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};
