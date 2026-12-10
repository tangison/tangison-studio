import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '403 Forbidden | The Tangison Studio',
  description: 'Access restricted for requested studio route.',
  path: '/403',
  noindex: true,
});

export default function Error403Page() {
  return <HttpErrorView code={403} />;
}
