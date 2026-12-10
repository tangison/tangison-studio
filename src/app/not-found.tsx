import React from 'react';
import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '404 Page Not Found | The Tangison Studio',
  description:
    'Page not found on The Tangison Studio. Search capabilities or visit our case studies and contact desk.',
  path: '/404',
  noindex: true,
});

export default function NotFound() {
  return <HttpErrorView code={404} />;
}
