import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '429 Too Many Requests | The Tangison Studio',
  description: 'Rate limit active for studio form endpoints.',
  path: '/429',
  noindex: true,
});

export default function Error429Page() {
  return <HttpErrorView code={429} />;
}
