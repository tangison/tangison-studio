'use client';

import React from 'react';
import { useCookieConsent } from './CookieContext';

export const CookiePreferenceWidget: React.FC = () => {
  const { decision, updateDecision } = useCookieConsent();

  return (
    <div className="p-5 rounded-2xl bg-white border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-ink">
          Status:{' '}
          <span className="text-ink">
            {decision === 'accepted'
              ? 'Essential storage & optional preferences accepted'
              : decision === 'declined'
              ? 'Essential storage only (optional preferences declined)'
              : 'Not yet chosen: using essential storage only'}
          </span>
        </p>
        <p className="text-xs text-muted mt-1">
          Saved locally in your browser under <code>tangison_cookie_consent_v1</code>.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={() => updateDecision('accepted')}
          className={`px-4 py-2 min-h-[44px] rounded-full text-xs font-medium transition-colors cursor-pointer ${
            decision === 'accepted'
              ? 'bg-ink text-white'
              : 'bg-ink text-white hover:bg-ink'
          }`}
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => updateDecision('declined')}
          className={`px-4 py-2 min-h-[44px] rounded-full text-xs font-medium border transition-colors cursor-pointer ${
            decision === 'declined'
              ? 'border-ink bg-surface text-ink'
              : 'border-border text-ink hover:border-ink'
          }`}
        >
          Essential Only
        </button>
      </div>
    </div>
  );
};
