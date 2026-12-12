'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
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
  const routeIsDark = pathname.startsWith('/case-studies');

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
        return rect.top <= 74 && rect.bottom > 74;
      });
      setInDarkSection(overlapsDark);
    };

    const rafId = window.requestAnimationFrame(() => {
      navVisibleRef.current = true;
      setNavVisible(true);
      onScroll();
    });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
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
  const textColor = isDark ? 'text-[#f8f8f7]' : 'text-[#140700]';
  const mutedColor = isDark
    ? 'text-[#f8f8f7]/80 hover:text-[#f8f8f7]'
    : 'text-[#5e5855] hover:text-[#140700]';

  const surfaceClass = isDark
    ? scrolled
      ? 'bg-[#140700]/92 backdrop-blur-[12px] border-b border-white/12'
      : 'bg-[#140700]/82 backdrop-blur-sm border-b border-transparent'
    : scrolled
    ? 'bg-[#f8f8f7]/90 backdrop-blur-[12px] border-b border-[#e3e3dc]'
    : 'bg-transparent border-b border-transparent';

  const navLinkClass = (active: boolean) =>
    `relative whitespace-nowrap shrink-0 py-2.5 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-200 ease-[var(--ease-out)] after:content-[''] after:absolute after:left-0 after:bottom-1.5 after:h-[1.5px] after:w-full after:origin-left ${
      isDark ? 'after:bg-[#f8f8f7]' : 'after:bg-[#140700]'
    } after:transition-transform after:duration-200 after:ease-[var(--ease-out)] ${
      active
        ? `${textColor} after:scale-x-100`
        : `${mutedColor} after:scale-x-0 hover:after:scale-x-100`
    }`;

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
          duration: reducedMotion ? 0.15 : 0.26,
          ease: STUDIO_EASE,
        }}
        style={{
          willChange: reducedMotion ? 'opacity' : 'transform',
        }}
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-[background-color,border-color] duration-200 ease-[var(--ease-out)] ${
          !headerShown ? 'pointer-events-none' : ''
        } ${surfaceClass}`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 h-16 md:h-[74px] flex items-center justify-between gap-3 md:gap-4 lg:gap-6">
          <Link
            href="/"
            aria-label="The Tangison Studio home"
            className={`inline-flex items-center gap-2 text-[15px] sm:text-base font-semibold tracking-[-0.025em] whitespace-nowrap shrink-0 py-2 transition-[color,opacity] duration-200 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${textColor}`}
          >
            <span>The Tangison Studio</span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center md:gap-4 lg:gap-7 collins-nav-dim">
            <Link href="/case-studies" className={navLinkClass(pathname.startsWith('/case-studies'))}>
              Our Work
            </Link>
            <Link href="/programs" className={navLinkClass(pathname.startsWith('/programs'))}>
              Capabilities
            </Link>
            <Link href="/pricing" className={navLinkClass(pathname.startsWith('/pricing'))}>
              Pricing
            </Link>
            <Link href="/insights" className={navLinkClass(pathname.startsWith('/insights'))}>
              Insights
            </Link>
            <Link href="/about" className={navLinkClass(pathname.startsWith('/about'))}>
              About
            </Link>
            <Link href="/contact" className={navLinkClass(pathname.startsWith('/contact'))}>
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              ref={searchButtonRef}
              type="button"
              aria-label="Search site (Ctrl+K)"
              onClick={() => setSearchOpen(true)}
              className={`collins-btn inline-flex items-center gap-2 px-3 py-2 min-h-[44px] min-w-[44px] justify-center rounded-full text-[13px] font-medium cursor-pointer ${
                isDark
                  ? 'bg-white/10 text-[#f8f8f7] hover:bg-white hover:text-[#140700]'
                  : 'bg-[#140700]/[0.06] text-[#140700] hover:bg-[#140700] hover:text-[#f8f8f7]'
              }`}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline">Search</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="site-navigation-dialog"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`md:hidden group collins-btn inline-flex items-center gap-3 px-4 py-2 min-h-[44px] rounded-full text-[13px] font-medium tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer whitespace-nowrap shrink-0 ${
                isDark
                  ? 'bg-white/12 text-[#f8f8f7] hover:bg-white hover:text-[#140700]'
                  : 'bg-[#140700]/[0.06] text-[#140700] hover:bg-[#140700] hover:text-[#f8f8f7]'
              }`}
            >
              <span>Menu</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 18 10"
                className="w-[18px] h-[10px] overflow-visible"
                fill="currentColor"
              >
                <rect
                  x="0"
                  y="1"
                  width="18"
                  height="1.5"
                  rx="0.75"
                  style={{
                    transformOrigin: '9px 5px',
                    transition: 'transform 0.22s var(--ease-out)',
                    transform: menuOpen ? 'translateY(3.25px) rotate(45deg)' : 'none',
                  }}
                />
                <rect
                  x="0"
                  y="7.5"
                  width="18"
                  height="1.5"
                  rx="0.75"
                  style={{
                    transformOrigin: '9px 5px',
                    transition: 'transform 0.22s var(--ease-out)',
                    transform: menuOpen ? 'translateY(-3.25px) rotate(-45deg)' : 'none',
                  }}
                />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      {menuOpen && (
        <div
          ref={menuDialogRef}
          id="site-navigation-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 bg-[#140700] text-[#f8f8f7] overflow-y-auto"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 min-h-[100dvh] flex flex-col justify-between py-4 sm:py-5 md:py-6">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-[15px] sm:text-base font-semibold tracking-[-0.025em] text-[#f8f8f7] py-2"
              >
                The Tangison Studio
              </Link>
              <button
                ref={closeMenuButtonRef}
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="p-2.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#f8f8f7] bg-white/10 hover:bg-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 py-6 sm:py-8 md:py-12 items-center">
              <div className="lg:col-span-7 flex flex-col items-start gap-4">
                <nav
                  aria-label="Full navigation"
                  className="flex flex-col items-start gap-1.5 sm:gap-2 md:gap-3 collins-sibling-dim"
                >
                  {[
                    { label: 'Home', href: '/' },
                    { label: 'Our Work', href: '/case-studies' },
                    { label: 'Capabilities', href: '/programs' },
                    { label: 'Pricing', href: '/pricing' },
                    { label: 'Insights', href: '/insights' },
                    { label: 'About', href: '/about' },
                    { label: 'Careers', href: '/careers' },
                    { label: 'FAQ', href: '/faq' },
                    { label: 'Contact', href: '/contact' },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-editorial text-2xl sm:text-4xl md:text-[48px] leading-[1.08] tracking-[-0.03em] font-medium text-left text-[#f8f8f7] hover:text-white py-0.5"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-4 sm:pt-6">
                  <Link
                    href="/contact"
                    onClick={() => setMenuOpen(false)}
                    className="collins-btn px-6 py-3 min-h-[44px] inline-flex items-center rounded-full bg-[#f8f8f7] text-[#140700] text-sm font-medium hover:bg-[#0f766e] hover:text-white whitespace-nowrap"
                  >
                    Start a project brief
                  </Link>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 collins-sibling-dim">
                    <a
                      href={TANGISON_CONTACT.parentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#f8f8f7] min-h-[44px] inline-flex items-center"
                    >
                      tangison.com
                    </a>
                    <a
                      href={TANGISON_CONTACT.oryxUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#f8f8f7] min-h-[44px] inline-flex items-center"
                    >
                      oryxinstitute.org
                    </a>
                    <Link
                      href="/brand"
                      onClick={() => setMenuOpen(false)}
                      className="text-sm text-[#f8f8f7] min-h-[44px] inline-flex items-center"
                    >
                      Brand System
                    </Link>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-4">
                {featuredStories.map((story) => (
                  <Link
                    key={story.slug}
                    href={`/insights/${story.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center gap-4 sm:gap-5 text-left p-2 -mx-2 rounded-2xl hover:bg-white/5 transition-colors"
                  >
                    <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-xl overflow-hidden shrink-0">
                      <StoryArtwork
                        story={story}
                        sizes="112px"
                        className="group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#f8f8f7]/70 mb-1 truncate">
                        {story.kicker} · {story.readTime}
                      </p>
                      <p className="text-[14px] sm:text-[15px] font-normal leading-snug text-[#f8f8f7] group-hover:text-white line-clamp-2">
                        {story.title}
                      </p>
                    </div>
                    <CollinsArrow
                      direction="right"
                      className="w-4 h-4 text-[#f8f8f7]/75 group-hover:text-white shrink-0"
                    />
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 pt-5 sm:pt-6 border-t border-white/10">
              <WhatsAppStarter inputId="menu-whatsapp" variant="menu" />

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-6 text-[13px] text-[#f8f8f7] collins-sibling-dim">
                <Link href="/contact#audit" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center">
                  Free Audit
                </Link>
                <Link href="/sitemap" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center">
                  Sitemap
                </Link>
                <Link href="/accessibility" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center">
                  Accessibility
                </Link>
                <Link href="/privacy" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center">
                  Privacy
                </Link>
                <Link href="/terms" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center">
                  Terms
                </Link>
                <Link href="/cookies" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center">
                  Cookies
                </Link>
                <Link href="/refund-policy" onClick={() => setMenuOpen(false)} className="min-h-[44px] inline-flex items-center">
                  Refund Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        returnFocusRef={searchButtonRef}
      />
    </>
  );
};
