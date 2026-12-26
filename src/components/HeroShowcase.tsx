'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import type { HeroFilmAsset } from '@/lib/site';

interface HeroShowcaseProps {
  film: HeroFilmAsset;
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  mq?.addEventListener?.('change', callback);
  return () => mq?.removeEventListener?.('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ film }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [manualPaused, setManualPaused] = useState(false);
  const [hasUserStarted, setHasUserStarted] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const shouldShowVideo = !reducedMotion || hasUserStarted;
  const isPaused = manualPaused;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldShowVideo) return;

    if (isPaused) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay may be blocked by strict browser policies; poster remains visible.
        });
      }
    }
  }, [isPaused, shouldShowVideo]);

  const handleTogglePlayback = () => {
    if (!shouldShowVideo) {
      setHasUserStarted(true);
      setManualPaused(false);
      return;
    }
    setManualPaused((prev) => !prev);
  };

  return (
    <div
      data-testid="hero-showcase"
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      data-film-paused={isPaused || !shouldShowVideo ? 'true' : 'false'}
      role="region"
      aria-label="The Tangison Studio film"
      className="relative w-full overflow-hidden bg-ink"
    >
      <div className="relative w-full aspect-[16/9] max-h-[82vh] overflow-hidden bg-ink">
        {shouldShowVideo ? (
          <video
            ref={videoRef}
            data-testid="hero-film-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={film.posterUrl}
            width={film.width}
            height={film.height}
            aria-label={film.alt}
            className="w-full h-full object-cover"
          >
            <source src={film.webmUrl} type="video/webm" />
            <source src={film.mp4Url} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={film.posterUrl}
            alt={film.alt}
            width={1280}
            height={720}
            priority
            sizes="100vw"
            className="w-full h-full object-cover"
          />
        )}

        <button
          type="button"
          onClick={handleTogglePlayback}
          aria-label={isPaused || !shouldShowVideo ? 'Play studio film' : 'Pause studio film'}
          data-testid="hero-film-toggle"
          className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 inline-flex items-center justify-center w-11 h-11 min-h-[44px] min-w-[44px] rounded-full bg-ink border border-white/25 text-white hover:opacity-85 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
        >
          {isPaused || !shouldShowVideo ? (
            <Play className="w-4 h-4 translate-x-[1px]" aria-hidden="true" />
          ) : (
            <Pause className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
};
