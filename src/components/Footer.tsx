'use client';

import React from 'react';
import Link from 'next/link';
import { JV_HOST, TANGISON_CONTACT } from '@/lib/site';
import { useCookieConsent } from './CookieContext';
import { WhatsAppStarter } from './WhatsAppStarter';

export const Footer: React.FC = () => {
  const { openPreferences } = useCookieConsent();

  return (
    <footer
      data-surface="dark-band"
      data-testid="site-footer"
      className="bg-[#140700] text-[#f8f8f7] pt-20 pb-8 sm:pt-28 sm:pb-10 md:pt-32 md:pb-12 px-4 sm:px-6 md:px-12 min-h-[72dvh] flex flex-col justify-between"
    >
      <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-between gap-16 sm:gap-20">
        {/* Centered COLLINS-style editorial monument navigation */}
        <div className="my-auto flex flex-col items-center text-center pt-4 sm:pt-6">
          <nav
            aria-label="Footer navigation"
            className="flex flex-col items-center gap-0.5 sm:gap-1 collins-sibling-dim"
          >
            <Link
              href="/case-studies"
              className="font-editorial text-4xl sm:text-5xl md:text-[58px] leading-[1.12] tracking-[-0.03em] font-medium text-[#f8f8f7] min-h-[44px] inline-flex items-center py-1"
            >
              Our Work
            </Link>
            <Link
              href="/programs"
              className="font-editorial text-4xl sm:text-5xl md:text-[58px] leading-[1.12] tracking-[-0.03em] font-medium text-[#f8f8f7] min-h-[44px] inline-flex items-center py-1"
            >
              Capabilities
            </Link>
            <Link
              href="/pricing"
              className="font-editorial text-4xl sm:text-5xl md:text-[58px] leading-[1.12] tracking-[-0.03em] font-medium text-[#f8f8f7] min-h-[44px] inline-flex items-center py-1"
            >
              Pricing
            </Link>
            <Link
              href="/insights"
              className="font-editorial text-4xl sm:text-5xl md:text-[58px] leading-[1.12] tracking-[-0.03em] font-medium text-[#f8f8f7] min-h-[44px] inline-flex items-center py-1"
            >
              Insights
            </Link>
          </nav>

          {/* Centered primary pill CTA + secondary studio links */}
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-10">
            <Link
              href="/contact"
              className="collins-btn px-6 py-2.5 min-h-[44px] inline-flex items-center rounded-full bg-[#f8f8f7] text-[#140700] text-sm font-medium hover:bg-[#0f766e] hover:text-white whitespace-nowrap"
            >
              Work with us
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:gap-6 collins-sibling-dim text-sm text-[#f8f8f7]">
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

        {/* Bottom row: left pill input matching COLLINS, right clean horizontal links */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <WhatsAppStarter inputId="footer-whatsapp" variant="footer" />

          <div className="flex flex-col lg:items-end gap-2">
            <div className="flex flex-wrap items-center lg:justify-end gap-x-4 gap-y-1 text-xs text-[#f8f8f7]/80 collins-sibling-dim">
              <Link href="/brand" className="whitespace-nowrap min-h-[32px] inline-flex items-center hover:text-white">
                Brand
              </Link>
              <Link href="/sitemap" className="whitespace-nowrap min-h-[32px] inline-flex items-center hover:text-white">
                Sitemap
              </Link>
              <Link href="/accessibility" className="whitespace-nowrap min-h-[32px] inline-flex items-center hover:text-white">
                Accessibility
              </Link>
              <Link href="/privacy" className="whitespace-nowrap min-h-[32px] inline-flex items-center hover:text-white">
                Privacy
              </Link>
              <Link href="/terms" className="whitespace-nowrap min-h-[32px] inline-flex items-center hover:text-white">
                Terms
              </Link>
              <Link href="/cookies" className="whitespace-nowrap min-h-[32px] inline-flex items-center hover:text-white">
                Cookies
              </Link>
              <Link href="/refund-policy" className="whitespace-nowrap min-h-[32px] inline-flex items-center hover:text-white">
                Refunds
              </Link>
              <button
                type="button"
                onClick={openPreferences}
                className="cursor-pointer whitespace-nowrap min-h-[44px] inline-flex items-center text-left hover:text-white"
              >
                Cookie settings
              </button>
            </div>

            <p className="text-[11px] text-[#f8f8f7]/60 leading-normal">
              Windhoek ·{' '}
              <a
                href={TANGISON_CONTACT.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f8f8f7] transition-colors"
              >
                Tangison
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
          </div>
        </div>
      </div>
    </footer>
  );
};
