import React, { useState } from 'react';
import { CaseStudyItem, InsightStoryItem } from '../data/studioData';

interface CaseArtworkProps {
  study: CaseStudyItem;
  className?: string;
}

export const CaseArtwork: React.FC<CaseArtworkProps> = ({ study, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (study.imageUrl && !imgError) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden select-none p-3 sm:p-3.5 flex flex-col justify-start ${className}`}
        style={{ backgroundColor: study.posterTheme.bg }}
      >
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-t-[10px] bg-black/40 border border-white/10 border-b-0"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/35" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
          <span className="ml-2 text-xs text-white/75 truncate">
            {study.liveUrl?.replace(/^https?:\/\/(www\.)?/, '')}
          </span>
        </div>
        <div className="w-full flex-1 min-h-0 rounded-b-[10px] overflow-hidden border border-white/10 shadow-xl bg-[#140700]">
          <img
            src={study.imageUrl}
            alt={`${study.title} live website screenshot`}
            width={1200}
            height={750}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  const { bg, fg } = study.posterTheme;
  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex items-center justify-center p-6 ${className}`}
      style={{ backgroundColor: bg, color: fg }}
    >
      <p className="font-editorial text-2xl font-medium tracking-[-0.02em] text-center">
        {study.title}
      </p>
    </div>
  );
};

interface StoryArtworkProps {
  story: InsightStoryItem;
  className?: string;
}

export const StoryArtwork: React.FC<StoryArtworkProps> = ({ story, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (story.imageUrl && !imgError) {
    return (
      <img
        src={story.imageUrl}
        alt={`${story.title}: ${story.subtitle}`}
        width={1200}
        height={900}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none flex items-center justify-center p-8 ${className}`}
      style={{ backgroundColor: story.artTheme.bg, color: story.artTheme.fg }}
    >
      <p className="font-editorial text-xl font-medium text-center">{story.title}</p>
    </div>
  );
};

interface ClientLogoMarkProps {
  logoUrl: string;
  name: string;
}

export const ClientLogoMark: React.FC<ClientLogoMarkProps> = ({ logoUrl, name }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#140700]">
        {name}
      </span>
    );
  }

  return (
    <img
      src={logoUrl}
      alt={`${name} logo`}
      width={160}
      height={36}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-8 sm:h-10 w-auto max-w-[155px] sm:max-w-[178px] object-contain grayscale contrast-200 brightness-90 opacity-95 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 group-hover:opacity-100 transition-[filter,opacity] duration-200"
    />
  );
};
