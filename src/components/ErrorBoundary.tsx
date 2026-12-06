import React, { Component, ErrorInfo, ReactNode } from 'react';
import { TANGISON_CONTACT } from '../data/studioData';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering issue occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application error captured by ErrorBoundary:', error.message, info.componentStack);
  }

  private handleTryAgain = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  private handleGoHome = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '/');
      window.location.assign('/');
    }
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="min-h-screen bg-[#f8f8f7] text-[#140700] flex items-center justify-center px-4 sm:px-6 py-16"
        >
          <div className="max-w-lg w-full p-6 sm:p-8 rounded-2xl bg-white border border-[#d0d0c8]">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#991b1b]">
              Application Recovery · 500
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-medium tracking-[-0.03em] mt-2">
              Something interrupted this view.
            </h1>
            <p className="text-sm text-[#5e5855] mt-3 leading-relaxed">
              Your session did not complete cleanly. Try reloading the view below or return to The
              Tangison Studio homepage.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={this.handleTryAgain}
                className="px-5 py-2.5 rounded-full bg-[#140700] text-[#f8f8f7] text-xs font-medium hover:bg-[#0d9488] transition-colors cursor-pointer"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="px-5 py-2.5 rounded-full border border-[#d0d0c8] text-[#140700] text-xs font-medium hover:border-[#140700] transition-colors cursor-pointer"
              >
                Return Home
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-[#eaeaea] text-xs text-[#5e5855] space-y-1">
              <p>
                Direct support:{' '}
                <a
                  href={`mailto:${TANGISON_CONTACT.email}`}
                  className="underline text-[#140700] hover:text-[#0d9488]"
                >
                  {TANGISON_CONTACT.email}
                </a>
              </p>
              <p>WhatsApp desk: {TANGISON_CONTACT.whatsappDisplay}</p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
