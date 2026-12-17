'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { ExternalLink, Monitor, Pause, Play, RotateCcw, Smartphone } from 'lucide-react';
import { calculateScrollDurationSec, clampScrollOffset } from '@/lib/studioLogic';
import type { WorkCapture } from '@/lib/workManifest';

interface BrowserFrameProps {
  clientName: string;
  domain: string;
  liveUrl: string;
  desktopCapture: WorkCapture;
  mobileCapture?: WorkCapture | null;
  accentHex?: string;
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

export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  clientName,
  domain,
  liveUrl,
  desktopCapture,
  mobileCapture,
  accentHex = '#0f766e',
}) => {
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [playingDemo, setPlayingDemo] = useState(false);
  const [touchAutoPlaying, setTouchAutoPlaying] = useState(false);
  const [touchPlayedOnce, setTouchPlayedOnce] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [manualOffsetPx, setManualOffsetPx] = useState<number | null>(null);
  const [maxOffsetPx, setMaxOffsetPx] = useState(0);
  const [scrollDurationSec, setScrollDurationSec] = useState(10);

  const viewportRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const touchStartYRef = useRef<number | null>(null);
  const touchStartOffsetRef = useRef<number>(0);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const activeCapture =
    viewMode === 'mobile' && mobileCapture ? mobileCapture : desktopCapture;

  const recalcBounds = useCallback(() => {
    const vp = viewportRef.current;
    const inner = innerRef.current;
    if (!vp || !inner) return;
    const vpH = vp.clientHeight;
    const imgH = inner.offsetHeight;
    const nextMax = Math.max(0, Math.round(imgH - vpH));
    setMaxOffsetPx(nextMax);
    setScrollDurationSec(calculateScrollDurationSec(imgH, vpH));
    setManualOffsetPx((prev) =>
      prev === null ? null : clampScrollOffset(prev, nextMax)
    );
  }, []);

  useEffect(() => {
    recalcBounds();
    const vp = viewportRef.current;
    const inner = innerRef.current;
    if (!vp || !inner || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => recalcBounds());
    ro.observe(vp);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [recalcBounds, viewMode, activeCapture.path]);

  // Trigger a single auto-scroll playthrough when visible on touch devices (unless reduced motion)
  useEffect(() => {
    if (reducedMotion || touchPlayedOnce || hasInteracted || maxOffsetPx <= 0) {
      return;
    }
    const isTouchPrimary = window.matchMedia?.('(hover: none)').matches ?? false;
    const vp = viewportRef.current;
    if (!isTouchPrimary || !vp || typeof IntersectionObserver === 'undefined') {
      return;
    }

    let resetTimer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setTouchPlayedOnce(true);
          setTouchAutoPlaying(true);
          resetTimer = window.setTimeout(() => {
            setTouchAutoPlaying(false);
          }, scrollDurationSec * 1000 + 600);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );
    observer.observe(vp);
    return () => {
      observer.disconnect();
      if (resetTimer) window.clearTimeout(resetTimer);
    };
  }, [reducedMotion, touchPlayedOnce, hasInteracted, maxOffsetPx, scrollDurationSec]);

  // Non-passive wheel handler so wheeling inside BrowserFrame scrolls cleanly and returns control cleanly at boundaries
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const onWheel = (e: WheelEvent) => {
      if (maxOffsetPx <= 0) return;
      const current = manualOffsetPx ?? 0;
      const next = clampScrollOffset(current + e.deltaY, maxOffsetPx);
      if (next !== current) {
        e.preventDefault();
        setHasInteracted(true);
        setPlayingDemo(false);
        setTouchAutoPlaying(false);
        setManualOffsetPx(next === 0 ? null : next);
      }
    };
    vp.addEventListener('wheel', onWheel, { passive: false });
    return () => vp.removeEventListener('wheel', onWheel);
  }, [maxOffsetPx, manualOffsetPx]);

  const handleModeSwitch = (mode: 'desktop' | 'mobile') => {
    setViewMode(mode);
    setManualOffsetPx(null);
    setHovered(false);
    setPlayingDemo(false);
    setTouchAutoPlaying(false);
  };

  const handleToggleAutoScroll = () => {
    if (maxOffsetPx <= 0) return;
    setHasInteracted(true);
    setTouchAutoPlaying(false);
    if (playingDemo) {
      setPlayingDemo(false);
      setManualOffsetPx(null);
    } else {
      setManualOffsetPx(null);
      setPlayingDemo(true);
    }
  };

  const handleResetTop = () => {
    setPlayingDemo(false);
    setTouchAutoPlaying(false);
    setHovered(false);
    setManualOffsetPx(0);
    window.setTimeout(() => setManualOffsetPx(null), 50);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (maxOffsetPx <= 0) return;
    const vpH = viewportRef.current?.clientHeight ?? 480;
    const current = manualOffsetPx ?? 0;
    let next: number | null = null;

    if (e.key === 'ArrowDown') {
      next = clampScrollOffset(current + 120, maxOffsetPx);
    } else if (e.key === 'ArrowUp') {
      next = clampScrollOffset(current - 120, maxOffsetPx);
    } else if (e.key === 'PageDown') {
      next = clampScrollOffset(current + Math.round(vpH * 0.85), maxOffsetPx);
    } else if (e.key === 'PageUp') {
      next = clampScrollOffset(current - Math.round(vpH * 0.85), maxOffsetPx);
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = maxOffsetPx;
    }

    if (next !== null) {
      e.preventDefault();
      setHasInteracted(true);
      setPlayingDemo(false);
      setTouchAutoPlaying(false);
      setManualOffsetPx(next === 0 ? null : next);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartYRef.current = e.touches[0].clientY;
    touchStartOffsetRef.current = manualOffsetPx ?? 0;
    setTouchAutoPlaying(false);
    setPlayingDemo(false);
    setHasInteracted(true);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartYRef.current === null || e.touches.length !== 1 || maxOffsetPx <= 0) {
      return;
    }
    const deltaY = touchStartYRef.current - e.touches[0].clientY;
    const next = clampScrollOffset(touchStartOffsetRef.current + deltaY, maxOffsetPx);
    setManualOffsetPx(next === 0 ? null : next);
  };

  const handleTouchEnd = () => {
    touchStartYRef.current = null;
  };

  const autoActive =
    !reducedMotion &&
    manualOffsetPx === null &&
    (playingDemo || hovered || focused || touchAutoPlaying);
  const targetOffsetPx =
    manualOffsetPx !== null ? manualOffsetPx : autoActive ? maxOffsetPx : 0;

  const transitionCss = reducedMotion
    ? 'transform 0.01ms linear'
    : manualOffsetPx !== null
    ? 'transform 0.16s cubic-bezier(0.22, 1, 0.36, 1)'
    : autoActive
    ? `transform ${scrollDurationSec}s ease-in-out`
    : 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)';

  return (
    <div data-testid="browser-frame" data-view-mode={viewMode} className="w-full">
      <div className="rounded-2xl border border-white/14 bg-[#1a130e] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        {/* Browser chrome header */}
        <div className="px-4 py-3 border-b border-white/12 bg-[#140d09] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.06] border border-white/10 text-xs text-white/80 truncate max-w-[260px] sm:max-w-sm">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: accentHex }}
                aria-hidden="true"
              />
              <span className="truncate">https://{domain}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {maxOffsetPx > 0 && !reducedMotion && (
              <button
                type="button"
                aria-pressed={playingDemo}
                onClick={handleToggleAutoScroll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-xl border border-white/15 bg-white/[0.06] text-xs font-light text-white hover:bg-white hover:text-[#140700] transition-colors cursor-pointer"
              >
                {playingDemo ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause scroll</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Auto-scroll</span>
                  </>
                )}
              </button>
            )}

            {mobileCapture && (
              <div
                role="group"
                aria-label="Preview viewport size"
                className="inline-flex items-center gap-1 bg-white/[0.06] p-1 rounded-xl border border-white/10"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'desktop'}
                  onClick={() => handleModeSwitch('desktop')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'desktop'
                      ? 'bg-[#f8f8f7] text-[#140700]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'mobile'}
                  onClick={() => handleModeSwitch('mobile')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    viewMode === 'mobile'
                      ? 'bg-[#f8f8f7] text-[#140700]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Mobile</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Scrollable screen canvas */}
        <div className={viewMode === 'mobile' ? 'p-4 sm:p-8 bg-[#0e0906]' : 'bg-[#0e0906]'}>
          <div
            ref={viewportRef}
            tabIndex={0}
            role="region"
            aria-label={`Scrollable screenshot of ${clientName} website`}
            data-testid="browser-frame-viewport"
            data-reduced-motion={reducedMotion ? 'true' : 'false'}
            data-scroll-offset={targetOffsetPx}
            data-max-offset={maxOffsetPx}
            data-scroll-duration={scrollDurationSec}
            onMouseEnter={() => {
              setHovered(true);
              setHasInteracted(true);
            }}
            onMouseLeave={() => {
              setHovered(false);
            }}
            onFocus={() => {
              setFocused(true);
              setHasInteracted(true);
            }}
            onBlur={() => setFocused(false)}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={`relative overflow-hidden select-none focus:outline-2 focus:outline-[#5eead4] focus:outline-offset-[-2px] cursor-ns-resize ${
              viewMode === 'mobile'
                ? 'max-w-[350px] mx-auto w-full aspect-[9/16] rounded-[28px] border-[6px] border-[#2e2722] shadow-2xl'
                : 'w-full aspect-[16/10]'
            }`}
          >
            <div
              ref={innerRef}
              data-testid="browser-frame-track"
              style={{
                transform: `translate3d(0, -${targetOffsetPx}px, 0)`,
                transition: transitionCss,
                willChange: 'transform',
              }}
              className="w-full"
            >
              <Image
                key={activeCapture.path}
                src={activeCapture.path}
                alt={`Full-page capture of ${clientName} on ${viewMode}`}
                width={activeCapture.width}
                height={activeCapture.height}
                sizes={viewMode === 'mobile' ? '350px' : '(max-width: 1200px) 100vw, 1120px'}
                priority
                onLoad={recalcBounds}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-light text-[#f8f8f7]/75">
          Hover, wheel-scroll, or click Auto-scroll ({viewMode === 'mobile' ? '390px mobile' : '1440px desktop'} capture).
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {(manualOffsetPx !== null && manualOffsetPx > 0) || playingDemo ? (
            <button
              type="button"
              onClick={handleResetTop}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full border border-white/20 text-xs font-light text-white hover:bg-white hover:text-[#140700] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset scroll</span>
            </button>
          ) : null}
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="collins-btn inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-white text-[#140700] text-xs font-normal hover:bg-[#0f766e] hover:text-white"
          >
            <span>Visit live site</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
