import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

interface StaticRouteMeta {
  route: string;
  title: string;
  description: string;
  h1: string;
  body: string;
}

const STATIC_ROUTE_SHELLS: StaticRouteMeta[] = [
  {
    route: 'case-studies',
    title: 'Our Work & Case Studies | The Tangison Studio',
    description:
      'Selected brand systems, flagship websites, and applied AI software shipped for Big Brother Guesthouse, C4 Restaurant, Mundesha, Kalinasho, Smart H2O, Mendozer, Oryx Institute, and Hola Credit.',
    h1: 'Selected client systems built to ship and scale.',
    body: 'Explore verified digital platforms and brand systems engineered in Windhoek for Big Brother Guesthouse, C4 Restaurant &amp; Bar, Mundesha Investment One, Kalinasho Trading Enterprises, C4 Student Stay, Smart H2O, Mendozer Investments, Weca Offroad Centre, Oryx Polytechnic Institute, and Hola Credit. Each engagement pairs clear positioning with direct WhatsApp conversion journeys, crisp typography, and sub-second mobile page delivery across Namibia and SADC.',
  },
  {
    route: 'programs',
    title: 'Capabilities: Brand, Platforms & Intelligence | The Tangison Studio',
    description:
      'Eleven ways The Tangison Studio helps organizations clarify market positioning, launch fast digital platforms, build design systems, and deploy private AI infrastructure.',
    h1: 'Eleven ways we help brands clarify, build, and add intelligence.',
    body: 'Our practice unites brand strategy, frontend product engineering, and practical AI infrastructure inside eleven modular capabilities: Find Your Position, Build the Identity, Refresh the Brand, Launch the Platform, Improve the Journey, Build the Product, Add Intelligence, Own the Infrastructure, Design Systems, Free Site Audit, and Senior Build Sprint. Every scope is led directly by senior makers from discovery through live launch.',
  },
  {
    route: 'arts-culture',
    title: 'Notes & Insights from the Studio | The Tangison Studio',
    description:
      'Essays on polytechnic design education with Oryx Institute, self-hosted AI retrieval systems, brand naming, and software craft from Windhoek, Namibia.',
    h1: 'Notes from the studio.',
    body: 'Field notes and essays by The Tangison Studio Editorial Team exploring the Windhoek training partnership with Oryx Institute, self-hosted AI assistants under deterministic schemas, naming debates around times_studio, and practical guidance comparing .na and .com domains for Namibian enterprises and regional infrastructure teams.',
  },
  {
    route: 'about',
    title: 'About & Joint Venture | The Tangison Studio',
    description:
      'The Tangison Studio operates in Windhoek West, Namibia as a joint venture between Tangison Technologies and Oryx Institute.',
    h1: 'About The Tangison Studio.',
    body: 'The Tangison Studio (studio.tangison.com) is an independent brand and digital product studio headquartered in Windhoek West, Namibia. Operating as a joint venture between Tangison Technologies (tangison.com) and Oryx Institute (oryxinstitute.org), our interdisciplinary team pairs commercial identity design with full-stack engineering, applied AI research, and open technical talent development.',
  },
  {
    route: 'brand',
    title: 'Brand System & Joint Venture Identity | The Tangison Studio',
    description:
      'Living design tokens, Inter typography discipline, color palette, and joint venture governance between Tangison Technologies and Oryx Institute.',
    h1: 'The Tangison Studio Brand System.',
    body: 'Our living brand manual defines the core design tokens of studio.tangison.com: Warm Paper (#f8f8f7), Espresso Ink (#140700), minimal Studio Teal accents (#0d9488), Stone Rule borders (#d0d0c8), and single-family Inter Variable typography engineered for optical clarity across both mobile networks and desktop displays. Governed jointly with Tangison Technologies and Oryx Institute.',
  },
  {
    route: 'contact',
    title: 'Contact & Start a Project | The Tangison Studio',
    description:
      'Scope a brand rebuild, digital platform launch, applied AI workflow, or free site audit with The Tangison Studio in Windhoek or via WhatsApp.',
    h1: 'Work with The Tangison Studio.',
    body: 'Reach our senior Windhoek studio desk directly via WhatsApp (+264 85 341 1522) or email studio@tangison.com Monday through Friday, 08:00 to 17:00 Windhoek time. Start our three-step scoping brief to choose Studio, Intelligence, or combined Studio + Intelligence deliverables, request a free site UX audit, or schedule a discovery workshop.',
  },
  {
    route: 'privacy',
    title: 'Privacy Policy & Data Stewardship | The Tangison Studio',
    description:
      'Privacy commitments and joint venture data stewardship by Oryx Institute and Tangison Technologies for studio.tangison.com.',
    h1: 'Privacy Policy.',
    body: 'The Tangison Studio (studio.tangison.com) operates as an official joint venture of Oryx Institute (oryxinstitute.org) and Tangison Technologies (tangison.com). We collect only project scoping notes, contact emails, and voluntary WhatsApp inquiries sent when requesting proposals or site audits. We never sell, rent, or broker inquiry records to third-party advertisers. Direct data removal inquiries may be sent to studio@tangison.com.',
  },
  {
    route: 'terms',
    title: 'Terms of Service | The Tangison Studio',
    description:
      'Standard scoping terms and trademark notices for The Tangison Studio (studio.tangison.com) in Windhoek, Namibia.',
    h1: 'Terms of Service.',
    body: 'Brand systems, software engineering estimates, launch timelines, and investment ranges presented on studio.tangison.com serve as preliminary scoping guides until confirmed in a signed Statement of Work with Tangison Technologies and Oryx Institute. Client brand marks and featured website previews showcased in Our Work remain trademarks and active properties of their respective organizations.',
  },
];

