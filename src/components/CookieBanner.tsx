import React from 'react';
import { CookieConsentDecision } from '../utils/studioLogic';
import type { AppRoute } from './Header';

interface CookieBannerProps {
  visible: boolean;
  onDecision: (decision: CookieConsentDecision) => void;
  onNavigate: (route: AppRoute) => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  visible,
  onDecision,
  onNavigate,
}) => {
  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-[45] sm:max-w-sm rounded-2xl bg-[#f8f8f7] text-[#140700] border border-[#d0d0c8] shadow-[0_12px_32px_rgba(20,7,0,0.12)] p-4"
    >
      <div className="flex flex-col gap-3">
        <p className="text-xs leading-relaxed text-[#140700]/85">
          We use essential browser storage for site navigation and optional preferences. Zero
          third-party ad tracking. Read our{' '}
          <a
            href="/cookies"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'legal', slug: 'cookies' });
            }}
            className="underline decoration-[#0d9488]/70 underline-offset-2 font-medium text-[#140700] hover:text-[#0d9488]"
          >
            Cookie Policy
          </a>
          .
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onDecision('accepted')}
            className="px-4 py-1.5 min-h-[36px] rounded-full bg-[#140700] text-[#f8f8f7] text-xs font-medium hover:bg-[#0d9488] transition-colors cursor-pointer whitespace-nowrap"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => onDecision('declined')}
            className="px-4 py-1.5 min-h-[36px] rounded-full border border-[#d0d0c8] bg-white text-[#140700] text-xs font-medium hover:border-[#140700] transition-colors cursor-pointer whitespace-nowrap"
          >
            Decline
          </button>
        </div>
      </div>
    </aside>
  );
};
