import React from 'react';
import Image from 'next/image';
import type { CaseStudyItem } from '@/content/cases';
import type { InsightStoryItem } from '@/content/insights';
import type { TrustedClientItem } from '@/lib/site';

interface CaseArtworkProps {
  study: CaseStudyItem;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export const CaseArtwork: React.FC<CaseArtworkProps> = ({
  study,
  className = '',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px',
  priority = false,
}) => {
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
        <span className="ml-2 text-[11px] text-white/80 truncate">
          {study.liveUrl?.replace(/^https?:\/\/(www\.)?/, '')}
        </span>
      </div>
      <div className="relative w-full flex-1 min-h-0 rounded-b-[10px] overflow-hidden border border-white/10 shadow-xl bg-[#140700]">
        <Image
          src={study.imageUrl}
          alt={`${study.title} live website screenshot`}
          width={study.imageWidth}
          height={study.imageHeight}
          sizes={sizes}
          priority={priority}
          className="w-full h-full object-cover object-top"
        />
      </div>
    </div>
  );
};

interface StoryArtworkProps {
  story: InsightStoryItem;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export const StoryArtwork: React.FC<StoryArtworkProps> = ({
  story,
  className = '',
  sizes = '(max-width: 768px) 100vw, 680px',
  priority = false,
}) => {
  return (
    <Image
      src={story.imageUrl}
      alt={`${story.title}: ${story.subtitle}`}
      width={story.imageWidth}
      height={story.imageHeight}
      sizes={sizes}
      priority={priority}
      className={`w-full h-full object-cover ${className}`}
    />
  );
};

interface ClientLogoMarkProps {
  client: TrustedClientItem;
}

export const ClientLogoMark: React.FC<ClientLogoMarkProps> = ({ client }) => {
  const isMendozer = client.id === 'mendozer';

  return (
    <Image
      src={client.logoUrl}
      alt={`${client.name} logo`}
      width={client.width}
      height={client.height}
      className={`w-auto object-contain transition-[filter,opacity,transform] duration-200 ${
        isMendozer
          ? 'h-9 sm:h-11 max-w-[170px] sm:max-w-[196px] brightness-0 opacity-95 group-hover:opacity-100'
          : 'h-8 sm:h-10 max-w-[155px] sm:max-w-[178px] grayscale contrast-[1.85] brightness-75 opacity-95 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 group-hover:opacity-100'
      }`}
    />
  );
};
