import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '504 Gateway Timeout | The Tangison Studio',
  description: 'Upstream dependency timed out before answering.',
  path: '/504',
  noindex: true,
});

export default function Error504Page() {
  return <HttpErrorView code={504} />;
}
