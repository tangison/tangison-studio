import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '401 Unauthorized | The Tangison Studio',
  description: 'Authentication required for requested studio resource.',
  path: '/401',
  noindex: true,
});

export default function Error401Page() {
  return <HttpErrorView code={401} />;
}
