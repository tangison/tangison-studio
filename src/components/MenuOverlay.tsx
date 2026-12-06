import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { INSIGHT_STORIES, TANGISON_CONTACT } from '../data/studioData';
import { buildWhatsAppUrl, validateWhatsAppMessage } from '../utils/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import { StoryArtwork } from './EditorialArtwork';
import { AppRoute } from './Header';

export type StudioModalType =
  | 'inquiry'
  | 'careers'
  | 'brand'
  | 'audit'
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'refund-policy'
  | null;

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenModal: (modal: StudioModalType) => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MenuOverlay: React.FC<MenuOverlayProps> = ({
  open,
  onClose,
  onNavigate,
  onOpenModal,
}) => {
  const [waMessage, setWaMessage] = useState(
    'Hello The Tangison Studio, I would like to discuss a project.'
  );
  const [waError, setWaError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const featuredStories = INSIGHT_STORIES.slice(0, 3);
  const waValidation = validateWhatsAppMessage(waMessage);
  const waHref = buildWhatsAppUrl(waMessage);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-navigation-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          className="fixed inset-0 z-50 bg-[#140700] text-[#f8f8f7] overflow-y-auto"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 min-h-[100dvh] flex flex-col justify-between py-4 sm:py-5 md:py-6">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'home' });
                  onClose();
                }}
                className="text-[15px] sm:text-base font-semibold tracking-[-0.025em] text-[#f8f8f7] cursor-pointer py-1"
              >
                The Tangison Studio
              </button>
              <button
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="p-2.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#f8f8f7] bg-white/10 hover:bg-white hover:text-[#140700] transition-colors duration-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 py-6 sm:py-8 md:py-14 items-center">
              <div className="lg:col-span-7 flex flex-col items-start gap-4">
                <nav
                  aria-label="Full navigation"
                  className="flex flex-col items-start gap-1.5 sm:gap-2 md:gap-3 collins-sibling-dim"
                >
                  {[
                    { label: 'Home', route: { page: 'home' } as AppRoute },
                    { label: 'Our Work', route: { page: 'case-studies' } as AppRoute },
                    { label: 'Capabilities', route: { page: 'programs' } as AppRoute },
                    { label: 'Insights', route: { page: 'arts-culture' } as AppRoute },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        onNavigate(item.route);
                        onClose();
                      }}
                      className="font-editorial text-3xl sm:text-5xl md:text-[60px] leading-[1.08] tracking-[-0.03em] font-medium text-left text-[#f8f8f7] hover:text-white cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>

                <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-4 sm:pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenModal('inquiry');
                    }}
                    className="collins-btn px-6 py-3 rounded-full bg-[#f8f8f7] text-[#140700] text-sm font-medium hover:bg-[#0d9488] hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    Work with us
                  </button>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 collins-sibling-dim">
                    <a
                      href={TANGISON_CONTACT.parentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#f8f8f7] py-1.5"
                    >
                      tangison.com
                    </a>
                    <a
                      href={TANGISON_CONTACT.oryxUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#f8f8f7] py-1.5"
                    >
                      oryxinstitute.org
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenModal('careers');
                      }}
                      className="text-sm text-[#f8f8f7] cursor-pointer py-1.5"
                    >
                      Careers
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate({ page: 'arts-culture' });
                        onClose();
                      }}
                      className="text-sm text-[#f8f8f7] cursor-pointer py-1.5"
                    >
                      Blog
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenModal('brand');
                      }}
                      className="text-sm text-[#f8f8f7] cursor-pointer py-1.5"
                    >
                      Brand System
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 sm:gap-4">
                {featuredStories.map((story) => (
                  <button
                    key={story.slug}
                    type="button"
                    onClick={() => {
                      onNavigate({ page: 'arts-culture', slug: story.slug });
                      onClose();
                    }}
                    className="group collins-story-card flex items-center gap-4 sm:gap-5 text-left p-2 -mx-2 rounded-2xl cursor-pointer"
                  >
                    <div className="w-24 h-16 sm:w-28 sm:h-20 rounded-xl overflow-hidden shrink-0">
                      <StoryArtwork
                        story={story}
                        className="group-hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#f8f8f7]/65 mb-1 truncate">
                        {story.kicker} · {story.readTime}
                      </p>
                      <p className="text-[14px] sm:text-[15px] font-normal leading-snug text-[#f8f8f7] group-hover:text-white line-clamp-2">
                        {story.title}
                      </p>
                    </div>
                    <CollinsArrow
                      direction="right"
                      className="w-4 h-4 text-[#f8f8f7]/70 group-hover:text-white shrink-0"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 pt-5 sm:pt-6 border-t border-white/10">
              <div className="w-full md:w-auto">
                <label htmlFor="menu-whatsapp" className="block text-[13px] text-[#f8f8f7]/80 mb-2">
                  Chat with us on WhatsApp
                </label>
                <div
                  key={shakeKey}
                  className={`flex items-center w-full sm:w-88 ${waError ? 'animate-collins-shake' : ''}`}
                >
                  <div className="relative flex items-center w-full">
                    <MessageCircle className="w-4 h-4 text-[#f8f8f7]/65 absolute left-3.5 pointer-events-none" />
                    <input
                      id="menu-whatsapp"
                      type="text"
                      value={waMessage}
                      onChange={(e) => {
                        setWaMessage(e.target.value);
                        if (waError) setWaError('');
                      }}
                      placeholder="Pre-fill your WhatsApp message..."
                      className={`bg-transparent border rounded-full pl-10 pr-12 py-2 text-sm text-[#f8f8f7] placeholder:text-[#f8f8f7]/45 focus:outline-none w-full transition-colors ${
                        waError ? 'border-amber-400' : 'border-white/25 focus:border-white'
                      }`}
                    />
                    {waValidation.valid ? (
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open WhatsApp chat with pre-filled message"
                        className="group absolute right-1.5 p-1.5 rounded-full text-white hover:bg-[#0d9488] transition-colors"
                      >
                        <CollinsArrow direction="right" className="w-4 h-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        aria-label="Open WhatsApp chat with pre-filled message"
                        onClick={() => {
                          setWaError(waValidation.error ?? 'Add a short note first.');
                          setShakeKey((k) => k + 1);
                        }}
                        className="group absolute right-1.5 p-1.5 rounded-full text-[#f8f8f7]/60 hover:text-white transition-colors cursor-pointer"
                      >
                        <CollinsArrow direction="right" className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                {waError && <p className="text-[13px] text-amber-300 mt-2">{waError}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-[13px] text-[#f8f8f7] collins-sibling-dim">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal('audit');
                  }}
                  className="cursor-pointer py-1"
                >
                  Free Audit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'legal', slug: 'privacy' });
                    onClose();
                  }}
                  className="cursor-pointer py-1"
                >
                  Privacy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'legal', slug: 'terms' });
                    onClose();
                  }}
                  className="cursor-pointer py-1"
                >
                  Terms
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'legal', slug: 'cookies' });
                    onClose();
                  }}
                  className="cursor-pointer py-1"
                >
                  Cookies
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate({ page: 'legal', slug: 'refund-policy' });
                    onClose();
                  }}
                  className="cursor-pointer py-1"
                >
                  Refund Policy
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
