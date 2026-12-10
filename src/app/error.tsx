'use client';

import React, { useEffect } from 'react';
import { HttpErrorView } from '@/components/HttpErrorView';

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return <HttpErrorView code={500} onReset={reset} />;
}
