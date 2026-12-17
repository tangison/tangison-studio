import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { CookieProvider } from '@/components/CookieContext';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { OfflineBanner } from '@/components/OfflineBanner';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import {
  OG_IMAGE_ALT,
  OG_IMAGE_PATH,
  SITE_URL,
  STUDIO_NAME,
  buildRootSchemaGraphJsonLd,
} from '@/lib/site';
import { jetbrainsMono, plusJakartaSans, radley } from './fonts';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'The Tangison Studio: Brand Systems, Platforms & AI',
    template: '%s',
  },
  description:
    'Brand systems and production websites built in Windhoek alongside internal AI tools. Joint venture of Tangison Technologies and Oryx Institute.',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon.ico', sizes: '48x48 32x32 16x16' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    siteName: STUDIO_NAME,
    locale: 'en_NA',
    type: 'website',
    images: [
      {
        url: `${SITE_URL}${OG_IMAGE_PATH}`,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: `${SITE_URL}${OG_IMAGE_PATH}`,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${radley.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans font-light min-h-screen bg-[#f8f8f7] text-[#140700] antialiased selection:bg-[#0f766e] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#140700] focus:text-[#f8f8f7] focus:text-xs focus:font-medium focus:shadow-lg"
        >
          Skip to content
        </a>

        <JsonLd data={buildRootSchemaGraphJsonLd()} />

        <CookieProvider>
          <Header />
          <OfflineBanner />
          <main id="main-content">{children}</main>
          <ScrollToTopButton />
          <Footer />
        </CookieProvider>

        {process.env.VERCEL === '1' && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
