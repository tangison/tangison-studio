'use client';

import React from 'react';
import Link from 'next/link';
import { TANGISON_CONTACT } from '@/lib/site';

interface ComponentErrorBoundaryProps {
  children: React.ReactNode;
  sectionLabel?: string;
}

interface ComponentErrorBoundaryState {
  hasError: boolean;
}

export class ComponentErrorBoundary extends React.Component<
  ComponentErrorBoundaryProps,
  ComponentErrorBoundaryState
> {
  constructor(props: ComponentErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ComponentErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    void error;
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="my-6 p-6 rounded-2xl border border-border bg-white text-ink space-y-3"
        >
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink">
            Section fallback
          </p>
          <h3 className="font-editorial text-xl font-normal">
            {this.props.sectionLabel
              ? `Could not display ${this.props.sectionLabel}.`
              : 'This section ran into an unexpected error.'}
          </h3>
          <p className="text-sm text-muted">
            Retry loading this view or reach our studio team directly at{' '}
            <a
              href={`mailto:${TANGISON_CONTACT.email}`}
              className="underline text-ink font-medium"
            >
              {TANGISON_CONTACT.email}
            </a>
            .
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="px-4 py-2 min-h-[40px] rounded-full bg-ink text-white text-xs font-medium hover:bg-ink transition-colors cursor-pointer"
            >
              Retry section
            </button>
            <Link
              href="/contact"
              className="px-4 py-2 min-h-[40px] inline-flex items-center rounded-full border border-border text-xs font-medium text-ink hover:border-ink"
            >
              Contact support
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
