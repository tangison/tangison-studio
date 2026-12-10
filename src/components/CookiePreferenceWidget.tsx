'use client';

import React from 'react';
import { useCookieConsent } from './CookieContext';

export const CookiePreferenceWidget: React.FC = () => {
  const { decision, updateDecision } = useCookieConsent();

  return (
    <div className="p-5 rounded-2xl bg-white border border-[#e3e3dc] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-[#140700]">
          Status:{' '}
          <span className="text-[#0f766e]">
            {decision === 'accepted'
              ? 'Essential storage & optional preferences accepted'
              : decision === 'declined'
              ? 'Essential storage only (optional preferences declined)'
              : 'Not yet chosen: using essential storage only'}
          </span>
        </p>
        <p className="text-xs text-[#5e5855] mt-1">
          Saved locally in your browser under <code>tangison_cookie_consent_v1</code>.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => updateDecision('accepted')}
          className={`px-4 py-2 min-h-[44px] rounded-full text-xs font-medium transition-colors cursor-pointer ${
            decision === 'accepted'
              ? 'bg-[#0f766e] text-white'
              : 'bg-[#140700] text-white hover:bg-[#0f766e]'
          }`}
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => updateDecision('declined')}
          className={`px-4 py-2 min-h-[44px] rounded-full text-xs font-medium border transition-colors cursor-pointer ${
            decision === 'declined'
              ? 'border-[#140700] bg-[#eaeae4] text-[#140700]'
              : 'border-[#d0d0c8] text-[#140700] hover:border-[#140700]'
          }`}
        >
          Essential Only
        </button>
      </div>
    </div>
  );
};
