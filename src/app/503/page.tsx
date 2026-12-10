import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '503 Service Unavailable | The Tangison Studio',
  description: 'Scheduled maintenance or temporary capacity limits active.',
  path: '/503',
  noindex: true,
});

export default function Error503Page() {
  return <HttpErrorView code={503} />;
}
