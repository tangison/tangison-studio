import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { CASE_STUDIES, CaseStudyDiscipline } from '../data/studioData';
import { filterCaseStudies, getAdjacentCaseStudy } from '../utils/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { CaseArtwork } from './EditorialArtwork';
import { AppRoute } from './Header';

interface CaseStudiesViewProps {
  selectedSlug?: string;
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: () => void;
}

const DISCIPLINES: CaseStudyDiscipline[] = [
  'All',
  'Brand Identity',
  'Digital Platform',
  'Strategy & Systems',
  'Applied AI',
];

const EXPO_OUT: [number, number, number, number] = [0.19, 1, 0.22, 1];

export const CaseStudiesView: React.FC<CaseStudiesViewProps> = ({
  selectedSlug,
  onNavigate,
  onOpenInquiry,
}) => {
  const [discipline, setDiscipline] = useState<CaseStudyDiscipline>('All');

  if (selectedSlug) {
    const { current, next } = getAdjacentCaseStudy(selectedSlug);
    const study = current ?? CASE_STUDIES[0];
    const nextStudy = next ?? CASE_STUDIES[0];

    return (
      <article className="bg-[#140700] text-[#f8f8f7] pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-12">
        <div className="max-w-[1160px] mx-auto">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'case-studies' })}
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#f8f8f7]/70 hover:text-white transition-colors cursor-pointer mb-10"
          >
            <CollinsArrow direction="left" className="w-3.5 h-3.5" />
            <span>All Client Work</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EXPO_OUT }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-2 text-xs text-[#f8f8f7]/65 mb-4">
                <span>{study.client}</span>
                <span aria-hidden="true">·</span>
                <span>{study.discipline}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{study.year}</span>
              </div>
              <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.04] tracking-[-0.03em] font-medium">
                {study.title}
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-[#f8f8f7]/85 mt-6">
                {study.summary}
              </p>

              <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-white/12">
                {study.outcomes.map((outcome) => (
                  <div key={outcome.label}>
                    <p className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white tabular-nums">
                      {outcome.value}
                    </p>
                    <p className="text-xs text-[#f8f8f7]/65 mt-1">{outcome.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 space-y-8">
                <div>
                  <h2 className="text-xs uppercase tracking-[0.12em] text-[#f8f8f7]/60 mb-2.5">
                    The Challenge
                  </h2>
                  <p className="text-base leading-relaxed text-[#f8f8f7]/85">{study.challenge}</p>
                </div>
                <div>
                  <h2 className="text-xs uppercase tracking-[0.12em] text-[#f8f8f7]/60 mb-2.5">
                    The Solution
                  </h2>
                  <p className="text-base leading-relaxed text-[#f8f8f7]/85">
                    {study.transformation}
                  </p>
                </div>
                <div>
                  <h2 className="text-xs uppercase tracking-[0.12em] text-[#f8f8f7]/60 mb-3">
                    Scope &amp; Craft
                  </h2>
                  <p className="text-sm text-[#f8f8f7]/75">{study.services.join(' · ')}</p>
                </div>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="collins-btn px-6 py-3 rounded-full bg-white text-[#140700] text-xs font-medium hover:bg-[#0d9488] hover:text-white cursor-pointer"
                >
                  Start a similar project
                </button>
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="collins-btn inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-xs font-medium text-white hover:border-white hover:bg-white hover:text-[#140700]"
                  >
                    <span>Visit live site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EXPO_OUT }}
              className="lg:col-span-5"
            >
              <div className="h-[460px] md:h-[540px] rounded-[16px] overflow-hidden border border-white/10">
                <CaseArtwork study={study} />
              </div>
            </motion.div>
          </div>

          <div className="mt-20 pt-10 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-[0.12em] text-[#f8f8f7]/60">
              Next Client Project
            </span>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'case-studies', slug: nextStudy.slug })}
              className="group inline-flex items-center gap-3 font-editorial text-2xl md:text-3xl font-medium text-white hover:opacity-75 transition-opacity cursor-pointer"
            >
              <span>{nextStudy.title}</span>
              <CollinsArrow direction="right" className="w-5 h-5" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  const visibleStudies = filterCaseStudies(CASE_STUDIES, discipline);

  return (
    <section className="bg-[#140700] text-[#f8f8f7] pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-12 min-h-[75vh]">
      <div className="max-w-[1160px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#f8f8f7]/65 mb-3">Our Work</p>
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium">
              Selected client systems built to ship and scale.
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-white/5 p-1 rounded-full">
            {DISCIPLINES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setDiscipline(item)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  discipline === item
                    ? 'bg-[#f8f8f7] text-[#140700]'
                    : 'text-[#f8f8f7]/75 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{ perspective: '1200px' }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleStudies.map((study, idx) => (
            <motion.button
              key={study.slug}
              type="button"
              initial={{
                opacity: 0,
                y: 28,
                rotateX: 12,
                clipPath: 'inset(8% 0% 0% 0% round 16px)',
              }}
              animate={{
                opacity: 1,
                y: 0,
                rotateX: 0,
                clipPath: 'inset(0% 0% 0% 0% round 16px)',
              }}
              transition={{
                duration: 0.75,
                delay: Math.min(idx * 0.06, 0.32),
                ease: EXPO_OUT,
              }}
              onClick={() => onNavigate({ page: 'case-studies', slug: study.slug })}
              className="group relative h-[410px] rounded-[16px] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              <CaseArtwork
                study={study}
                className="group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-white/75 mb-1">
                    {study.discipline} · {study.year}
                  </p>
                  <p className="font-editorial text-2xl font-medium text-white">{study.title}</p>
                </div>
                <CollinsArrow direction="up-right" className="w-4 h-4 text-white/85" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
