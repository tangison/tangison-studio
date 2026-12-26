'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { TANGISON_CONTACT } from '@/lib/site';
import { jetbrainsMono, plusJakartaSans, radley } from './fonts';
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
    <html
      lang="en-NA"
      className={`${radley.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans font-light min-h-screen bg-white text-ink antialiased flex items-center px-6 py-20">
        <div className="max-w-[720px] mx-auto w-full space-y-5">
          <p className="text-sm font-light text-muted">
            HTTP 500 · Application Error
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-[-0.02em]">
            The studio interface ran into an unexpected fault.
          </h1>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Reload this page or message our Windhoek desk directly at{' '}
            <a
              href={`mailto:${TANGISON_CONTACT.email}`}
              className="underline text-ink font-medium"
            >
              {TANGISON_CONTACT.email}
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={reset}
              className="px-6 py-3 min-h-[44px] rounded-full bg-ink text-white text-xs font-medium hover:bg-ink cursor-pointer"
            >
              Reload application
            </button>
            <Link
              href="/"
              className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-border bg-white text-xs font-medium text-ink hover:border-ink"
            >
              Back to home
            </Link>
            <Link
              href="/contact"
              className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-full border border-ink/50 text-xs font-medium text-ink"
            >
              Contact support
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
