import { HttpErrorView } from '@/components/HttpErrorView';
import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: '500 Internal Server Error | The Tangison Studio',
  description: 'Unexpected application error occurred on The Tangison Studio.',
  path: '/500',
  noindex: true,
});

export default function Error500Page() {
  return <HttpErrorView code={500} />;
}
