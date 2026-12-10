import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '404 Page Not Found | The Tangison Studio',
  description: 'Requested studio page could not be found.',
  path: '/404',
  noindex: true,
});

export default function Error404Page() {
  return <HttpErrorView code={404} />;
}
