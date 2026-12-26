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
      className={`relative w-full h-full overflow-hidden select-none bg-ink ${className}`}
      style={{ backgroundColor: study.posterTheme.bg }}
    >
      <Image
        src={study.imageUrl}
        alt={`Editorial studio plate for ${study.title}`}
        width={study.imageWidth}
        height={study.imageHeight}
        sizes={sizes}
        priority={priority}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-center"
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
      className="relative w-full h-full overflow-hidden bg-ink"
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
  const isTrulyTours = client.id === 'truly-tours-namibia';

  return (
    <Image
      src={client.logoUrl}
      alt={`${client.name} logo`}
      width={client.width}
      height={client.height}
      referrerPolicy="no-referrer"
      className={`w-auto object-contain transition-[filter,opacity,transform] duration-300 ease-[var(--ease-studio)] ${
        isMendozer
          ? 'h-6 sm:h-7 max-w-[120px] sm:max-w-[136px] brightness-0 opacity-80 group-hover:opacity-100'
          : isTrulyTours
          ? 'h-7 sm:h-8 max-w-[124px] sm:max-w-[140px] grayscale contrast-[1.15] opacity-85 group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100'
          : 'h-6 sm:h-7 max-w-[116px] sm:max-w-[132px] grayscale contrast-[1.7] brightness-75 opacity-80 group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100 group-hover:opacity-100'
      }`}
    />
  );
};
