import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '405 Method Not Allowed | The Tangison Studio',
  description: 'HTTP method not allowed on requested endpoint.',
  path: '/405',
  noindex: true,
});

export default function Error405Page() {
  return <HttpErrorView code={405} />;
}
