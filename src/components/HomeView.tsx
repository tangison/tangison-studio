import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  CASE_STUDIES,
  HERO_HEADLINE,
  INSIGHT_STORIES,
  PROGRAMS,
  SHOWREEL_CHAPTERS,
  TRUSTED_CLIENTS,
} from '../data/studioData';
import { getNextSlideIndex } from '../utils/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { CaseArtwork, ClientLogoMark, StoryArtwork } from './EditorialArtwork';
import { AppRoute } from './Header';

interface HomeViewProps {
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: (programSlug?: string) => void;
}

const EXPO_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const QUAD_OUT: [number, number, number, number] = [0.215, 0.61, 0.355, 1];

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [activeArtSlide, setActiveArtSlide] = useState(0);
  const [hoveredProgram, setHoveredProgram] = useState<string | null>(null);
  const [failedReelIds, setFailedReelIds] = useState<Record<string, boolean>>({});
  const [failedProgramSlugs, setFailedProgramSlugs] = useState<Record<string, boolean>>({});

  const caseTrackRef = useRef<HTMLDivElement>(null);
  const reelWrapperRef = useRef<HTMLDivElement>(null);
  const darkBandRef = useRef<HTMLDivElement>(null);

  const featuredPrograms = PROGRAMS.slice(0, 4);
  const activeProgramPreview =
    PROGRAMS.find((p) => p.slug === hoveredProgram) ?? featuredPrograms[0];
  const activeReel = SHOWREEL_CHAPTERS[activeReelIdx];
  const currentStory = INSIGHT_STORIES[activeArtSlide];
  const mobileFeaturedCases = CASE_STUDIES.slice(0, 5);

  // Subtle scroll expansion (0.94 -> 1.0) on desktop; zero cramped shrinkage on phones
  const { scrollYProgress: reelScroll } = useScroll({
    target: reelWrapperRef,
    offset: ['start 96%', 'center 55%'],
  });
  const smoothReelScroll = useSpring(reelScroll, { stiffness: 120, damping: 24 });
  const reelScale = useTransform(smoothReelScroll, [0, 1], [0.94, 1]);

  // Continuous live scroll background morph (#f8f8f7 -> #140700)
  const { scrollYProgress: bandScroll } = useScroll({
    target: darkBandRef,
    offset: ['start 96%', 'start 66%'],
  });
  const pageMorphBg = useTransform(bandScroll, [0, 0.35, 0.72], ['#f8f8f7', '#26211e', '#140700']);
  const programsMutedColor = useTransform(bandScroll, [0, 0.35, 0.72], ['#5e5855', '#d0d0c8', '#d0d0c8']);
  const programsTextColor = useTransform(bandScroll, [0, 0.35, 0.72], ['#140700', '#f8f8f7', '#f8f8f7']);
  const darkBandText = useTransform(bandScroll, [0, 0.35, 0.72], ['#140700', '#f8f8f7', '#f8f8f7']);

  // Pure image slide rotation (no visible buttons, progress sliders, or overlaid captions)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveReelIdx((idx) => (idx + 1) % SHOWREEL_CHAPTERS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const scrollCases = (direction: 'left' | 'right') => {
    const el = caseTrackRef.current;
    if (!el) return;
    const delta = direction === 'right' ? 420 : -420;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <motion.div style={{ backgroundColor: pageMorphBg }}>
      {/* Hero Section: Single-Line Uppercase Lockup + Landscape Client Logos + Clean Image Slider */}
      <section className="text-[#140700] pt-24 sm:pt-32 md:pt-44 pb-8 sm:pb-12 md:pb-16 px-4 sm:px-6 md:px-12 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EXPO_OUT }}
            className="font-editorial text-[clamp(22px,6.4vw,88px)] leading-[1.02] tracking-[-0.04em] font-medium uppercase whitespace-nowrap text-[#140700] select-none"
          >
            {HERO_HEADLINE}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EXPO_OUT }}
            className="mt-10 sm:mt-14 md:mt-20 w-full max-w-4xl"
          >
            <p className="text-[13px] font-medium text-[#5e5855] mb-5 sm:mb-6">Trusted by</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 sm:gap-y-6 gap-x-6 sm:gap-x-8 items-center">
              {TRUSTED_CLIENTS.map((client, idx) => (
                <motion.a
                  key={client.id}
                  href={client.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={client.name}
                  title={client.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.18 + idx * 0.03,
                    ease: EXPO_OUT,
                  }}
                  className="group flex items-center justify-center py-2"
                >
                  <ClientLogoMark logoUrl={client.logoUrl} name={client.name} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Pure Sliding Image Showcase — zero visible buttons, sliders, or captions */}
          <motion.div
            ref={reelWrapperRef}
            style={{ scale: reelScale }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: EXPO_OUT }}
            className="mt-10 sm:mt-14 md:mt-16 w-full max-w-[1320px] will-change-transform"
          >
            <div
              data-testid="hero-showcase"
              role="region"
              aria-label="The Tangison Studio visual showcase"
              className="rounded-[12px] sm:rounded-[16px] overflow-hidden bg-[#140700] shadow-[0px_21px_13px_0px_rgba(0,0,0,0.06),0px_9px_9px_0px_rgba(0,0,0,0.1)]"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
                {failedReelIds[activeReel.id] ? (
                  <div className="w-full h-full flex items-center justify-center p-8 bg-[#140700] text-[#f8f8f7]">
                    <p className="font-editorial text-2xl sm:text-3xl font-medium tracking-[-0.02em]">
                      {activeReel.title}
                    </p>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeReel.id}
                      src={activeReel.imageUrl}
                      alt={`${activeReel.title} — ${activeReel.caption}`}
                      width={1320}
                      height={742}
                      fetchPriority={activeReelIdx === 0 ? 'high' : 'auto'}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedReelIds((prev) => ({ ...prev, [activeReel.id]: true }))
                      }
                      initial={{ opacity: 0.35 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.65, ease: EXPO_OUT }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Section: 11 Ways We Help */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EXPO_OUT }}
              className="lg:col-span-6 max-w-md"
            >
              <motion.h2
                style={{ color: programsTextColor }}
                className="font-editorial text-[28px] sm:text-[34px] md:text-[42px] leading-[1.08] tracking-[-0.025em] font-medium"
              >
                Eleven ways we help brands clarify, build, and add intelligence.
              </motion.h2>
              <div className="mt-6 sm:mt-7">
                <a
                  href="/programs"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'programs' });
                  }}
                  className="collins-btn inline-flex items-center px-6 py-2.5 rounded-full bg-[#140700] text-white text-[13px] font-medium hover:bg-[#0d9488] cursor-pointer"
                >
                  Explore Capabilities
                </a>
              </div>
            </motion.div>

            {/* Studio Worktable Preview — clean image without overlay text or scrim */}
            <div className="hidden lg:block lg:col-span-6">
              <div className="ml-auto w-full max-w-[440px] h-[248px] rounded-[14px] overflow-hidden bg-[#140700]/5">
                {failedProgramSlugs[activeProgramPreview.slug] ? (
                  <div className="w-full h-full flex items-center justify-center p-6 bg-[#eaeae4] text-[#140700]">
                    <p className="font-editorial text-xl font-medium">
                      {activeProgramPreview.title}
                    </p>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeProgramPreview.slug}
                      src={activeProgramPreview.imageUrl}
                      alt={`${activeProgramPreview.title}: ${activeProgramPreview.tagline}`}
                      width={440}
                      height={248}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedProgramSlugs((prev) => ({
                          ...prev,
                          [activeProgramPreview.slug]: true,
                        }))
                      }
                      initial={{ opacity: 0.45 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.45 }}
                      transition={{ duration: 0.28, ease: EXPO_OUT }}
                      className={`w-full h-full object-cover ${
                        activeProgramPreview.imageUrl?.includes('client_')
                          ? 'object-top'
                          : 'object-center'
                      }`}
                    />
                  </AnimatePresence>
                )}
              </div>
            </div>
          </div>

          <ul
            onMouseLeave={() => setHoveredProgram(null)}
            className="mt-12 sm:mt-16 md:mt-20 border-b border-[#d0d0c8]/60"
          >
            {featuredPrograms.map((program, idx) => {
              const dimmed = hoveredProgram !== null && hoveredProgram !== program.slug;
              return (
                <motion.li
                  key={program.slug}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.04,
                    ease: EXPO_OUT,
                  }}
                  className="border-t border-[#d0d0c8]/60"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredProgram(program.slug)}
                    onClick={() => onNavigate({ page: 'programs', slug: program.slug })}
                    style={{
                      opacity: dimmed ? 0.35 : 1,
                      transition: `opacity 0.24s ${QUAD_OUT.join(',')}`,
                    }}
                    className="group w-full py-5 sm:py-6 md:py-7 grid grid-cols-12 items-center gap-2 md:gap-6 text-left cursor-pointer"
                  >
                    <motion.span
                      style={{ color: programsTextColor }}
                      className="col-span-10 md:col-span-5 text-lg sm:text-xl md:text-2xl font-normal transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:translate-x-2"
                    >
                      {program.title}
                    </motion.span>
                    <motion.span
                      style={{ color: programsMutedColor }}
                      className="col-span-11 md:col-span-6 order-last md:order-none text-[13px] sm:text-sm leading-snug transition-colors duration-200"
                    >
                      {program.tagline}
                    </motion.span>
                    <motion.span
                      style={{ color: programsMutedColor }}
                      className="col-span-2 md:col-span-1 flex justify-end transition-colors group-hover:text-[#140700]"
                    >
                      <CollinsArrow direction="right" className="w-4 h-4" />
                    </motion.span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          <div className="mt-5 sm:mt-6">
            <motion.a
              href="/programs"
              style={{ color: programsTextColor }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'programs' });
              }}
              className="group inline-flex items-center gap-2 text-[13px] font-medium hover:opacity-70 transition-opacity cursor-pointer py-2"
            >
              <span>All Capabilities (11)</span>
              <CollinsArrow direction="right" className="w-3.5 h-3.5" />
            </motion.a>
          </div>
        </div>
      </section>

      {/* Dark Band Wrapper: Our Work & Insights */}
      <motion.div
        ref={darkBandRef}
        data-surface="dark-band"
        style={{ color: darkBandText }}
      >
        {/* Our Work Section */}
        <section className="py-16 sm:py-24 md:py-32">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EXPO_OUT }}
              className="max-w-md"
            >
              <h2 className="font-editorial text-[28px] sm:text-[34px] md:text-[42px] leading-[1.08] tracking-[-0.025em] font-medium">
                Digital systems and brands built for organizations across Africa and beyond.
              </h2>
              <div className="mt-6 sm:mt-7">
                <a
                  href="/case-studies"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'case-studies' });
                  }}
                  className="collins-btn inline-flex items-center px-6 py-2.5 rounded-full bg-[#f8f8f7] text-[#140700] text-[13px] font-medium hover:bg-white cursor-pointer"
                >
                  Explore All Work
                </a>
              </div>
            </motion.div>

            {/* Desktop/tablet carousel arrows only — mobile uses a clean vertical feed */}
            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Scroll case studies left"
                onClick={() => scrollCases('left')}
                className="group w-10 h-10 rounded-full border border-white/25 inline-flex items-center justify-center text-[#f8f8f7] hover:bg-white hover:border-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
              >
                <CollinsArrow direction="left" className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll case studies right"
                onClick={() => scrollCases('right')}
                className="group w-10 h-10 rounded-full border border-white/25 inline-flex items-center justify-center text-[#f8f8f7] hover:bg-white hover:border-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
              >
                <CollinsArrow direction="right" className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Stacked Vertical Case Cards (zero horizontal slider slop, zero overlaid scrims) */}
          <div className="sm:hidden mt-10 px-4 flex flex-col gap-5">
            {mobileFeaturedCases.map((study) => (
              <button
                key={study.slug}
                type="button"
                onClick={() => onNavigate({ page: 'case-studies', slug: study.slug })}
                className="group rounded-[14px] overflow-hidden bg-[#1e120b] border border-white/10 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <div className="h-[210px] w-full overflow-hidden">
                  <CaseArtwork study={study} />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-white/70 tabular-nums">
                      {study.discipline} · {study.year}
                    </p>
                    <p className="text-[17px] font-medium text-white mt-0.5 truncate">
                      {study.title}
                    </p>
                  </div>
                  <CollinsArrow direction="up-right" className="w-4 h-4 text-white/85 shrink-0" />
                </div>
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate({ page: 'case-studies' })}
              className="w-full py-3 rounded-full border border-white/25 text-[13px] font-medium text-white hover:bg-white hover:text-[#140700] transition-colors cursor-pointer"
            >
              View All Client Work ({CASE_STUDIES.length})
            </button>
          </div>

          {/* Desktop Horizontal Editorial Showcase Track — screenshots stay crisp above clean card footers */}
          <div
            ref={caseTrackRef}
            style={{ perspective: '1200px' }}
            className="hidden sm:flex mt-14 md:mt-16 items-end gap-5 overflow-x-auto no-scrollbar px-6 md:px-12 lg:pl-[max(3rem,calc((100vw-1280px)/2+3rem))]"
          >
            {CASE_STUDIES.map((study, idx) => {
              const heightClass =
                study.heightVariant === 'tall'
                  ? 'h-[320px] md:h-[360px]'
                  : study.heightVariant === 'medium'
                  ? 'h-[280px] md:h-[310px]'
                  : 'h-[250px] md:h-[275px]';

              return (
                <motion.button
                  key={study.slug}
                  type="button"
                  initial={{
                    opacity: 0,
                    y: 26,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: EXPO_OUT,
                  }}
                  onClick={() => onNavigate({ page: 'case-studies', slug: study.slug })}
                  className="group shrink-0 w-[290px] md:w-[320px] rounded-[16px] overflow-hidden bg-[#1b1008] border border-white/10 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white will-change-transform"
                >
                  <div className={`w-full ${heightClass} overflow-hidden`}>
                    <CaseArtwork
                      study={study}
                      className="group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex items-end justify-between gap-3 bg-[#1b1008]">
                    <div className="min-w-0">
                      <p className="text-[13px] text-white/75 mb-0.5 tabular-nums truncate">
                        {study.discipline} · {study.year}
                      </p>
                      <p className="text-base font-medium text-white truncate">{study.title}</p>
                    </div>
                    <CollinsArrow direction="up-right" className="w-4 h-4 text-white/90 shrink-0" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Insights Section — Clean Artwork without overlaid buttons/gradients */}
        <section className="px-4 sm:px-6 md:px-12 pb-16 sm:pb-24">
          <div
            style={{ backgroundColor: currentStory.bannerBg }}
            className="max-w-[1360px] mx-auto rounded-[14px] sm:rounded-[16px] overflow-hidden text-[#f8f8f7] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[540px]">
              <div className="lg:col-span-5 p-6 sm:p-8 md:p-12 flex flex-col justify-between">
                <div>
                  <h2 className="font-editorial text-[28px] sm:text-[36px] md:text-[44px] leading-[1.08] tracking-[-0.025em] font-medium text-white">
                    Notes from the studio.
                  </h2>
                  <p className="text-base sm:text-lg font-medium text-white mt-5 leading-snug">
                    {currentStory.title}
                  </p>
                  <p className="text-sm text-white/80 mt-2.5 leading-relaxed max-w-sm">
                    {currentStory.excerpt}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'arts-culture', slug: currentStory.slug })
                      }
                      className="collins-btn px-5 py-2.5 rounded-full bg-[#f8f8f7] text-[#140700] text-[13px] font-medium hover:bg-white cursor-pointer"
                    >
                      Read Note
                    </button>
                    <a
                      href="/arts-culture"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate({ page: 'arts-culture' });
                      }}
                      className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-white/85 hover:text-white transition-colors"
                    >
                      <span>All Insights</span>
                      <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="pt-8 mt-6 border-t border-white/12 flex items-center justify-between gap-4">
                  <span className="text-xs font-medium tabular-nums text-white/75">
                    0{activeArtSlide + 1} / 0{INSIGHT_STORIES.length}
                  </span>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label="Previous insight"
                      onClick={() =>
                        setActiveArtSlide(
                          getNextSlideIndex(activeArtSlide, INSIGHT_STORIES.length, 'prev')
                        )
                      }
                      className="group w-10 h-10 rounded-full border border-white/30 inline-flex items-center justify-center text-white/85 hover:bg-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
                    >
                      <CollinsArrow direction="left" className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next insight"
                      onClick={() =>
                        setActiveArtSlide(
                          getNextSlideIndex(activeArtSlide, INSIGHT_STORIES.length, 'next')
                        )
                      }
                      className="group w-10 h-10 rounded-full border border-white/30 inline-flex items-center justify-center text-white/85 hover:bg-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
                    >
                      <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-4 sm:p-6 lg:py-5 lg:pr-5 flex">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'arts-culture', slug: currentStory.slug })
                  }
                  aria-label={`Read note: ${currentStory.title}`}
                  className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-full rounded-[12px] sm:rounded-[14px] overflow-hidden bg-[#140700]/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStory.slug}
                      initial={{ opacity: 0.4 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.4 }}
                      transition={{ duration: 0.4, ease: EXPO_OUT }}
                      className="w-full h-full"
                    >
                      <StoryArtwork story={currentStory} className="w-full h-full" />
                    </motion.div>
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    </motion.div>
  );
};
