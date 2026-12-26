'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { Search, X } from 'lucide-react';
import { INSIGHT_STORIES } from '@/content/insights';
import { TANGISON_CONTACT } from '@/lib/site';
import { evaluateHeadroomVisibility } from '@/lib/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { StoryArtwork } from './EditorialArtwork';
import { STUDIO_EASE } from './MotionReveal';
import { SearchDialog } from './SearchDialog';
import { WhatsAppStarter } from './WhatsAppStarter';

export const Header: React.FC = () => {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [inDarkSection, setInDarkSection] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenuButtonRef = useRef<HTMLButtonElement>(null);
  const menuDialogRef = useRef<HTMLDivElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const wasMenuOpenRef = useRef(false);
  const prevScrollYRef = useRef(0);
  const navVisibleRef = useRef(true);

  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const routeIsDark = pathname === '/case-studies' || pathname === '/programs';

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextVisible = evaluateHeadroomVisibility({
      scrollY: latest,
      previousScrollY: prevScrollYRef.current,
      currentlyVisible: navVisibleRef.current,
      menuOpen,
      searchOpen,
    });
    prevScrollYRef.current = latest;
    if (nextVisible !== navVisibleRef.current) {
      navVisibleRef.current = nextVisible;
      setNavVisible(nextVisible);
    }
  });

  useEffect(() => {
    prevScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;

    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const darkEls = document.querySelectorAll('[data-surface="dark-band"]');
      const overlapsDark = Array.from(darkEls).some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= 37 && rect.bottom > 37;
      });
      setInDarkSection(overlapsDark);
    };

    const rafId = window.requestAnimationFrame(() => {
      navVisibleRef.current = true;
      setNavVisible(true);
      onScroll();
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape' && menuOpen) {
        e.preventDefault();
        setMenuOpen(false);
      } else if (e.key === 'Tab' && menuOpen && menuDialogRef.current) {
        const focusables = Array.from(
          menuDialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      wasMenuOpenRef.current = true;
      window.requestAnimationFrame(() => closeMenuButtonRef.current?.focus());
    } else if (wasMenuOpenRef.current) {
      wasMenuOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [menuOpen]);

  const isDark = routeIsDark || inDarkSection;
  const textColor = isDark ? 'text-white' : 'text-ink';

  const surfaceClass = isDark
    ? scrolled
      ? 'bg-ink border-b border-white/15'
      : 'bg-transparent border-b border-transparent'
    : scrolled
    ? 'bg-white border-b border-border'
    : 'bg-transparent border-b border-transparent';

  const featuredStories = INSIGHT_STORIES.slice(0, 3);
  const headerShown = navVisible || menuOpen || searchOpen;

  return (
    <>
      <motion.header
        data-testid="site-header"
        data-nav-visible={headerShown ? 'true' : 'false'}
        aria-hidden={menuOpen || undefined}
        initial={false}
        animate={
          reducedMotion
            ? { y: 0, opacity: headerShown ? 1 : 0 }
            : { y: headerShown ? 0 : '-100%', opacity: 1 }
        }
        transition={{
          duration: reducedMotion ? 0.15 : 0.32,
          ease: STUDIO_EASE,
        }}
        style={{
          willChange: reducedMotion ? 'opacity' : 'transform',
        }}
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-[background-color,border-color] duration-250 ease-[var(--ease-studio)] ${
          !headerShown ? 'pointer-events-none' : ''
        } ${surfaceClass}`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-14 lg:px-[98px] h-16 md:h-[74px] flex items-center justify-between gap-4 sm:gap-8">
          <div className={`inline-flex items-center gap-2 sm:gap-2.5 shrink-0 ${textColor}`}>
            <Link
              href="/"
              aria-label="The Tangison Studio home"
              className="inline-flex items-center min-h-[44px] py-2 text-[11px] sm:text-[12px] tracking-[0.22em] uppercase font-normal whitespace-nowrap leading-none pt-[9px] transition-opacity duration-200 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              The
            </Link>
            <a
              href="https://tangison.com"
              rel="noopener noreferrer"
              aria-label="Tangison Technologies — visit tangison.com"
              className="inline-flex items-center min-h-[44px] py-2 transition-opacity duration-200 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              <Image
                src={
                  isDark
                    ? '/logos/tangison-wordmark-white.webp'
                    : '/logos/tangison-wordmark-ink.webp'
                }
                alt="Tangison"
                width={640}
                height={131}
                priority
                unoptimized
                className="h-[17px] sm:h-[20px] w-auto block select-none"
              />
            </a>
            <Link
              href="/"
              aria-label="The Tangison Studio home"
              className="inline-flex items-center min-h-[44px] py-2 text-[11px] sm:text-[12px] tracking-[0.22em] uppercase font-normal whitespace-nowrap leading-none pt-[9px] transition-opacity duration-200 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              Studio
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-navigation-dialog"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`group inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 cursor-pointer transition-opacity duration-200 hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${textColor}`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 28 12"
              className="w-[26px] h-[12px] overflow-visible"
              fill="currentColor"
            >
              <rect
                x="0"
                y="2"
                width="26"
                height="1.25"
                style={{
                  transformOrigin: '13px 6px',
                  transition: 'transform 0.32s var(--ease-studio)',
                  transform: menuOpen ? 'translateY(3.25px) rotate(45deg)' : 'none',
                }}
              />
              <rect
                x="0"
                y="8.5"
                width="26"
                height="1.25"
                style={{
                  transformOrigin: '13px 6px',
                  transition: 'transform 0.32s var(--ease-studio)',
                  transform: menuOpen ? 'translateY(-3.25px) rotate(-45deg)' : 'none',
                }}
              />
            </svg>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuDialogRef}
            id="site-navigation-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.42, ease: STUDIO_EASE }}
            className="fixed inset-0 z-50 bg-ink text-white overflow-y-auto"
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-14 lg:px-[98px] min-h-[100dvh] flex flex-col justify-between py-4 md:py-5">
              <div className="flex items-center justify-between h-12 md:h-[46px]">
                <div className="inline-flex items-center gap-2 sm:gap-2.5 text-white shrink-0">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    aria-label="The Tangison Studio home"
                    className="inline-flex items-center min-h-[44px] py-2 text-[11px] sm:text-[12px] tracking-[0.22em] uppercase font-normal whitespace-nowrap leading-none pt-[9px] transition-opacity hover:opacity-70"
                  >
                    The
                  </Link>
                  <a
                    href="https://tangison.com"
                    rel="noopener noreferrer"
                    aria-label="Tangison Technologies — visit tangison.com"
                    className="inline-flex items-center min-h-[44px] py-2 transition-opacity hover:opacity-70"
                  >
                    <Image
                      src="/logos/tangison-wordmark-white.webp"
                      alt="Tangison"
                      width={640}
                      height={131}
                      unoptimized
                      className="h-[17px] sm:h-[20px] w-auto block select-none"
                    />
                  </a>
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    aria-label="The Tangison Studio home"
                    className="inline-flex items-center min-h-[44px] py-2 text-[11px] sm:text-[12px] tracking-[0.22em] uppercase font-normal whitespace-nowrap leading-none pt-[9px] transition-opacity hover:opacity-70"
                  >
                    Studio
                  </Link>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    ref={searchButtonRef}
                    type="button"
                    aria-label="Search site (Ctrl+K)"
                    onClick={() => {
                      setMenuOpen(false);
                      setSearchOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-3 py-2 min-h-[44px] text-xs font-light text-muted-on-ink hover:text-white transition-colors cursor-pointer"
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Search</span>
                  </button>

                  <button
                    ref={closeMenuButtonRef}
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setMenuOpen(false)}
                    className="p-2 min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center text-white hover:opacity-65 transition-opacity cursor-pointer"
                  >
                    <X className="w-5 h-5 stroke-[1.5]" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 py-8 md:py-14 items-center">
                <div className="lg:col-span-7 flex flex-col items-start gap-6">
                  <nav
                    aria-label="Primary studio sections"
                    className="flex flex-col items-start gap-1 sm:gap-2 collins-sibling-dim"
                  >
                    {[
                      { label: 'Case Studies', href: '/case-studies' },
                      { label: 'Solutions', href: '/programs' },
                      { label: 'Insights', href: '/insights' },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="font-editorial text-4xl sm:text-5xl md:text-[64px] leading-[1.06] tracking-[-0.02em] font-normal text-left text-white py-0.5"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>

                  <div className="flex flex-wrap items-center gap-5 sm:gap-7 pt-4">
                    <Link
                      href="/contact"
                      onClick={() => setMenuOpen(false)}
                      className="collins-btn px-7 py-3 min-h-[44px] inline-flex items-center rounded-full bg-white text-ink text-[13px] font-medium whitespace-nowrap"
                    >
                      Work with us
                    </Link>
                    <nav aria-label="Secondary studio links" className="flex flex-wrap items-center gap-x-6 gap-y-2 collins-sibling-dim">
                      {[
                        { label: 'About', href: '/about' },
                        { label: 'Careers', href: '/careers' },
                        { label: 'FAQ', href: '/faq' },
                        { label: 'Brand', href: '/brand' },
                      ].map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="text-sm font-light text-white min-h-[44px] inline-flex items-center"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </nav>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-4 collins-sibling-dim">
                  {featuredStories.map((story) => (
                    <Link
                      key={story.slug}
                      href={`/insights/${story.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center gap-4 sm:gap-5 text-left p-2 -mx-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-md overflow-hidden shrink-0 bg-ink border border-white/15">
                        <StoryArtwork
                          story={story}
                          sizes="112px"
                          className="group-hover:scale-105 transition-transform duration-500 ease-[var(--ease-studio)]"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-light text-muted-on-ink mb-1 truncate">
                          {story.kicker}
                        </p>
                        <p className="text-[14px] sm:text-[15px] font-light leading-snug text-white line-clamp-2">
                          {story.title}
                        </p>
                      </div>
                      <CollinsArrow
                        direction="right"
                        className="w-4 h-4 text-muted-on-ink group-hover:text-white shrink-0"
                      />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pt-5 border-t border-white/15">
                <WhatsAppStarter inputId="menu-whatsapp" variant="menu" />

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] font-light text-muted-on-ink collins-sibling-dim">
                  <a
                    href={TANGISON_CONTACT.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center hover:text-white"
                  >
                    tangison.com
                  </a>
                  <a
                    href={TANGISON_CONTACT.oryxUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center hover:text-white"
                  >
                    oryxinstitute.org
                  </a>
                  <Link href="/sitemap" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center hover:text-white">
                    Sitemap
                  </Link>
                  <Link href="/privacy" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center hover:text-white">
                    Privacy
                  </Link>
                  <Link href="/terms" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center hover:text-white">
                    Terms
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        returnFocusRef={searchButtonRef}
      />
    </>
  );
};
