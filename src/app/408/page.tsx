import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '408 Request Timeout | The Tangison Studio',
  description: 'Connection timed out while loading requested resource.',
  path: '/408',
  noindex: true,
});

export default function Error408Page() {
  return <HttpErrorView code={408} />;
}
