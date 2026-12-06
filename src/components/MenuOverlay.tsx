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
  | null;

interface MenuOverlayProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
  onOpenModal: (modal: StudioModalType) => void;
}

const EXPO_OUT: [number, number, number, number] = [0.19, 1, 0.22, 1];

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
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.65, ease: EXPO_OUT }}
          className="fixed inset-0 z-50 bg-[#140700] text-[#f8f8f7] overflow-y-auto"
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 min-h-full flex flex-col justify-between py-5 md:py-6">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  onNavigate({ page: 'home' });
                  onClose();
                }}
                className="text-[14px] font-semibold tracking-[-0.02em] text-[#f8f8f7] cursor-pointer"
              >
                The Tangison Studio
              </button>
              <button
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="p-2.5 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#f8f8f7] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-10 md:py-16 items-center">
              <div className="lg:col-span-7 flex flex-col items-start gap-4">
                <nav
                  aria-label="Full navigation"
                  className="flex flex-col items-start gap-2 md:gap-3 collins-sibling-dim"
                >
                  {[
                    { label: 'Our Work', route: { page: 'case-studies' } as AppRoute },
                    { label: 'Capabilities', route: { page: 'programs' } as AppRoute },
                    { label: 'Insights', route: { page: 'arts-culture' } as AppRoute },
                  ].map((item, idx) => (
                    <motion.button
                      key={item.label}
                      type="button"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.12 + idx * 0.06, ease: EXPO_OUT }}
                      onClick={() => {
                        onNavigate(item.route);
                        onClose();
                      }}
                      className="font-editorial text-4xl sm:text-5xl md:text-[64px] leading-[1.06] tracking-[-0.03em] font-medium text-left text-[#f8f8f7] cursor-pointer"
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.3, ease: EXPO_OUT }}
                  className="flex flex-wrap items-center gap-6 pt-6"
                >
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
                  <div className="flex flex-wrap items-center gap-6 collins-sibling-dim">
                    <a
                      href={TANGISON_CONTACT.parentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#f8f8f7] py-2"
                    >
                      tangison.com
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenModal('careers');
                      }}
                      className="text-sm text-[#f8f8f7] cursor-pointer py-2"
                    >
                      Careers
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate({ page: 'arts-culture' });
                        onClose();
                      }}
                      className="text-sm text-[#f8f8f7] cursor-pointer py-2"
                    >
                      Blog
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenModal('brand');
                      }}
                      className="text-sm text-[#f8f8f7] cursor-pointer py-2"
                    >
                      Brand System
                    </button>
                  </div>
                </motion.div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-5">
                {featuredStories.map((story, idx) => (
                  <motion.button
                    key={story.slug}
                    type="button"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.65, delay: 0.18 + idx * 0.08, ease: EXPO_OUT }}
                    onClick={() => {
                      onNavigate({ page: 'arts-culture', slug: story.slug });
                      onClose();
                    }}
                    className="group collins-story-card flex items-center gap-5 text-left p-2 -mx-2 rounded-2xl cursor-pointer"
                  >
                    <div className="w-28 h-20 rounded-xl overflow-hidden shrink-0">
                      <StoryArtwork
                        story={story}
                        className="group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#f8f8f7]/60 mb-1">
                        {story.kicker} · {story.readTime}
                      </p>
                      <p className="text-[15px] font-normal leading-snug text-[#f8f8f7] group-hover:text-white">
                        {story.title}
                      </p>
                    </div>
                    <CollinsArrow
                      direction="right"
                      className="w-4 h-4 text-[#f8f8f7]/65 group-hover:text-white shrink-0"
                    />
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-6 border-t border-white/10">
              <div>
                <label htmlFor="menu-whatsapp" className="block text-xs text-[#f8f8f7]/75 mb-2.5">
                  Chat with us on WhatsApp
                </label>
                <div
                  key={shakeKey}
                  className={`flex items-center ${waError ? 'animate-collins-shake' : ''}`}
                >
                  <div className="relative flex items-center">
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
                      className={`bg-transparent border rounded-full pl-10 pr-12 py-2 text-sm text-[#f8f8f7] placeholder:text-[#f8f8f7]/45 focus:outline-none w-72 sm:w-88 transition-colors ${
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
                {waError && <p className="text-xs text-amber-300 mt-2">{waError}</p>}
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs text-[#f8f8f7] collins-sibling-dim">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal('audit');
                  }}
                  className="cursor-pointer"
                >
                  Free Audit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal('privacy');
                  }}
                  className="cursor-pointer"
                >
                  Privacy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenModal('terms');
                  }}
                  className="cursor-pointer"
                >
                  Terms
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
