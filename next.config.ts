import type { NextConfig } from 'next';

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: https:",
  "media-src 'self'",
  "connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self' https://wa.me mailto:",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join('; ');

const isDev = process.env.NODE_ENV === 'development';

const DEV_CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: https:",
  "media-src 'self'",
  "connect-src 'self' ws: wss: https://va.vercel-scripts.com https://vitals.vercel-insights.com",
  "base-uri 'self'",
  "form-action 'self' https://wa.me mailto:",
  "object-src 'none'",
].join('; ');

const SECURITY_HEADERS = isDev
  ? [
      { key: 'Content-Security-Policy', value: DEV_CONTENT_SECURITY_POLICY },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ]
  : [
      { key: 'Content-Security-Policy', value: CONTENT_SECURITY_POLICY },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
      { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
    ];

const allowedDevHosts = [
  'localhost',
  '127.0.0.1',
  '*.run.app',
  '*.europe-west2.run.app',
  ...(process.env.NG_ALLOWED_HOSTS
    ? process.env.NG_ALLOWED_HOSTS.split(',').map((host) => host.trim()).filter(Boolean)
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins: allowedDevHosts,
  experimental: {
    reactDebugChannel: false,
  },
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1280, 1440],
    imageSizes: [64, 128, 160, 256, 384, 480],
  },
  async rewrites() {
    return [
      { source: '/site.webmanifest', destination: '/manifest.webmanifest' },
      { source: '/apple-touch-icon.png', destination: '/apple-icon.png' },
    ];
  },
  async redirects() {
    return [
      { source: '/arts-culture', destination: '/insights', permanent: true },
      { source: '/arts-culture/:slug*', destination: '/insights/:slug*', permanent: true },
      { source: '/blog', destination: '/insights', permanent: true },
      { source: '/blog/:slug*', destination: '/insights/:slug*', permanent: true },
      { source: '/cases', destination: '/case-studies', permanent: true },
      { source: '/cases/:slug*', destination: '/case-studies/:slug*', permanent: true },
      { source: '/work', destination: '/case-studies', permanent: true },
      { source: '/capabilities', destination: '/programs', permanent: true },
      { source: '/capabilities/:slug*', destination: '/programs/:slug*', permanent: true },
      { source: '/services', destination: '/programs', permanent: true },
      { source: '/services/:slug*', destination: '/programs/:slug*', permanent: true },
      { source: '/products', destination: '/programs', permanent: true },
      { source: '/products/:slug*', destination: '/programs/:slug*', permanent: true },
      { source: '/story/:slug*', destination: '/insights/:slug*', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/terms-of-service', destination: '/terms', permanent: true },
      { source: '/cookie-policy', destination: '/cookies', permanent: true },
      { source: '/policy', destination: '/refund-policy', permanent: true },
      { source: '/disclaimer', destination: '/refund-policy#disclaimer', permanent: true },
      { source: '/audit', destination: '/contact#audit', permanent: true },
      { source: '/inquiry', destination: '/contact', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: SECURITY_HEADERS,
      },
      {
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/logos/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/media/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/work/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
      {
        source: '/og-cover.jpg',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/og/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
          { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
        ],
      },
      {
        source: '/(llms\\.txt|\\.well-known/security\\.txt)',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=3600' },
        ],
      },
    ];
  },
};

export default nextConfig;
