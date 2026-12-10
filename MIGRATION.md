# The Tangison Studio — Next.js App Router Migration & Asset Optimization

## Overview
Migrated **The Tangison Studio** (`studio.tangison.com`) from a client-rendered Vite/React SPA to **Next.js 16 App Router** (strict TypeScript, React Server Components, static prerendering via `generateStaticParams`, Tailwind CSS v4, Pagefind static search, and Vercel Web Analytics + Speed Insights), resolving issues `ST-001` through `ST-022` from the 2026-12-07 site audit.

## Locked Owner Decisions Applied
1. **§6.1 Joint Venture Domain (`studio.oryxinstitute.org`)**:
   - `JV_HOST` in `src/lib/site.ts` is `{ enabled: true, url: 'https://studio.oryxinstitute.org' }`.
   - `"official joint venture"` wording and `studio.oryxinstitute.org` references are preserved across `src/lib/site.ts`, JSON-LD `sameAs`, `public/llms.txt`, `Footer`, `/brand`, `/about`, and Legal pages.
   - **Pending DNS Action Before Production Cutover**: Configure DNS for `studio.oryxinstitute.org` (`CNAME studio -> 6490183ce249b87a.vercel-dns-017.com` and `TXT _vercel.oryxinstitute.org`) in the Oryx Institute DNS registrar so `studio.oryxinstitute.org` resolves cleanly alongside `studio.tangison.com`.
2. **§7.2 Case Study Outcomes & Client Quotes**:
   - All 10 case studies in `src/content/cases.ts` publish `Withheld — reference on file` across structured outcome slots and `quote: null` with zero fabricated KPIs or unverified testimonials.
3. **§7.6 Pricing Brackets (~70% Reduction, Standardized "From N$")**:
   - Published consistently across `/programs`, `/contact`, and `/terms` with zero bare `<` characters:
     - **Foundation / Sprint**: `From N$ 4,500`
     - **Growth / Full Build**: `From N$ 10,500`
     - **Scale / Platform**: `From N$ 24,000`
     - **Enterprise / Custom Systems**: `From N$ 45,000+`
4. **§9 Telemetry & CSP Alignment**:
   - Enabled first-party, cookie-free **Vercel Web Analytics** (`@vercel/analytics/react`) and **Vercel Speed Insights** (`@vercel/speed-insights/next`) in `src/app/layout.tsx`.
   - Atomically updated `Content-Security-Policy` in `next.config.ts` (`script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://va.vercel-scripts.com; connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com; ...`) while keeping HSTS (`max-age=63072000; includeSubDomains; preload`), `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
   - Custom events instrumented via `src/lib/analytics.ts`: `brief_submit`, `wa_click`, `mailto_click`, `apply_click`, and `case_view`.
   - Disclosed on `/cookies` with updated date `7 December 2026`.
5. **Production Hold**:
   - All work resides in local workspace/preview state. Production promotion to `studio.tangison.com` is held pending final owner sign-off after review.

## Route Map (Legacy Vite -> Next.js App Router)
| Route | Rendering | Legacy Equivalent / Redirect |
|---|---|---|
| `/` | Static Server Component + leaf client islands | Replaced SPA home; H1 clarity + single case gallery (`[data-case-card]` × 10) |
| `/case-studies` | Static Server Component + filter island | Replaces client modal/filter state; 301 `/cases` -> `/case-studies` |
| `/case-studies/[slug]` | `generateStaticParams` (10 pages) | New dedicated per-case URLs + `CreativeWork` + `BreadcrumbList` JSON-LD |
| `/programs` | Static Server Component + search + pricing + FAQ | 301 `/capabilities` -> `/programs`; adds `FAQPage` JSON-LD + `From N$` tiers |
| `/programs/[slug]` | `generateStaticParams` (11 pages) | Dedicated per-capability pages + `BreadcrumbList` |
| `/insights` | Static Server Component | Permanent **301** `/arts-culture` -> `/insights` |
| `/insights/[slug]` | `generateStaticParams` (4 pages) | Permanent **301** `/arts-culture/:slug*` & `/story/:slug*` -> `/insights/:slug*`; `Article` JSON-LD + share buttons |
| `/about` | Static Server Component | Permanent **301** `/careers` -> `/about`; direct SSR `mailto:` + WhatsApp apply |
| `/brand` | Static Server Component | Updated WCAG AA swatches (`#0f766e` 5.15:1, `#5e5855` 6.58:1) + `REBUILD YOUR WORTH.` lockup |
| `/contact` | Server Component + progressive `ContactBriefForm` | Permanent **301** `/inquiry` & `/audit` -> `/contact`; native SSR-visible brief form |
| `/accessibility` | Static Server Component | New WCAG 2.1 AA Accessibility Statement (`ST-014`) |
| `/privacy`, `/terms`, `/cookies`, `/refund-policy` | Static Server Components | Permanent **301** `*-policy` / `-of-service` aliases |
| `/sitemap.xml`, `/robots.txt` | Next.js Metadata Routes | Replaced static XML/TXT with real per-item `updatedAt` timestamps |
| `/manifest.webmanifest`, `/icon.svg`, `/favicon.ico`, `/apple-icon.png` | Static + App Router Icons | Resolved all previous 404 icon/manifest gaps (`ST-018`) |

## Removed Dependencies & Files
- Removed `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `motion` (~134 KB vendor tax eliminated; replaced with CSS transitions + `prefers-reduced-motion`), `@fontsource-variable/*`, and `space-grotesk`/`dm-sans` `.woff2` font files.
- Deleted `index.html`, `vite.config.ts`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/assets/`, `src/app/fonts/`, `src/data/`, `src/utils/`, `public/404.html`, `public/robots.txt`, `public/sitemap.xml`, `public/apple-touch-icon.png`.

## Asset Optimization Summary
- **SVG Logos (10 files via `svgo --multipass`)**: `294,951 B` -> `191,295 B` (−35.1%), missing `viewBox` fixed on `c4-student-stay.svg`.
- **OG Cover (`public/og-cover.jpg`, 1200×630 JPEG)**: `174,718 B` -> `130,771 B` (`≤ 150 KB`), served with `Cache-Control: public, max-age=31536000, immutable`.
- **Client Screenshots (10 WebPs)**: `public/images/clients/<slug>.webp` (`960×676`, `25.6 KB`–`56.7 KB`).
- **Studio Plates (9 WebPs)**: `public/images/studio/*.webp` (`1200×896`, `1200×670`, `1280×714`).
- **Fonts**: Inter-only (`subsets: ['latin']`, variable `--font-inter`, `display: 'swap'`) via `next/font/google` in `src/app/fonts.ts`, self-hosted at build time.
- **PWA & Favicon Assets**: `src/app/icon.svg`, `src/app/icon.png` (`32×32`), `src/app/apple-icon.png` (`180×180`), `public/favicon.ico`, `public/icon-192.png`, `public/icon-512.png`, `public/manifest.webmanifest`.

## Cutover & Rollback Plan
1. Point DNS for `studio.oryxinstitute.org` (`CNAME` + `_vercel` TXT).
2. Merge feature/migration branch to `main` after owner sign-off and confirm Vercel Framework Preset = **Next.js** (using `npm run build`).
3. Verify live preview headers, Vercel Analytics realtime events (`brief_submit`, `wa_click`, `apply_click`, `case_view`), and Google Rich Results Test on `/`, `/programs`, `/case-studies/mendozer`, `/insights/tangison-oryx-institute-training-partnership`, and `/contact`.
4. **Rollback**: Promote the previous Vite production deployment in the Vercel dashboard (`Instant Rollback`), or revert the merge commit on `main`.
