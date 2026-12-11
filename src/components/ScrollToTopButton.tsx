'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { evaluateScrollToTopVisibility } from '@/lib/studioLogic';
import { useCookieConsent } from './CookieContext';
import { STUDIO_EASE } from './MotionReveal';

const IDLE_PAUSE_MS = 350;

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { bannerOpen } = useCookieConsent();
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const prevScrollYRef = useRef(0);
  const scrollingUpRef = useRef(false);
  const idleTimerRef = useRef<number | null>(null);

  const syncVisibility = (currentY: number, scrollingUp: boolean, isIdlePaused: boolean) => {
    if (typeof window === 'undefined') return;
    const viewportHeight = window.innerHeight || 900;
    const scrollHeight = document.documentElement?.scrollHeight ?? 0;

    const nextVisible = evaluateScrollToTopVisibility({
      scrollY: currentY,
      viewportHeight,
      scrollHeight,
      scrollingUp,
      isIdlePaused,
    });
    setVisible(nextVisible);
  };

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const delta = latest - prevScrollYRef.current;
    if (delta < -4) {
      scrollingUpRef.current = true;
    } else if (delta > 4) {
      scrollingUpRef.current = false;
    }
    prevScrollYRef.current = latest;

    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
    }

    syncVisibility(latest, scrollingUpRef.current, false);

    idleTimerRef.current = window.setTimeout(() => {
      syncVisibility(window.scrollY, scrollingUpRef.current, true);
    }, IDLE_PAUSE_MS);
  });

  useEffect(() => {
    return () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-to-top"
          type="button"
          data-testid="scroll-to-top-button"
          aria-label="Scroll to top"
          onClick={handleScrollTop}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
          transition={{ duration: reducedMotion ? 0.15 : 0.22, ease: STUDIO_EASE }}
          style={{ willChange: reducedMotion ? 'opacity' : 'transform, opacity' }}
          className={`group fixed right-4 sm:right-6 z-40 w-11 h-11 min-h-[44px] min-w-[44px] rounded-full bg-[#140700]/92 backdrop-blur-[10px] text-[#f8f8f7] border border-white/15 shadow-[0_8px_24px_rgba(20,7,0,0.22)] hover:bg-[#0f766e] hover:border-[#0f766e] transition-[background-color,border-color,transform] duration-200 active:scale-[0.97] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e] ${
            bannerOpen ? 'bottom-[196px] sm:bottom-[190px]' : 'bottom-5 sm:bottom-6'
          }`}
        >
          <ArrowUp
            className="w-4 h-4 transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
