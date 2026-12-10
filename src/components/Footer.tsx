'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { JV_HOST, TANGISON_CONTACT } from '@/lib/site';
import { useCookieConsent } from './CookieContext';
import { WhatsAppStarter } from './WhatsAppStarter';

type AccordionKey = 'explore' | 'studio' | 'legal' | 'connect';

interface FooterGroupLink {
  label: string;
  href: string;
  external?: boolean;
}

const FOOTER_GROUPS: { id: Exclude<AccordionKey, 'connect'>; label: string; links: FooterGroupLink[] }[] = [
  {
    id: 'explore',
    label: 'Explore',
    links: [
      { label: 'Our Work', href: '/case-studies' },
      { label: 'Capabilities', href: '/programs' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Insights', href: '/insights' },
      { label: 'Start a project brief', href: '/contact' },
    ],
  },
  {
    id: 'studio',
    label: 'Studio',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Free Audit', href: '/contact#audit' },
      { label: 'Brand System', href: '/brand' },
    ],
  },
  {
    id: 'legal',
    label: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Cookies', href: '/cookies' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Accessibility', href: '/accessibility' },
      { label: 'Sitemap', href: '/sitemap' },
    ],
  },
];

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const Footer: React.FC = () => {
  const { openPreferences } = useCookieConsent();
  const [openGroup, setOpenGroup] = useState<AccordionKey | null>(null);
  const reducedMotion = useReducedMotion();

  const toggleGroup = (key: AccordionKey) => {
    setOpenGroup((current) => (current === key ? null : key));
  };

  return (
    <footer
      data-surface="dark-band"
      data-testid="site-footer"
      className="bg-[#140700] text-[#f8f8f7] py-7 sm:py-8 px-4 sm:px-6 md:px-12 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto space-y-5">
        {/* Compact primary row: Wordmark + accordion triggers + direct brief link */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link
              href="/"
              className="text-sm sm:text-[15px] font-semibold tracking-[-0.025em] text-[#f8f8f7] hover:opacity-80 transition-opacity py-1"
            >
              The Tangison Studio
            </Link>
            <span className="text-xs text-[#f8f8f7]/55 hidden sm:inline">
              Windhoek · Brand Systems, Platforms & AI
            </span>
          </div>

          <nav
            aria-label="Footer accordion sections"
            className="flex flex-wrap items-center gap-1.5 sm:gap-3"
          >
            {FOOTER_GROUPS.map((group) => {
              const isOpen = openGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  data-testid={`footer-accordion-trigger-${group.id}`}
                  aria-expanded={isOpen}
                  aria-controls={`footer-panel-${group.id}`}
                  onClick={() => toggleGroup(group.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isOpen
                      ? 'bg-white/12 text-white'
                      : 'text-[#f8f8f7]/80 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#5eead4]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}

            <button
              type="button"
              data-testid="footer-accordion-trigger-connect"
              aria-expanded={openGroup === 'connect'}
              aria-controls="footer-panel-connect"
              onClick={() => toggleGroup('connect')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-full text-xs font-medium transition-colors cursor-pointer ${
                openGroup === 'connect'
                  ? 'bg-white/12 text-white'
                  : 'text-[#f8f8f7]/80 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              <span>Connect</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openGroup === 'connect' ? 'rotate-180 text-[#5eead4]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </nav>
        </div>

        {/* Collapsible Accordion Panel */}
        <AnimatePresence initial={false} mode="wait">
          {openGroup && (
            <motion.div
              key={openGroup}
              id={`footer-panel-${openGroup}`}
              data-testid={`footer-accordion-panel-${openGroup}`}
              role="region"
              aria-label={`${openGroup} links`}
              initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.28, ease: EASE_OUT }}
              className="overflow-hidden border-t border-white/10"
            >
              {openGroup === 'connect' ? (
                <div className="pt-5 pb-2 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <WhatsAppStarter inputId="footer-whatsapp" variant="footer" />
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#f8f8f7]/80">
                    <Link
                      href="/contact"
                      className="min-h-[44px] inline-flex items-center font-medium text-[#5eead4] hover:text-white transition-colors"
                    >
                      Start a project brief
                    </Link>
                    <a
                      href={TANGISON_CONTACT.parentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
                    >
                      tangison.com
                    </a>
                    <a
                      href={TANGISON_CONTACT.oryxUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
                    >
                      oryxinstitute.org
                    </a>
                    {JV_HOST.enabled && (
                      <a
                        href={JV_HOST.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
                      >
                        studio.oryxinstitute.org
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <div className="pt-4 pb-1 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-[#f8f8f7]/80">
                  {FOOTER_GROUPS.find((g) => g.id === openGroup)?.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  {openGroup === 'legal' && (
                    <button
                      type="button"
                      onClick={openPreferences}
                      className="min-h-[44px] inline-flex items-center text-left text-[#5eead4] hover:text-white transition-colors cursor-pointer"
                    >
                      Cookie settings
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet Attribution Bar */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#f8f8f7]/65">
          <p className="leading-normal">
            © 2026{' '}
            <a
              href={TANGISON_CONTACT.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f8f8f7] transition-colors"
            >
              Tangison Technologies CC
            </a>{' '}
            ×{' '}
            <a
              href={TANGISON_CONTACT.oryxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f8f8f7] transition-colors"
            >
              Oryx Institute
            </a>
            {JV_HOST.enabled && (
              <span className="hidden sm:inline">
                {' '}·{' '}
                <a href={TANGISON_CONTACT.studioUrl} className="hover:text-[#f8f8f7] transition-colors">
                  studio.tangison.com
                </a>{' '}
                /{' '}
                <a href={JV_HOST.url} className="hover:text-[#f8f8f7] transition-colors">
                  studio.oryxinstitute.org
                </a>
              </span>
            )}
          </p>

          <button
            type="button"
            onClick={openPreferences}
            className="text-left sm:text-right hover:text-[#f8f8f7] transition-colors cursor-pointer py-1"
          >
            Cookie settings
          </button>
        </div>
      </div>
    </footer>
  );
};
