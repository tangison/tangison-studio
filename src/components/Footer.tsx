'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronUp, ExternalLink, X } from 'lucide-react';
import { TANGISON_CONTACT } from '@/lib/site';
import { useCookieConsent } from './CookieContext';
import { WhatsAppStarter } from './WhatsAppStarter';

type FooterMenu = 'policies' | 'studio' | null;

const POLICY_LINKS = [
  { href: '/privacy', label: 'Privacy policy' },
  { href: '/terms', label: 'Terms of service' },
  { href: '/cookies', label: 'Cookie policy' },
  { href: '/refund-policy', label: 'Refund policy' },
  { href: '/accessibility', label: 'Accessibility' },
];

const DIRECTORY_LINKS = [
  { href: '/brand', label: 'Brand system' },
  { href: '/brand/social', label: 'Social media kit' },
  { href: '/sitemap', label: 'Sitemap' },
];

export const Footer: React.FC = () => {
  const { openPreferences } = useCookieConsent();
  const [openMenu, setOpenMenu] = useState<FooterMenu>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const policiesTriggerRef = useRef<HTMLButtonElement>(null);
  const studioTriggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpenMenu(null);
    if (restoreFocus && lastTriggerRef.current) {
      const target = lastTriggerRef.current;
      requestAnimationFrame(() => target.focus());
    }
  }, []);

  const toggleMenu = (menu: Exclude<FooterMenu, null>, trigger: HTMLButtonElement | null) => {
    lastTriggerRef.current = trigger;
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  useEffect(() => {
    if (!openMenu) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (containerRef.current && !containerRef.current.contains(target)) {
        closeMenu(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [openMenu, closeMenu]);

  useEffect(() => {
    if (openMenu && window.innerWidth < 640 && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [openMenu]);

  const handleOpenCookieSettings = () => {
    closeMenu(false);
    openPreferences();
  };

  const renderPanelContent = () => {
    if (openMenu === 'policies') {
      return (
        <>
          <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/15">
            <div>
              <h2 className="font-editorial text-2xl leading-tight font-normal text-white">
                Policies
              </h2>
              <p className="text-xs font-light text-muted-on-ink mt-0.5">
                Legal terms and storage preferences
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => closeMenu(true)}
              aria-label="Close policies menu"
              className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 inline-flex items-center justify-center rounded-full text-muted-on-ink hover:text-white hover:bg-white/10 transition-colors motion-reduce:transition-none cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-1 divide-y divide-white/10">
            {POLICY_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => closeMenu(false)}
                  className="flex items-center justify-between min-h-[44px] py-2 text-sm font-light text-white hover:text-muted-on-ink transition-colors motion-reduce:transition-none"
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-2 pt-3 border-t border-white/15">
            <button
              type="button"
              onClick={handleOpenCookieSettings}
              className="w-full min-h-[44px] px-4 rounded-full border border-white/25 bg-white text-ink hover:opacity-90 text-sm font-medium transition-opacity motion-reduce:transition-none cursor-pointer text-center"
            >
              Cookie settings
            </button>
          </div>
        </>
      );
    }

    if (openMenu === 'studio') {
      return (
        <>
          <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/15">
            <div>
              <h2 className="font-editorial text-2xl leading-tight font-normal text-white">
                Studio info
              </h2>
              <p className="text-xs font-light text-muted-on-ink mt-0.5">
                Directory and registered entity details
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => closeMenu(true)}
              aria-label="Close studio info menu"
              className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 inline-flex items-center justify-center rounded-full text-muted-on-ink hover:text-white hover:bg-white/10 transition-colors motion-reduce:transition-none cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <dl className="mt-3 space-y-2.5 text-sm pb-3 border-b border-white/15">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-xs font-light text-muted-on-ink shrink-0">Location</dt>
              <dd className="text-right font-light text-white">Windhoek, Namibia</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-xs font-light text-muted-on-ink shrink-0">Canonical site</dt>
              <dd className="text-right font-mono text-xs text-white">
                <a
                  href={TANGISON_CONTACT.studioUrl}
                  className="hover:text-muted-on-ink transition-colors motion-reduce:transition-none"
                >
                  studio.tangison.com
                </a>
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-xs font-light text-muted-on-ink shrink-0">Registration</dt>
              <dd className="text-right font-mono text-xs text-white">CC/2026/10147</dd>
            </div>
            <div className="flex flex-col gap-1.5 pt-1">
              <dt className="text-xs font-light text-muted-on-ink">Parent &amp; partner entities</dt>
              <dd className="flex flex-col gap-1">
                <a
                  href={TANGISON_CONTACT.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 min-h-[36px] text-sm font-light text-white hover:text-muted-on-ink transition-colors motion-reduce:transition-none"
                >
                  <span>{TANGISON_CONTACT.parentName}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-65" aria-hidden="true" />
                </a>
                <a
                  href={TANGISON_CONTACT.oryxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 min-h-[36px] text-sm font-light text-white hover:text-muted-on-ink transition-colors motion-reduce:transition-none"
                >
                  <span>{TANGISON_CONTACT.oryxName}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-65" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>

          <ul className="mt-1 divide-y divide-white/10">
            {DIRECTORY_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => closeMenu(false)}
                  className="flex items-center justify-between min-h-[44px] py-2 text-sm font-light text-white hover:text-muted-on-ink transition-colors motion-reduce:transition-none"
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      );
    }

    return null;
  };

  return (
    <footer
      data-surface="dark-band"
      data-testid="site-footer"
      className="bg-ink text-white pt-20 pb-8 sm:pt-28 sm:pb-10 md:pt-32 md:pb-12 px-5 sm:px-8 md:px-14 lg:px-[98px] min-h-[76dvh] flex flex-col justify-between"
    >
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-between gap-16 sm:gap-20">
        <div className="my-auto flex flex-col items-center text-center pt-4 sm:pt-6">
          <nav
            aria-label="Footer navigation"
            className="flex flex-col items-center gap-0.5 sm:gap-1 collins-sibling-dim"
          >
            <Link
              href="/case-studies"
              className="font-editorial text-4xl sm:text-5xl md:text-[62px] leading-[1.08] tracking-[-0.02em] font-normal text-white min-h-[44px] inline-flex items-center py-1"
            >
              Case Studies
            </Link>
            <Link
              href="/programs"
              className="font-editorial text-4xl sm:text-5xl md:text-[62px] leading-[1.08] tracking-[-0.02em] font-normal text-white min-h-[44px] inline-flex items-center py-1"
            >
              Solutions
            </Link>
            <Link
              href="/insights"
              className="font-editorial text-4xl sm:text-5xl md:text-[62px] leading-[1.08] tracking-[-0.02em] font-normal text-white min-h-[44px] inline-flex items-center py-1"
            >
              Insights
            </Link>
          </nav>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-10">
            <Link
              href="/contact"
              className="collins-btn px-7 py-3 min-h-[44px] inline-flex items-center rounded-full bg-white text-ink text-[13px] font-medium whitespace-nowrap"
            >
              Work with us
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:gap-7 collins-sibling-dim text-sm font-light text-white">
              <Link href="/about" className="py-2 min-h-[44px] inline-flex items-center whitespace-nowrap">
                About
              </Link>
              <Link href="/careers" className="py-2 min-h-[44px] inline-flex items-center whitespace-nowrap">
                Careers
              </Link>
              <Link href="/faq" className="py-2 min-h-[44px] inline-flex items-center whitespace-nowrap">
                FAQ
              </Link>
              <Link href="/contact#audit" className="py-2 min-h-[44px] inline-flex items-center whitespace-nowrap">
                Free Audit
              </Link>
              <a
                href={TANGISON_CONTACT.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 min-h-[44px] inline-flex items-center whitespace-nowrap"
              >
                tangison.com
              </a>
              <a
                href={TANGISON_CONTACT.oryxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 min-h-[44px] inline-flex items-center whitespace-nowrap"
              >
                oryxinstitute.org
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-6 border-t border-white/15">
          <WhatsAppStarter inputId="footer-whatsapp" variant="footer" />

          <div ref={containerRef} className="relative flex flex-col sm:flex-row sm:items-end gap-2.5 sm:gap-3 lg:justify-end">
            <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3">
              <button
                ref={policiesTriggerRef}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={openMenu === 'policies'}
                aria-controls="footer-policies-dialog"
                data-testid="footer-policies-trigger"
                onClick={() => toggleMenu('policies', policiesTriggerRef.current)}
                className={`min-h-[44px] px-4 sm:px-5 rounded-full border text-[13px] font-light inline-flex items-center justify-center gap-2 transition-colors motion-reduce:transition-none cursor-pointer whitespace-nowrap ${
                  openMenu === 'policies'
                    ? 'border-white bg-white/10 text-white'
                    : 'border-white/25 bg-transparent text-white hover:border-white'
                }`}
              >
                <span>Policies</span>
                <ChevronUp
                  className={`w-3.5 h-3.5 opacity-75 transition-transform duration-200 motion-reduce:transition-none ${
                    openMenu === 'policies' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <button
                ref={studioTriggerRef}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={openMenu === 'studio'}
                aria-controls="footer-studio-dialog"
                data-testid="footer-studio-trigger"
                onClick={() => toggleMenu('studio', studioTriggerRef.current)}
                className={`min-h-[44px] px-4 sm:px-5 rounded-full border text-[13px] font-light inline-flex items-center justify-center gap-2 transition-colors motion-reduce:transition-none cursor-pointer whitespace-nowrap ${
                  openMenu === 'studio'
                    ? 'border-white bg-white/10 text-white'
                    : 'border-white/25 bg-transparent text-white hover:border-white'
                }`}
              >
                <span>Studio info</span>
                <ChevronUp
                  className={`w-3.5 h-3.5 opacity-75 transition-transform duration-200 motion-reduce:transition-none ${
                    openMenu === 'studio' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {openMenu && (
              <>
                <div
                  aria-hidden="true"
                  onClick={() => closeMenu(true)}
                  className="fixed inset-0 z-40 bg-ink/80 sm:hidden"
                />

                <div
                  id={openMenu === 'policies' ? 'footer-policies-dialog' : 'footer-studio-dialog'}
                  role="dialog"
                  aria-modal="false"
                  aria-label={openMenu === 'policies' ? 'Policies and cookie settings' : 'Studio info and directory'}
                  data-testid={openMenu === 'policies' ? 'footer-policies-dialog' : 'footer-studio-dialog'}
                  className="fixed inset-x-0 bottom-0 z-50 rounded-t-xl border-t border-white/20 bg-ink text-white px-5 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:inset-auto sm:absolute sm:bottom-[calc(100%+12px)] sm:right-0 sm:w-[320px] sm:rounded-xl sm:border sm:border-white/20 sm:p-5"
                >
                  {renderPanelContent()}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
