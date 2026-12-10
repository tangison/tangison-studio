'use client';

import React, { useSyncExternalStore } from 'react';
import { WifiOff } from 'lucide-react';
import { TANGISON_CONTACT } from '@/lib/site';

function subscribeOnlineStatus(callback: () => void) {
  window.addEventListener('online', callback);
  window.addEventListener('offline', callback);
  return () => {
    window.removeEventListener('online', callback);
    window.removeEventListener('offline', callback);
  };
}

function getOnlineSnapshot(): boolean {
  return typeof navigator !== 'undefined' ? navigator.onLine : true;
}

function getServerOnlineSnapshot(): boolean {
  return true;
}

export const OfflineBanner: React.FC = () => {
  const isOnline = useSyncExternalStore(
    subscribeOnlineStatus,
    getOnlineSnapshot,
    getServerOnlineSnapshot
  );

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:max-w-lg z-50 rounded-2xl bg-[#140700] text-[#f8f8f7] border border-white/20 px-4 py-3 shadow-xl flex items-center gap-3 text-xs"
    >
      <WifiOff className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
      <p className="leading-relaxed">
        You appear offline. Cached pages remain readable, and live brief submissions will resume once reconnected or over{' '}
        <span className="font-medium text-white">{TANGISON_CONTACT.whatsappDisplay}</span>.
      </p>
    </div>
  );
};
