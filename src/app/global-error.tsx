'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { TANGISON_CONTACT } from '@/lib/site';
import { inter } from './fonts';
import './globals.css';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans min-h-screen bg-[#f8f8f7] text-[#140700] antialiased flex items-center px-6 py-20">
        <div className="max-w-[720px] mx-auto w-full space-y-5">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
            HTTP 500 · Application Error
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-medium tracking-[-0.03em]">
            The studio interface ran into an unexpected fault.
          </h1>
          <p className="text-sm sm:text-base text-[#5e5855] leading-relaxed">
            Reload this page or message our Windhoek desk directly at{' '}
            <a
              href={`mailto:${TANGISON_CONTACT.email}`}
              className="underline text-[#0f766e] font-medium"
            >
              {TANGISON_CONTACT.email}
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={reset}
              className="px-6 py-3 min-h-[44px] rounded-full bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59] cursor-pointer"
            >
              Reload application
            </button>
            <Link
              href="/"
              className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] hover:border-[#140700]"
            >
              Back to home
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-[#0f766e]/50 text-xs font-medium text-[#0f766e]"
            >
              Contact support
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
