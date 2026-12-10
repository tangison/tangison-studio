import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '501 Not Implemented | The Tangison Studio',
  description: 'Endpoint action not implemented on The Tangison Studio.',
  path: '/501',
  noindex: true,
});

export default function Error501Page() {
  return <HttpErrorView code={501} />;
}
