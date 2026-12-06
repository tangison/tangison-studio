import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { Pause, Play } from 'lucide-react';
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

const EXPO_OUT: [number, number, number, number] = [0.19, 1, 0.22, 1];
const QUAD_OUT: [number, number, number, number] = [0.215, 0.61, 0.355, 1];

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenInquiry }) => {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reelProgress, setReelProgress] = useState(28);
  const [activeArtSlide, setActiveArtSlide] = useState(0);
  const [artProgress, setArtProgress] = useState(0);
  const [hoveredProgram, setHoveredProgram] = useState<string | null>(null);

  const caseTrackRef = useRef<HTMLDivElement>(null);
  const reelWrapperRef = useRef<HTMLDivElement>(null);
  const darkBandRef = useRef<HTMLDivElement>(null);

  const featuredPrograms = PROGRAMS.slice(0, 4);
  const activeProgramPreview =
    PROGRAMS.find((p) => p.slug === hoveredProgram) ?? featuredPrograms[0];
  const activeReel = SHOWREEL_CHAPTERS[activeReelIdx];
  const currentStory = INSIGHT_STORIES[activeArtSlide];

  // Showreel scroll expansion (0.84 -> 1.0)
  const { scrollYProgress: reelScroll } = useScroll({
    target: reelWrapperRef,
    offset: ['start 96%', 'center 52%'],
  });
  const smoothReelScroll = useSpring(reelScroll, { stiffness: 110, damping: 24 });
  const reelScale = useTransform(smoothReelScroll, [0, 1], [0.84, 1]);

  // Continuous live scroll background morph (#f8f8f7 -> #140700)
  const { scrollYProgress: bandScroll } = useScroll({
    target: darkBandRef,
    offset: ['start 96%', 'start 66%'],
  });
  const pageMorphBg = useTransform(bandScroll, [0, 0.35, 0.72], ['#f8f8f7', '#26211e', '#140700']);
  const programsMutedColor = useTransform(bandScroll, [0, 0.35, 0.72], ['#5e5855', '#d0d0c8', '#d0d0c8']);
  const programsTextColor = useTransform(bandScroll, [0, 0.35, 0.72], ['#140700', '#f8f8f7', '#f8f8f7']);
  const darkBandText = useTransform(bandScroll, [0, 0.35, 0.72], ['#140700', '#f8f8f7', '#f8f8f7']);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setReelProgress((prev) => {
        if (prev >= 100) {
          setActiveReelIdx((idx) => (idx + 1) % SHOWREEL_CHAPTERS.length);
          return 0;
        }
        return prev + 1.5;
      });
    }, 180);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setArtProgress((prev) => {
        if (prev >= 100) {
          setActiveArtSlide((i) => getNextSlideIndex(i, INSIGHT_STORIES.length, 'next'));
          return 0;
        }
        return prev + 1.25;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, []);

  const selectArtSlide = (idx: number) => {
    setActiveArtSlide(idx);
    setArtProgress(0);
  };

  const scrollCases = (direction: 'left' | 'right') => {
    const el = caseTrackRef.current;
    if (!el) return;
    const delta = direction === 'right' ? 420 : -420;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <motion.div style={{ backgroundColor: pageMorphBg }}>
      {/* Hero Section: Single-Line Uppercase Lockup + Real Client Logos */}
      <section className="text-[#140700] pt-36 md:pt-44 pb-10 md:pb-16 px-6 md:px-12 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EXPO_OUT }}
            className="font-editorial text-[clamp(24px,6.1vw,88px)] leading-[1.02] tracking-[-0.04em] font-medium uppercase whitespace-nowrap text-[#140700] select-none"
          >
            {HERO_HEADLINE}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22, ease: EXPO_OUT }}
            className="mt-14 md:mt-20 w-full max-w-4xl"
          >
            <p className="text-[12px] font-medium text-[#5e5855] mb-6">Trusted by</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-8 items-center">
              {TRUSTED_CLIENTS.map((client, idx) => (
                <motion.a
                  key={client.id}
                  href={client.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={client.name}
                  title={client.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.26 + idx * 0.04,
                    ease: EXPO_OUT,
                  }}
                  className="group flex items-center justify-center py-2.5"
                >
                  <ClientLogoMark logoUrl={client.logoUrl} name={client.name} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Scroll-Expanding Studio Reel */}
          <motion.div
            ref={reelWrapperRef}
            style={{ scale: reelScale }}
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.36, ease: EXPO_OUT }}
            className="mt-12 md:mt-16 w-full max-w-[1320px] will-change-transform"
          >
            <div
              role="region"
              aria-label="Studio showreel player"
              className="rounded-[16px] overflow-hidden bg-[#140700] shadow-[0px_21px_13px_0px_rgba(0,0,0,0.06),0px_9px_9px_0px_rgba(0,0,0,0.1)] group relative"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeReel.id}
                    src={activeReel.imageUrl}
                    alt={activeReel.title}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.35, scale: 1.06 }}
                    animate={{
                      opacity: 1,
                      scale: isPlaying ? [1.02, 1.055] : 1.0,
                      x: isPlaying ? [0, -8] : 0,
                    }}
                    exit={{ opacity: 0.35 }}
                    transition={{
                      opacity: { duration: 0.75, ease: EXPO_OUT },
                      scale: { duration: 11, ease: 'linear' },
                      x: { duration: 11, ease: 'linear' },
                    }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500"
                />
              </div>

              <div className="sm:hidden p-4 flex flex-col gap-3 text-left text-white bg-[#140700]">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-white/70">
                      {activeReel.subtitle}
                    </p>
                    <p className="font-editorial text-lg font-medium leading-tight text-white">
                      {activeReel.title}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
                    className="collins-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white text-[#140700] text-xs font-medium shrink-0 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-[2px] bg-white/25 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-150"
                      style={{ width: `${Math.min(100, reelProgress)}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {SHOWREEL_CHAPTERS.map((chap, idx) => (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => {
                          setActiveReelIdx(idx);
                          setReelProgress(0);
                        }}
                        aria-label={`Select chapter ${chap.title}`}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-medium tabular-nums cursor-pointer transition-colors ${
                          idx === activeReelIdx
                            ? 'bg-white text-[#140700]'
                            : 'bg-white/15 text-white/85'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex absolute inset-x-0 bottom-0 z-10 p-6 md:p-7 flex-col gap-3 text-left text-white opacity-95 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)]">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-white/75 mb-1">
                      {activeReel.subtitle}
                    </p>
                    <p className="font-editorial text-xl md:text-2xl font-medium leading-tight">
                      {activeReel.title}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
                    className="collins-btn inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#140700] text-xs font-medium hover:bg-white/90 cursor-pointer shrink-0"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Pause reel' : 'Play reel'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-[2px] bg-white/25 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-150"
                      style={{ width: `${Math.min(100, reelProgress)}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {SHOWREEL_CHAPTERS.map((chap, idx) => (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => {
                          setActiveReelIdx(idx);
                          setReelProgress(0);
                        }}
                        aria-label={`Play reel chapter ${chap.title}`}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium tabular-nums transition-colors cursor-pointer ${
                          idx === activeReelIdx
                            ? 'bg-white text-[#140700]'
                            : 'bg-white/15 text-white/85 hover:bg-white/25'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Section: 11 Ways We Help */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EXPO_OUT }}
              className="lg:col-span-6 max-w-md"
            >
              <motion.h2
                style={{ color: programsMutedColor }}
                className="text-xs font-sans font-medium tracking-[0.01em] mb-3"
              >
                Studio &amp; Intelligence
              </motion.h2>
              <motion.p
                style={{ color: programsTextColor }}
                className="font-editorial text-[32px] md:text-[42px] leading-[1.06] tracking-[-0.025em] font-medium"
              >
                Eleven ways we help brands clarify, build, and add intelligence.
              </motion.p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'programs' })}
                  className="collins-btn px-6 py-2.5 rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0d9488] cursor-pointer"
                >
                  Explore Capabilities
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInquiry()}
                  className="collins-btn px-5 py-2.5 rounded-full border border-[#140700]/25 text-[#140700] text-xs font-medium hover:bg-[#140700] hover:text-white cursor-pointer"
                >
                  Start a project
                </button>
              </div>
            </motion.div>

            {/* Studio Worktable / Client Capability Preview */}
            <div className="hidden lg:block lg:col-span-6">
              <div className="ml-auto w-full max-w-[440px] h-[240px] rounded-[14px] overflow-hidden bg-[#140700]/5 relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeProgramPreview.slug}
                    src={activeProgramPreview.imageUrl}
                    alt={activeProgramPreview.title}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.3, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.45, ease: EXPO_OUT }}
                    className={`w-full h-full object-cover ${
                      activeProgramPreview.imageUrl?.includes('client_')
                        ? 'object-top'
                        : 'object-center'
                    }`}
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between text-white">
                  <span className="text-xs font-medium">
                    {activeProgramPreview.index} · {activeProgramPreview.title}
                  </span>
                  <span className="text-[11px] text-white/75">{activeProgramPreview.pillar}</span>
                </div>
              </div>
            </div>
          </div>

          <ul
            onMouseLeave={() => setHoveredProgram(null)}
            className="mt-16 md:mt-20 border-b border-[#d0d0c8]/60"
          >
            {featuredPrograms.map((program, idx) => {
              const dimmed = hoveredProgram !== null && hoveredProgram !== program.slug;
              return (
                <motion.li
                  key={program.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.06,
                    ease: EXPO_OUT,
                  }}
                  className="border-t border-[#d0d0c8]/60"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredProgram(program.slug)}
                    onClick={() => onNavigate({ page: 'programs', slug: program.slug })}
                    style={{
                      opacity: dimmed ? 0.32 : 1,
                      transition: `opacity 0.5s ${QUAD_OUT.join(',')}`,
                    }}
                    className="group w-full py-6 md:py-7 grid grid-cols-1 md:grid-cols-12 items-baseline gap-2 md:gap-6 text-left cursor-pointer"
                  >
                    <motion.span
                      style={{ color: programsTextColor }}
                      className="md:col-span-5 text-xl md:text-2xl font-normal transition-transform duration-600 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-2"
                    >
                      {program.title}
                    </motion.span>
                    <motion.span
                      style={{ color: programsMutedColor }}
                      className="md:col-span-6 text-sm transition-colors duration-300"
                    >
                      {program.tagline}
                    </motion.span>
                    <motion.span
                      style={{ color: programsMutedColor }}
                      className="hidden md:flex md:col-span-1 justify-end transition-colors group-hover:text-[#140700]"
                    >
                      <CollinsArrow direction="right" className="w-4 h-4" />
                    </motion.span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          <div className="mt-6">
            <motion.button
              type="button"
              style={{ color: programsTextColor }}
              onClick={() => onNavigate({ page: 'programs' })}
              className="group inline-flex items-center gap-2 text-xs font-medium hover:opacity-70 transition-opacity cursor-pointer py-2"
            >
              <span>All Capabilities (11)</span>
              <CollinsArrow direction="right" className="w-3.5 h-3.5" />
            </motion.button>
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
        <section className="py-24 md:py-32">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, ease: EXPO_OUT }}
              className="max-w-md"
            >
              <h2 className="text-xs font-sans font-medium opacity-70 tracking-[0.01em] mb-3">
                Our Work
              </h2>
              <p className="font-editorial text-[32px] md:text-[42px] leading-[1.06] tracking-[-0.025em] font-medium">
                Digital systems and brands built for organizations across Africa and beyond.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'case-studies' })}
                  className="collins-btn px-6 py-2.5 rounded-full bg-[#f8f8f7] text-[#140700] text-xs font-medium hover:bg-white cursor-pointer"
                >
                  Explore All Work
                </button>
              </div>
            </motion.div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Scroll case studies left"
                onClick={() => scrollCases('left')}
                className="group w-10 h-10 rounded-full border border-white/25 inline-flex items-center justify-center text-[#f8f8f7] hover:bg-white hover:border-white hover:text-[#140700] transition-colors duration-300 cursor-pointer"
              >
                <CollinsArrow direction="left" className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll case studies right"
                onClick={() => scrollCases('right')}
                className="group w-10 h-10 rounded-full border border-white/25 inline-flex items-center justify-center text-[#f8f8f7] hover:bg-white hover:border-white hover:text-[#140700] transition-colors duration-300 cursor-pointer"
              >
                <CollinsArrow direction="right" className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Horizontal Editorial Showcase Track with Live Website Screenshots in Order */}
          <div
            ref={caseTrackRef}
            style={{ perspective: '1200px' }}
            className="mt-14 md:mt-16 flex items-end gap-5 overflow-x-auto no-scrollbar px-6 md:px-12 lg:pl-[max(3rem,calc((100vw-1280px)/2+3rem))]"
          >
            {CASE_STUDIES.map((study, idx) => {
              const heightClass =
                study.heightVariant === 'tall'
                  ? 'h-[390px] md:h-[460px]'
                  : study.heightVariant === 'medium'
                  ? 'h-[350px] md:h-[390px]'
                  : 'h-[310px] md:h-[340px]';

              return (
                <motion.button
                  key={study.slug}
                  type="button"
                  initial={{
                    opacity: 0,
                    y: 44,
                    rotateX: 16,
                    clipPath: 'inset(12% 0% 0% 0% round 16px)',
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    clipPath: 'inset(0% 0% 0% 0% round 16px)',
                  }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.85,
                    delay: Math.min(idx * 0.07, 0.35),
                    ease: EXPO_OUT,
                  }}
                  onClick={() => onNavigate({ page: 'case-studies', slug: study.slug })}
                  className={`group relative shrink-0 w-[260px] sm:w-[290px] md:w-[320px] ${heightClass} rounded-[16px] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white will-change-transform`}
                >
                  <CaseArtwork
                    study={study}
                    className="group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.12em] text-white/75 mb-1">
                        {study.discipline} · {study.year}
                      </p>
                      <p className="text-base font-medium text-white">{study.title}</p>
                    </div>
                    <CollinsArrow direction="up-right" className="w-4 h-4 text-white/90" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Insights Carousel Section */}
        <section className="px-6 md:px-12 pb-20 md:pb-24">
          <div
            style={{ backgroundColor: currentStory.bannerBg }}
            className="max-w-[1360px] mx-auto rounded-[16px] overflow-hidden text-[#f8f8f7] transition-colors duration-700 ease-[cubic-bezier(0.215,0.61,0.355,1)] border border-white/10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[580px]">
              <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between">
                <div aria-hidden="true" className="hidden lg:block" />

                <div className="py-8">
                  <h2 className="text-xs font-sans font-medium text-white/75 tracking-[0.01em] mb-3">
                    Insights
                  </h2>
                  <p className="font-editorial text-[36px] md:text-[44px] leading-[1.06] tracking-[-0.025em] font-medium text-white">
                    Notes from the studio.
                  </p>
                  <p className="text-sm text-white/80 mt-4 leading-relaxed max-w-sm">
                    {currentStory.excerpt}
                  </p>
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onNavigate({ page: 'arts-culture' })}
                      className="collins-btn px-6 py-2.5 rounded-full bg-[#f8f8f7] text-[#140700] text-xs font-medium hover:bg-white cursor-pointer"
                    >
                      Explore Insights
                    </button>
                  </div>
                </div>

                <div className="pt-8 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 flex-1 max-w-[260px]">
                    {INSIGHT_STORIES.map((story, idx) => (
                      <button
                        key={story.slug}
                        type="button"
                        aria-label={`View insight ${story.title}`}
                        onClick={() => selectArtSlide(idx)}
                        className="relative h-[2.5px] flex-1 rounded-full bg-white/30 overflow-hidden cursor-pointer hover:h-[4px] transition-all"
                      >
                        {idx === activeArtSlide && (
                          <span
                            className="absolute inset-y-0 left-0 bg-white rounded-full transition-all duration-100"
                            style={{ width: `${Math.max(10, Math.min(100, artProgress))}%` }}
                          />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label="previous insight slide"
                      onClick={() =>
                        selectArtSlide(
                          getNextSlideIndex(activeArtSlide, INSIGHT_STORIES.length, 'prev')
                        )
                      }
                      className="group w-9 h-9 rounded-full border border-white/30 inline-flex items-center justify-center text-white/85 hover:bg-white hover:text-[#140700] transition-colors duration-300 cursor-pointer"
                    >
                      <CollinsArrow direction="left" className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="next insight slide"
                      onClick={() =>
                        selectArtSlide(
                          getNextSlideIndex(activeArtSlide, INSIGHT_STORIES.length, 'next')
                        )
                      }
                      className="group w-9 h-9 rounded-full border border-white/30 inline-flex items-center justify-center text-white/85 hover:bg-white hover:text-[#140700] transition-colors duration-300 cursor-pointer"
                    >
                      <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 p-4 md:p-6 lg:py-5 lg:pr-5 flex">
                <div className="relative w-full min-h-[380px] lg:min-h-full rounded-[14px] overflow-hidden bg-[#140700]/20">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStory.slug}
                      initial={{ opacity: 0.2, scale: 1.04, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0.2, scale: 0.98, y: -12 }}
                      transition={{ duration: 0.65, ease: EXPO_OUT }}
                      className="w-full h-full"
                    >
                      <StoryArtwork story={currentStory} className="w-full h-full" />
                    </motion.div>
                  </AnimatePresence>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute left-5 bottom-5 right-5 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'arts-culture', slug: currentStory.slug })
                      }
                      className="group collins-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full backdrop-blur-md bg-white/22 border border-white/20 text-white text-xs font-medium hover:bg-white hover:text-[#140700] cursor-pointer text-left"
                    >
                      <span className="truncate max-w-[320px] sm:max-w-none">{currentStory.title}</span>
                      <CollinsArrow direction="up-right" className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    </motion.div>
  );
};
