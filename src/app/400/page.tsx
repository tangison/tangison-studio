import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '400 Bad Request | The Tangison Studio',
  description: 'Malformed request encountered on The Tangison Studio.',
  path: '/400',
  noindex: true,
});

export default function Error400Page() {
  return <HttpErrorView code={400} />;
}
