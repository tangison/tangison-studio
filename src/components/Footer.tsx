import React from 'react';
import { TANGISON_CONTACT } from '../data/studioData';
import { AppRoute } from './Header';
import { StudioModalType } from './MenuOverlay';
import { WhatsAppStarter } from './WhatsAppStarter';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenModal: (modal: StudioModalType) => void;
  onOpenCookieSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenModal,
  onOpenCookieSettings,
}) => {
  return (
    <footer className="bg-[#140700] text-[#f8f8f7] pt-16 pb-10 sm:pt-24 sm:pb-12 px-4 sm:px-6 md:px-12 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col items-center text-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-col items-center gap-2 collins-sibling-dim"
          >
            <a
              href="/case-studies"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'case-studies' });
              }}
              className="font-editorial text-4xl sm:text-5xl md:text-[58px] leading-[1.1] tracking-[-0.03em] font-medium text-[#f8f8f7]"
            >
              Our Work
            </a>
            <a
              href="/programs"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'programs' });
              }}
              className="font-editorial text-4xl sm:text-5xl md:text-[58px] leading-[1.1] tracking-[-0.03em] font-medium text-[#f8f8f7]"
            >
              Capabilities
            </a>
            <a
              href="/arts-culture"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'arts-culture' });
              }}
              className="font-editorial text-4xl sm:text-5xl md:text-[58px] leading-[1.1] tracking-[-0.03em] font-medium text-[#f8f8f7]"
            >
              Insights
            </a>
          </nav>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-10">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onOpenModal('inquiry');
              }}
              className="collins-btn px-6 py-2.5 rounded-full bg-[#f8f8f7] text-[#140700] text-sm font-medium hover:bg-[#0d9488] hover:text-white cursor-pointer"
            >
              Work with us
            </a>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-6 md:gap-8 collins-sibling-dim">
              <a
                href={TANGISON_CONTACT.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#f8f8f7] py-2"
              >
                tangison.com
              </a>
              <a
                href={TANGISON_CONTACT.oryxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#f8f8f7] py-2"
              >
                oryxinstitute.org
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenModal('careers');
                }}
                className="text-sm text-[#f8f8f7] cursor-pointer py-2"
              >
                Careers
              </a>
              <a
                href="/audit"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenModal('audit');
                }}
                className="text-sm text-[#f8f8f7] cursor-pointer py-2"
              >
                Free Audit
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 sm:mt-24 pt-8 border-t border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <WhatsAppStarter inputId="footer-whatsapp" variant="footer" />

          <div className="flex flex-col lg:items-end gap-3 text-xs text-[#f8f8f7]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 collins-sibling-dim">
              <span className="text-[#f8f8f7]/75">
                {TANGISON_CONTACT.location} · {TANGISON_CONTACT.hours}
              </span>
              <a
                href="/brand"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenModal('brand');
                }}
                className="cursor-pointer"
              >
                Brand System
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenModal('inquiry');
                }}
                className="cursor-pointer"
              >
                Contact
              </a>
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'legal', slug: 'privacy' });
                }}
                className="cursor-pointer"
              >
                Privacy
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'legal', slug: 'terms' });
                }}
                className="cursor-pointer"
              >
                Terms
              </a>
              <a
                href="/cookies"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'legal', slug: 'cookies' });
                }}
                className="cursor-pointer"
              >
                Cookies
              </a>
              <a
                href="/refund-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'legal', slug: 'refund-policy' });
                }}
                className="cursor-pointer"
              >
                Refund Policy
              </a>
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="cursor-pointer text-left hover:text-white"
              >
                Cookie Settings
              </button>
            </div>
            <p className="text-xs text-[#f8f8f7]/70">
              Joint venture of{' '}
              <a
                href={TANGISON_CONTACT.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f8f8f7]/90 underline underline-offset-2 hover:text-white"
              >
                Tangison Technologies
              </a>{' '}
              &amp;{' '}
              <a
                href={TANGISON_CONTACT.oryxUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f8f8f7]/90 underline underline-offset-2 hover:text-white"
              >
                Oryx Institute
              </a>{' '}
              ·{' '}
              <a
                href={TANGISON_CONTACT.studioUrl}
                className="text-[#f8f8f7]/90 hover:text-white"
              >
                studio.tangison.com
              </a>{' '}
              &amp;{' '}
              <a
                href={TANGISON_CONTACT.oryxStudioUrl}
                className="text-[#f8f8f7]/90 hover:text-white"
              >
                studio.oryxinstitute.org
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
