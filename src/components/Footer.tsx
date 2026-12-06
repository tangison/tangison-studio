import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { TANGISON_CONTACT } from '../data/studioData';
import { buildWhatsAppUrl, validateWhatsAppMessage } from '../utils/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { AppRoute } from './Header';
import { StudioModalType } from './MenuOverlay';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onOpenModal: (modal: StudioModalType) => void;
  onOpenCookieSettings: () => void;
}

const WHATSAPP_STARTERS = [
  {
    label: 'Rebuild Brand',
    text: 'Hello The Tangison Studio, we want to rebuild our brand identity and positioning.',
  },
  {
    label: 'New Website',
    text: 'Hello The Tangison Studio, we need a fast flagship website with booking and WhatsApp flow.',
  },
  {
    label: 'Applied AI',
    text: 'Hello The Tangison Studio, we want to integrate practical AI tooling into our workflow.',
  },
  {
    label: 'Free Audit',
    text: 'Hello The Tangison Studio, could you run a free UX & conversion audit on our site?',
  },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenModal,
  onOpenCookieSettings,
}) => {
  const [waMessage, setWaMessage] = useState(
    'Hello The Tangison Studio, I would like to discuss a project.'
  );
  const [waError, setWaError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const validation = validateWhatsAppMessage(waMessage);
  const whatsappUrl = buildWhatsAppUrl(waMessage);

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
                href="/careers"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenModal('careers');
                }}
                className="text-sm text-[#f8f8f7] cursor-pointer py-2"
              >
                Careers
              </a>
              <a
                href="/arts-culture"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'arts-culture' });
                }}
                className="text-sm text-[#f8f8f7] cursor-pointer py-2"
              >
                Blog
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
          <div className="max-w-md w-full">
            <label htmlFor="footer-whatsapp" className="block text-xs text-[#f8f8f7]/80 mb-3">
              Chat with us on WhatsApp ({TANGISON_CONTACT.whatsappDisplay})
            </label>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              {WHATSAPP_STARTERS.map((preset) => {
                const selected = waMessage === preset.text;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setWaMessage(preset.text);
                      if (waError) setWaError('');
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#f8f8f7] text-[#140700]'
                        : 'bg-white/10 text-[#f8f8f7]/85 hover:bg-white/18 hover:text-white'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div
              key={shakeKey}
              className={`flex items-center gap-2 ${waError ? 'animate-collins-shake' : ''}`}
            >
              <div className="relative flex items-center w-full">
                <MessageCircle className="w-4 h-4 text-[#f8f8f7]/65 absolute left-4 pointer-events-none" />
                <input
                  id="footer-whatsapp"
                  type="text"
                  value={waMessage}
                  onChange={(e) => {
                    setWaMessage(e.target.value);
                    if (waError) setWaError('');
                  }}
                  aria-invalid={Boolean(waError)}
                  placeholder="Write your message for WhatsApp..."
                  className={`bg-transparent border rounded-full pl-11 pr-32 py-2.5 text-sm text-[#f8f8f7] placeholder:text-[#f8f8f7]/45 focus:outline-none w-full transition-colors ${
                    waError ? 'border-amber-400' : 'border-white/25 focus:border-white'
                  }`}
                />
                {validation.valid ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group absolute right-1.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f8f8f7] text-[#140700] text-xs font-medium hover:bg-[#0d9488] hover:text-white transition-colors"
                  >
                    <span>WhatsApp</span>
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setWaError(validation.error ?? 'Add a short note.');
                      setShakeKey((k) => k + 1);
                    }}
                    className="group absolute right-1.5 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 text-white text-xs font-medium cursor-pointer"
                  >
                    <span>WhatsApp</span>
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
            {waError && (
              <p className="text-xs text-amber-300 mt-2" role="alert">
                {waError}
              </p>
            )}
          </div>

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
              A joint venture of{' '}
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
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
