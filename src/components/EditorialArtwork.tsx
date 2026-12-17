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
      className={`relative w-full h-full overflow-hidden select-none bg-[#1d1d1d] ${className}`}
      style={{ backgroundColor: study.posterTheme.bg }}
    >
      <Image
        src={study.imageUrl}
        alt={`${study.title} live website screenshot`}
        width={study.imageWidth}
        height={study.imageHeight}
        sizes={sizes}
        priority={priority}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-[50%_18%]"
      />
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
    <div
      className="relative w-full h-full overflow-hidden bg-[#1d1d1d]"
      style={{ backgroundColor: story.bannerBg }}
    >
      <Image
        src={story.imageUrl}
        alt={`${story.title}: ${story.subtitle}`}
        width={story.imageWidth}
        height={story.imageHeight}
        sizes={sizes}
        priority={priority}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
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
      referrerPolicy="no-referrer"
      className={`w-auto object-contain transition-[filter,opacity,transform] duration-300 ease-[var(--view-transition-easing)] ${
        isMendozer
          ? 'h-6 sm:h-7 max-w-[120px] sm:max-w-[136px] brightness-0 opacity-80 group-hover:opacity-100'
          : 'h-6 sm:h-7 max-w-[116px] sm:max-w-[132px] grayscale contrast-[1.7] brightness-75 opacity-80 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 group-hover:opacity-100'
      }`}
    />
  );
};
