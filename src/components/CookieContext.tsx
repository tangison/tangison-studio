'use client';

import React, { createContext, useContext, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  COOKIE_CONSENT_STORAGE_KEY,
  CookieConsentDecision,
  createCookieConsentRecord,
  parseCookieConsentRecord,
} from '@/lib/studioLogic';

type StoredConsentState = CookieConsentDecision | 'none' | 'ssr';

interface CookieContextValue {
  decision: CookieConsentDecision | null;
  bannerOpen: boolean;
  updateDecision: (decision: CookieConsentDecision) => void;
  openPreferences: () => void;
}

const COOKIE_CONSENT_EVENT = 'tangison-cookie-consent';

const CookieContext = createContext<CookieContextValue>({
  decision: null,
  bannerOpen: false,
  updateDecision: () => {},
  openPreferences: () => {},
});

function subscribeCookieConsent(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(COOKIE_CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(COOKIE_CONSENT_EVENT, callback);
  };
}

function getCookieConsentSnapshot(): StoredConsentState {
  try {
    const stored = parseCookieConsentRecord(
      window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY)
    );
    return stored ? stored.decision : 'none';
  } catch {
    return 'none';
  }
}

function getCookieConsentServerSnapshot(): StoredConsentState {
  return 'ssr';
}

export function useCookieConsent() {
  return useContext(CookieContext);
}

export function CookieProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(
    subscribeCookieConsent,
    getCookieConsentSnapshot,
    getCookieConsentServerSnapshot
  );
  const [bannerOverride, setBannerOverride] = useState<'open' | 'closed' | null>(null);

  const decision: CookieConsentDecision | null =
    stored === 'accepted' || stored === 'declined' ? stored : null;
  const bannerOpen =
    stored !== 'ssr' &&
    (bannerOverride === 'open' || (bannerOverride === null && stored === 'none'));

  const updateDecision = (next: CookieConsentDecision) => {
    setBannerOverride('closed');
    try {
      window.localStorage.setItem(
        COOKIE_CONSENT_STORAGE_KEY,
        createCookieConsentRecord(next)
      );
      window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
    } catch {
      // Optional localStorage disabled in private browsing
    }
  };

  const openPreferences = () => {
    setBannerOverride('open');
  };

  return (
    <CookieContext.Provider value={{ decision, bannerOpen, updateDecision, openPreferences }}>
      {children}
      {bannerOpen && (
        <aside
          role="region"
          aria-label="Cookie and storage preferences"
          className="fixed bottom-0 left-0 right-0 sm:bottom-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-[45] sm:w-max sm:max-w-[calc(100vw-2rem)] rounded-t-2xl sm:rounded-full bg-[#f8f8f7]/95 backdrop-blur-md text-[#140700] border-t sm:border border-[#d0d0c8] shadow-[0_12px_32px_rgba(20,7,0,0.14)] px-4 py-3 sm:py-2 sm:pl-5 sm:pr-2.5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4">
            <p className="text-xs leading-snug text-[#140700] whitespace-normal sm:whitespace-nowrap">
              Essential storage &amp; cookie-free telemetry only.{' '}
              <Link
                href="/cookies"
                onClick={() => setBannerOverride('closed')}
                className="underline decoration-[#0f766e]/70 underline-offset-2 font-medium text-[#0f766e] hover:text-[#115e59]"
              >
                Cookie Policy
              </Link>
              .
            </p>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => updateDecision('accepted')}
                className="px-4 py-2 min-h-[44px] rounded-full bg-[#140700] text-[#f8f8f7] text-xs font-medium hover:bg-[#0f766e] transition-colors cursor-pointer whitespace-nowrap"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => updateDecision('declined')}
                className="px-4 py-2 min-h-[44px] rounded-full border border-[#d0d0c8] bg-white text-[#140700] text-xs font-medium hover:border-[#140700] transition-colors cursor-pointer whitespace-nowrap"
              >
                Essential Only
              </button>
              {decision !== null && (
                <button
                  type="button"
                  onClick={() => setBannerOverride('closed')}
                  className="ml-auto sm:ml-0 px-3 py-2 min-h-[44px] text-xs font-medium text-[#5e5855] hover:text-[#140700] cursor-pointer"
                >
                  Dismiss
                </button>
              )}
            </div>
          </div>
        </aside>
      )}
    </CookieContext.Provider>
  );
}
