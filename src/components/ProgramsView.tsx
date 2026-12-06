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
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  if (selectedSlug) {
    const program = getProgramBySlug(selectedSlug) ?? PROGRAMS[0];
    const linkedCase =
      CASE_STUDIES.find((c) => c.slug === program.featuredCaseStudySlug) ?? CASE_STUDIES[0];

    return (
      <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-14 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
        <div className="max-w-[1160px] mx-auto">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'programs' })}
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#5e5855] hover:text-[#140700] transition-colors cursor-pointer mb-8 sm:mb-10"
          >
            <CollinsArrow direction="left" className="w-3.5 h-3.5" />
            <span>All Capabilities (11)</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EXPO_OUT }}
              className="lg:col-span-7"
            >
              <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium">
                {program.title}
              </h1>
              <p className="font-editorial text-lg sm:text-xl md:text-2xl font-normal tracking-[-0.015em] text-[#5e5855] mt-3 sm:mt-4">
                {program.tagline}
              </p>

              <p className="text-base leading-relaxed text-[#140700]/85 mt-6 sm:mt-8 max-w-2xl">
                {program.summary}
              </p>

              <div className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#d0d0c8]">
                <h2 className="text-sm font-medium text-[#5e5855] mb-3">
                  When to deploy
                </h2>
                <p className="text-sm leading-relaxed text-[#140700]/85 max-w-xl">
                  {program.whenToUse}
                </p>
              </div>

              <div className="mt-8 sm:mt-10 pt-7 sm:pt-8 border-t border-[#d0d0c8]">
                <h2 className="text-sm font-medium text-[#5e5855] mb-4">
                  Core deliverables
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

              <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenInquiry(program.slug)}
                  className="collins-btn px-6 py-3 rounded-full bg-[#140700] text-white text-[13px] font-medium hover:bg-[#0d9488] cursor-pointer"
                >
                  Start a {program.title} brief
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: EXPO_OUT }}
              className="lg:col-span-5 space-y-8"
            >
              {program.imageUrl && (
                <div className="h-[220px] sm:h-[240px] rounded-[16px] overflow-hidden border border-[#eaeaea] bg-white">
                  {failedImages[program.slug] ? (
                    <div className="w-full h-full flex items-center justify-center p-6 bg-[#eaeae4] text-[#140700]">
                      <p className="font-editorial text-xl font-medium text-center">
                        {program.title}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={program.imageUrl}
                      alt={`${program.title} studio visual`}
                      width={460}
                      height={240}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [program.slug]: true }))
                      }
                      className={`w-full h-full object-cover ${
                        program.imageUrl.includes('client_') ? 'object-top' : 'object-center'
                      }`}
                    />
                  )}
                </div>
              )}

              <div>
                <p className="text-sm font-medium text-[#5e5855] mb-3.5">
                  Applied in client work
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'case-studies', slug: linkedCase.slug })}
                  className="group w-full rounded-[16px] overflow-hidden bg-[#140700] text-white text-left cursor-pointer border border-[#d0d0c8]"
                >
                  <div className="h-[220px] sm:h-[240px] overflow-hidden">
                    <CaseArtwork
                      study={linkedCase}
                      className="group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </div>
                  <div className="p-5 flex items-end justify-between gap-4 bg-[#140700]">
                    <div>
                      <p className="text-xs text-white/75 mb-1 tabular-nums">
                        {linkedCase.discipline} · {linkedCase.year}
                      </p>
                      <p className="font-editorial text-xl sm:text-2xl font-medium">{linkedCase.title}</p>
                    </div>
                    <CollinsArrow direction="right" className="w-4 h-4 text-white/85 shrink-0" />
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
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-14 sm:pt-28 sm:pb-16 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <div className="max-w-[1160px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 pb-10 sm:pb-12 border-b border-[#d0d0c8]">
          <div className="max-w-xl">
            <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium">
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
              className="mt-4 px-5 py-2 rounded-full border border-[#140700]/25 text-[13px] font-medium hover:bg-[#140700] hover:border-[#140700] hover:text-white transition-colors cursor-pointer"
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
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.25), ease: EXPO_OUT }}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredSlug(program.slug)}
                    onClick={() => onNavigate({ page: 'programs', slug: program.slug })}
                    style={{ opacity: dimmed ? 0.35 : 1 }}
                    className="group w-full py-5 sm:py-6 grid grid-cols-12 items-center gap-2 sm:gap-4 md:gap-6 text-left transition-opacity duration-200 cursor-pointer"
                  >
                    <span className="col-span-2 md:col-span-1 text-[13px] font-medium tabular-nums text-[#5e5855]">
                      {program.index}
                    </span>
                    <div className="hidden md:block md:col-span-2 h-14 rounded-lg overflow-hidden bg-[#eaeaea]">
                      {program.imageUrl && !failedImages[program.slug] ? (
                        <img
                          src={program.imageUrl}
                          alt={program.title}
                          width={160}
                          height={56}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [program.slug]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[11px] font-medium text-[#5e5855]">
                          {program.index}
                        </div>
                      )}
                    </div>
                    <span className="col-span-8 md:col-span-4 text-lg sm:text-xl md:text-2xl font-normal text-[#140700] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] md:group-hover:translate-x-2">
                      {program.title}
                    </span>
                    <span className="col-span-11 col-start-3 md:col-span-4 md:col-start-auto order-last md:order-none text-[13px] sm:text-sm text-[#5e5855]">
                      {program.tagline}
                    </span>
                    <span className="col-span-2 md:col-span-1 flex justify-end text-[#5e5855] group-hover:text-[#140700] transition-colors">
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