function buildRouteShellHtml(templateHtml: string, meta: StaticRouteMeta): string {
  const canonicalUrl = `https://studio.tangison.com/${meta.route}`;
  const mainMarkup = `<a href="#main-content" class="sr-only focus:not-sr-only">Skip to main content</a><header><nav aria-label="Primary"><a href="/">The Tangison Studio</a> <a href="/case-studies">Our Work</a> <a href="/programs">Capabilities</a> <a href="/arts-culture">Insights</a> <a href="/about">About</a> <a href="/contact">Contact</a></nav></header><main id="main-content"><h1>${meta.h1}</h1><article><p>By The Tangison Studio Editorial Team · Updated <time datetime="2026-12-06">6 December 2026</time></p><p>${meta.body}</p><p>The Tangison Studio operates as a joint venture between <a href="https://tangison.com/">Tangison Technologies</a> and <a href="https://oryxinstitute.org/">Oryx Institute</a> in Windhoek West, Namibia. Reach us at studio@tangison.com or +264 85 341 1522.</p></article></main><footer><nav aria-label="Footer"><a href="/">Home</a> <a href="/case-studies">All Client Work</a> <a href="/programs">Capabilities</a> <a href="/arts-culture">Insights</a> <a href="/about">About</a> <a href="/brand">Brand System</a> <a href="/contact">Contact</a> <a href="/privacy">Privacy Policy</a> <a href="/terms">Terms of Service</a></nav></footer>`;

  return templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="description" content="${meta.description}" />`
    )
    .replace(
      /<link rel="canonical" href="https:\/\/studio\.tangison\.com\/" \/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta property="og:url" content="https:\/\/studio\.tangison\.com\/" \/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta property="og:title" content="[\s\S]*?" \/>/,
      `<meta property="og:title" content="${meta.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:description" content="${meta.description}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[\s\S]*?" \/>/,
      `<meta name="twitter:title" content="${meta.title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta name="twitter:description" content="${meta.description}" />`
    )
    .replace(
      /<div id="root">[\s\S]*?<\/div>\s*<script/,
      `<div id="root">${mainMarkup}</div>\n    <script`
    );
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/, strips attachment staging folders,
      // and emits semantic per-route HTML shells for crisp SEO & crawlability.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const stagedAttachments = path.resolve(distDir, 'assets/aistudio');
          if (fs.existsSync(stagedAttachments)) {
            fs.rmSync(stagedAttachments, {recursive: true, force: true});
          }

          const indexHtmlPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
            for (const meta of STATIC_ROUTE_SHELLS) {
              const routeDir = path.resolve(distDir, meta.route);
              fs.mkdirSync(routeDir, {recursive: true});
              fs.writeFileSync(
                path.resolve(routeDir, 'index.html'),
                buildRouteShellHtml(baseHtml, meta),
                'utf-8'
              );
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react-dom/')) {
              return 'react-dom-vendor';
            }
            if (id.includes('node_modules/react/') || id.includes('node_modules/scheduler/')) {
              return 'react-vendor';
            }
            if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) {
              return 'motion-vendor';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'icons-vendor';
            }
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
