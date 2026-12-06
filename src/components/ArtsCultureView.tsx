import React from 'react';
import { motion } from 'motion/react';
import { INSIGHT_STORIES } from '../data/studioData';
import { CollinsArrow } from './CollinsArrow';
import { StoryArtwork } from './EditorialArtwork';
import { AppRoute } from './Header';

interface ArtsCultureViewProps {
  selectedSlug?: string;
  onNavigate: (route: AppRoute) => void;
}

const EXPO_OUT: [number, number, number, number] = [0.19, 1, 0.22, 1];

export const ArtsCultureView: React.FC<ArtsCultureViewProps> = ({
  selectedSlug,
  onNavigate,
}) => {
  if (selectedSlug) {
    const story =
      INSIGHT_STORIES.find((s) => s.slug === selectedSlug) ?? INSIGHT_STORIES[0];

    return (
      <article className="bg-[#f8f8f7] text-[#140700] pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-12 min-h-[75vh]">
        <div className="max-w-[960px] mx-auto">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'arts-culture' })}
            className="group inline-flex items-center gap-2 text-xs font-medium text-[#5e5855] hover:text-[#140700] transition-colors cursor-pointer mb-10"
          >
            <CollinsArrow direction="left" className="w-3.5 h-3.5" />
            <span>All Insights</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-[#5e5855] mb-4">
            <span>{story.kicker}</span>
            <span aria-hidden="true">·</span>
            <span>{story.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{story.readTime}</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EXPO_OUT }}
            className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium"
          >
            {story.title}
          </motion.h1>
          <p className="text-lg md:text-xl text-[#5e5855] mt-5 max-w-2xl leading-relaxed">
            {story.subtitle}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 24, clipPath: 'inset(6% 0% 0% 0% round 16px)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
            transition={{ duration: 0.8, delay: 0.1, ease: EXPO_OUT }}
            className="mt-10 h-[360px] md:h-[520px] rounded-[16px] overflow-hidden bg-[#d0d0c8]"
          >
            <StoryArtwork story={story} />
          </motion.div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-8 space-y-6">
              {story.essay.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-[1.75] text-[#140700]/85">
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className="md:col-span-4 md:border-l md:border-[#d0d0c8] md:pl-8">
              <h2 className="text-xs uppercase tracking-[0.12em] text-[#5e5855] mb-4">
                Note Details
              </h2>
              <ul className="space-y-2.5 text-sm text-[#140700]/80">
                {story.credits.map((credit) => (
                  <li key={credit}>{credit}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </article>
    );
  }

  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-12 min-h-[75vh]">
      <div className="max-w-[1160px] mx-auto">
        <div className="max-w-xl pb-12 border-b border-[#d0d0c8]">
          <p className="text-xs font-medium text-[#5e5855] mb-3">Insights &amp; Journal</p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium">
            Notes from the studio.
          </h1>
          <p className="text-base text-[#5e5855] mt-4 leading-relaxed">
            Essays on brand clarity, polytechnic training partnerships, self-hosted intelligence,
            and software engineering from Windhoek.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {INSIGHT_STORIES.map((story, idx) => (
            <motion.button
              key={story.slug}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: idx * 0.08, ease: EXPO_OUT }}
              onClick={() => onNavigate({ page: 'arts-culture', slug: story.slug })}
              className="group text-left flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#140700]"
            >
              <div className="w-full h-[320px] rounded-[16px] overflow-hidden bg-[#d0d0c8]">
                <StoryArtwork
                  story={story}
                  className="group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                />
              </div>
              <div className="pt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#5e5855] mb-1.5">
                    {story.kicker} · {story.dateLabel} · {story.readTime}
                  </p>
                  <h2 className="font-editorial text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[#140700] group-hover:opacity-70 transition-opacity">
                    {story.title}
                  </h2>
                  <p className="text-sm text-[#5e5855] mt-2 leading-relaxed line-clamp-2">
                    {story.excerpt}
                  </p>
                </div>
                <CollinsArrow
                  direction="up-right"
                  className="w-4 h-4 text-[#5e5855] group-hover:text-[#140700] shrink-0 mt-6"
                />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
