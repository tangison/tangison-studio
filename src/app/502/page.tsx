import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '502 Bad Gateway | The Tangison Studio',
  description: 'Upstream edge gateway failed to respond cleanly.',
  path: '/502',
  noindex: true,
});

export default function Error502Page() {
  return <HttpErrorView code={502} />;
}
