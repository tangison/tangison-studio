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
      'Selected brand systems, flagship websites, and AI software shipped for hospitality, engineering, education, and fintech organizations across Africa.',
    h1: 'Selected client systems built to ship and scale.',
    body: 'Explore verified digital platforms and brand systems engineered in Windhoek for Big Brother Guesthouse along Namibia’s B2 highway, C4 Restaurant &amp; Bar in Swakopmund, Mundesha Investment One trade services, Kalinasho Trading Enterprises agricultural supply chains, C4 Student Stay housing, Smart H2O automated pure water kiosks, Mendozer Investments telecoms engineering, Weca Offroad Centre, Oryx Polytechnic Institute, and Hola Credit micro-credit rails.</p><p>Each engagement pairs strategic positioning from our <a href="/programs">eleven studio capabilities</a> with responsive mobile-first layouts, authentic operational screenshots, minimal visual clutter, and direct WhatsApp booking workflows tested on regional mobile networks. Hospitality engagements focus on instant room or table discovery for travelers and residents across Swakopmund and Karibib, while infrastructure, fintech, and polytechnic launches unify procurement credibility, multi-campus admissions, and automated hardware telemetry inside deterministic interfaces built in our <a href="/brand">living design token system</a>.</p><p>Every published case study pairs qualitative strategic framing with concrete engineering execution: asset budgets compressed into lean WebP images, zero render-blocking external font calls, strict Content-Security-Policy headers, clean accessible semantic navigation, and hand-authored vector partner marks calibrated for optical balance on bright paper surfaces. Across hospitality, water kiosks, telecommunications engineering, and credit platforms, our clients maintain direct codebase ownership and measurable inquiry velocity.</p><p>Whether rebuilding an established commercial identity or shipping a bespoke software portal from scratch, our makers deliver measurable speed, search indexing accuracy, and clear ownership handoff backed by <a href="/about">Tangison Technologies and Oryx Institute</a>. Ready to benchmark your current digital presence or scope a focused sprint? Visit our <a href="/contact">project inquiry desk</a>.',
  },
  {
    route: 'programs',
    title: 'Capabilities: Brand, Platforms & Intelligence | The Tangison Studio',
    description:
      'Eleven ways The Tangison Studio helps organizations clarify market positioning, launch fast platforms, build design systems, and deploy private AI.',
    h1: 'Eleven ways we help brands clarify, build, and add intelligence.',
    body: 'Our practice unites brand strategy, frontend product engineering, and practical AI infrastructure inside eleven modular capabilities: Find Your Position, Build the Identity, Refresh the Brand, Launch the Platform, Improve the Journey, Build the Product, Add Intelligence, Own the Infrastructure, Design Systems, Free Site Audit, and Senior Build Sprint.</p><p>Find Your Position and Build the Identity align executive leadership around clear buyer value before a single component is drawn. Refresh the Brand and Design Systems modernize legacy marks with token-disciplined typography and accessible component libraries ready for distributed teams. Launch the Platform, Improve the Journey, and Build the Product deliver sub-second TypeScript applications with direct WhatsApp conversion funnels, search-ready semantic architecture, and conversion instrumentation demonstrated across our <a href="/case-studies">published client work</a>.</p><p>Add Intelligence and Own the Infrastructure bring retrieval-augmented workflows and private open-weight compute directly onto client-owned hardware without leaking proprietary data. For leaders evaluating existing digital assets, our Free Site Audit delivers prioritized findings across technical SEO, accessibility, performance weights, and mobile navigation clarity within forty-eight hours, while a Senior Build Sprint embeds directly alongside in-house product teams to resolve critical release bottlenecks quickly and cleanly.</p><p>Whether operating as an independent multi-week transformation or an urgent engineering sprint, every scope avoids handoff drift by keeping strategy, design tokens, and production code inside one team backed by <a href="/about">Tangison Technologies and Oryx Institute</a>. Every capability can be commissioned independently or sequenced from our <a href="/brand">studio design system</a> with transparent timelines via <a href="/contact">the studio contact desk</a>.',
  },
  {
    route: 'arts-culture',
    title: 'Notes & Insights from the Studio | The Tangison Studio',
    description:
      'Essays on polytechnic design education with Oryx Institute, self-hosted AI retrieval systems, brand naming, and software craft from Windhoek.',
    h1: 'Notes from the studio.',
    body: 'Field notes and essays by The Tangison Studio Editorial Team exploring the Windhoek training partnership with Oryx Institute, self-hosted AI assistants running under deterministic validation schemas, studio naming studies around times_studio, and practical architectural comparisons between .na and .com domains for Namibian enterprises and SADC utilities.</p><p>Our writing documents real architectural trade-offs made inside active commercial builds rather than abstract trends. In Windhoek West, our cohort curriculum connects polytechnic learners directly to live production design systems, accessibility testing, semantic static shell generation, and hardware-conscious edge web delivery. Our AI engineering notes walk through strict JSON output verification, local embedding indices, and operational guardrails for regulated institutions operating under bandwidth constraints.</p><p>We also examine visual restraint on commercial platforms: why stripped typography, uncompressed hierarchy, clean uncropped client screenshots, and vector-sharp identity marks outperform heavy UI chrome and generic gradient overlays on mobile devices across Southern Africa. Every essay stems directly from real client engineering reviews, code audits, and design critiques shared with founders and technical teams in our Windhoek workspace.</p><p>Readers interested in how these engineering notes translate into live production software can inspect source systems in our <a href="/brand">design token documentation</a> or initiate a diagnostic teardown through <a href="/contact">the studio contact page</a>. These dispatches expand directly on how we execute our <a href="/programs">eleven core capabilities</a>, ship measurable outcomes across <a href="/case-studies">selected client engagements</a>, and collaborate <a href="/about">as a joint venture team</a> across visual design, frontend performance, and applied systems engineering.',
  },
  {
    route: 'about',
    title: 'About & Joint Venture | The Tangison Studio',
    description:
      'The Tangison Studio operates in Windhoek West, Namibia as a joint venture between Tangison Technologies and Oryx Institute for design and AI.',
    h1: 'About The Tangison Studio.',
    body: 'The Tangison Studio (studio.tangison.com) is an independent brand identity, digital product, and applied intelligence studio headquartered in Windhoek West, Namibia. Operating as an official joint venture between Tangison Technologies (tangison.com) and Oryx Polytechnic Institute (oryxinstitute.org), our interdisciplinary makers pair commercial identity craft with full-stack engineering, self-hosted AI research, and structured open talent cohorts.</p><p>Founders, industrial operators, academic leaders, and hospitality groups engage our studio when fragmented agencies fail to bridge brand strategy and production engineering. Instead of handing static slide decks across disconnected subcontractors, the same senior strategists and engineers who shape your positioning also architect your frontend code, configure search schema and security headers, and deploy resilient cloud infrastructure.</p><p>Through our joint venture alignment with Oryx Polytechnic Institute, senior engineering leads mentor applied software and brand cohorts directly on verifiable real-world craft standards—spanning accessible semantic HTML, responsive layout geometry, edge caching, and transparent data stewardship. Together with Tangison Technologies, the joint venture gives organizations across Namibia and the region a single dependable home for commercial clarity and software durability.</p><p>Our Windhoek practice accepts scoped product sprints, multi-quarter digital transformations, and open talent cohort applications throughout the year while holding clear accountability to documented governance in our <a href="/terms">engagement terms of service</a>. Review our flagship launches inside <a href="/case-studies">client case studies</a>, explore our eleven modular scopes on <a href="/programs">capabilities</a>, read research dispatches in <a href="/arts-culture">studio insights</a>, inspect design tokens in our <a href="/brand">brand system</a>, review data commitments in our <a href="/privacy">privacy policy</a>, or contact us via <a href="/contact">studio contact</a>.',
  },
  {
    route: 'brand',
    title: 'Brand System & Joint Venture Identity | The Tangison Studio',
    description:
      'Living design tokens, Inter Variable typography discipline, color palette, and joint venture governance by Tangison Technologies and Oryx Institute.',
    h1: 'The Tangison Studio Brand System.',
    body: 'Our living brand manual defines the visual and engineering tokens governing studio.tangison.com: Warm Paper backgrounds (#f8f8f7), Espresso Ink typography (#140700), restrained Studio Teal interactive accents (#0d9488), Stone Rule dividers (#d0d0c8), and self-hosted Inter Variable typography tuned with tight optical display tracking across both mobile handsets and 1440px studio displays.</p><p>Every token enforces editorial restraint. Accent color appears sparingly to draw attention only to verified interactive controls, active discipline indicators, and high-trust partner calls to action, leaving client photography, architectural compositions, and product screenshots completely free of noisy gradient scrims or floating badges. All partner wordmarks displayed on studio pages use crisp scalable vector geometry calibrated for optical weight balance.</p><p>Across typography and responsive spacing, headlines command screen rhythm with confident negative tracking while functional body prose maintains generous contrast and rapid scannability on small viewport handsets. Mobile touch surfaces enforce clean full-bleed geometry, intuitive single-column card stacking, sticky dismissal affordances inside dialogs, and predictable tap spacing with zero horizontal scrolling overflow.</p><p>These living CSS tokens and variable typography weights ship locally inside the production bundle without external CDN round-trips, cutting visual layout shift and accelerating mobile first paint. Governed jointly by <a href="/about">Tangison Technologies and Oryx Institute</a>, these shared visual standards and clean UI conventions inform every sprint across <a href="/case-studies">selected client work</a>, our <a href="/programs">studio capabilities</a>, field essays in <a href="/arts-culture">insights</a>, and transparent compliance practices documented under our <a href="/privacy">privacy</a> and <a href="/terms">terms</a> pages.',
  },
  {
    route: 'contact',
    title: 'Contact & Start a Project | The Tangison Studio',
    description:
      'Scope a brand rebuild, digital platform launch, applied AI workflow, or free site UX audit with The Tangison Studio in Windhoek or on WhatsApp.',
    h1: 'Work with The Tangison Studio.',
    body: 'Reach our senior Windhoek studio desk directly via WhatsApp (+264 85 341 1522) or email studio@tangison.com Monday through Friday, 08:00 to 17:00 Windhoek time. Start our three-step scoping brief to choose Studio, Intelligence, or combined Studio + Intelligence deliverables, request a free site UX teardown, or schedule a discovery sprint.</p><p>When reaching out, sharing your active domain, organizational priorities, target launch window, and preferred scope enables our senior makers to prepare concrete diagnostic notes before our first call. Existing websites can request an immediate SEO, Core Web Vitals, accessibility, and mobile navigation audit highlighting prioritized fixes across clarity, speed, and lead capture conversion.</p><p>Every engagement begins with an honest feasibility check: we confirm technical scope, realistic sprint milestones, transparent investment brackets, and direct WhatsApp or Windhoek studio coordination before drafting a formal Statement of Work. Whether launching a greenfield brand system, modernizing a slow booking site, or building private retrieval tools on self-hosted servers, you speak directly with the makers delivering the build.</p><p>Prospective partners outside Windhoek may book remote discovery briefings or start directly on WhatsApp with immediate routing into Studio, Intelligence, or Advisory tracks for founders, NGOs, utilities, and enterprise product teams across Southern Africa. Explore recent launches across <a href="/case-studies">Our Work</a>, browse <a href="/programs">Capabilities</a>, read studio dispatches in <a href="/arts-culture">Insights</a>, review our <a href="/brand">brand system</a>, or learn more <a href="/about">about our joint venture</a>. Every inquiry is handled confidentially in line with our <a href="/privacy">privacy policy</a> and <a href="/terms">terms of service</a>.',
  },
  {
    route: 'privacy',
    title: 'Privacy Policy & Data Stewardship | The Tangison Studio',
    description:
      'Privacy commitments and joint venture data stewardship by Oryx Institute and Tangison Technologies covering inquiry records on studio.tangison.com.',
    h1: 'Privacy Policy.',
    body: 'The Tangison Studio (studio.tangison.com) operates as an official joint venture of Oryx Institute (oryxinstitute.org) and Tangison Technologies (tangison.com). We collect only project scoping notes, contact emails, and voluntary WhatsApp inquiries sent when requesting proposals or free site audits via our <a href="/contact">contact workflow</a>.</p><p>We never sell, rent, or broker client inquiry records to third-party advertisers, behavioral tracking networks, or data brokers. Static assets and first-party fonts are served directly over encrypted HTTPS connections with strict Content-Security-Policy headers and zero third-party ad pixels. Voluntary project correspondence is retained strictly for delivery scoping, active consulting engagements, and statutory recordkeeping within Namibia.</p><p>During project delivery, client source materials, brand archives, and proprietary operational datasets remain isolated to dedicated project repositories and authorized joint-venture team personnel bound by strict confidentiality obligations. Self-hosted intelligence deployments process enterprise documents strictly within customer-controlled compute environments without feeding commercial foundation model training pipelines.</p><p>Where client engagements require domain DNS provisioning, analytics instrumentation, cloud hosting isolation, or repository deployment, access tokens and administrative permissions follow strict least-privilege rotation policies audited routinely between partner engineering leads in Windhoek. Third-party client infrastructure integrations are documented explicitly in writing prior to provisioning so every institutional owner understands where backups and session logs reside. Authorized project stakeholders may request inspection, correction, or permanent deletion of submitted inquiry records at any time by writing to studio@tangison.com or calling +264 85 341 1522. Learn more about joint venture governance on our <a href="/brand">brand system page</a>, review our <a href="/about">joint venture overview</a>, inspect <a href="/cookies">our cookie policy</a>, consult our <a href="/refund-policy">refund and cancellation policy</a>, or read our <a href="/terms">terms of service</a>.',
  },
  {
    route: 'terms',
    title: 'Terms & Conditions | The Tangison Studio',
    description:
      'Engagement scoping terms, intellectual property notices, and Statement of Work guidelines for The Tangison Studio and its joint venture partners.',
    h1: 'Terms & Conditions.',
    body: 'Brand systems, software engineering estimates, delivery timelines, and investment ranges presented on studio.tangison.com serve as preliminary scoping guides until formalized in a signed written Statement of Work between your organization and The Tangison Studio joint venture (Tangison Technologies &amp; Oryx Institute).</p><p>Upon completion and full settlement of agreed milestone fees under a signed Statement of Work, custom deliverables created specifically for the client transfer according to the licensing schedule defined in that contract, while shared underlying open-source packages and pre-existing studio tooling remain governed by their respective licenses. Live client websites, trade names, and marks showcased across <a href="/case-studies">client case studies</a> remain trademarks and active digital properties of their respective owners.</p><p>Reasonable care is taken to maintain accurate portfolio descriptions, technical specifications, and studio availability windows across Windhoek business hours; however, scope timelines, third-party hosting dependencies, and domain registration renewals remain subject to individual Statement of Work schedules. Any formal legal notices or intellectual property inquiries should be submitted in writing to studio@tangison.com prior to onboarding.</p><p>Disputes or clarification requests relating to scoping notes, deliverables, and published benchmark examples on studio.tangison.com are addressed first through written good-faith executive review with joint venture principals in Windhoek under applicable Namibian commercial law principles. No partnership, exclusive agency appointment, or binding delivery warranty is formed solely through browsing published portfolio samples or running preliminary digital assessments. Service inquiries may be initiated through our <a href="/contact">Windhoek studio desk</a> after reviewing our <a href="/programs">studio capabilities</a>, <a href="/refund-policy">refund and cancellation terms</a>, <a href="/cookies">cookie notice</a>, and <a href="/privacy">privacy policy</a>.',
  },
  {
    route: 'cookies',
    title: 'Cookie Policy & Consent Preferences | The Tangison Studio',
    description:
      'Transparent breakdown of essential storage, preference controls, and analytics policy on The Tangison Studio website.',
    h1: 'Cookie Policy.',
    body: 'The Tangison Studio (studio.tangison.com), operated jointly by Tangison Technologies (tangison.com) and Oryx Polytechnic Institute (oryxinstitute.org), respects visitor privacy through radical technical minimalism. Unlike commercial marketing platforms, this website operates with zero third-party advertising cookies, zero cross-site retargeting beacons, and zero hidden behavioral profiling pixels.</p><p>Essential browser storage handles fundamental page security, route transitions, and remembering whether you accepted or declined optional preferences via our bottom consent control. Strictly necessary client storage entries record only your consent timestamp and status under an explicit first-party storage key on your device and expire or clear immediately whenever you reset browser storage or decline optional preferences.</p><p>Preference storage, when accepted, preserves convenient UI choices such as previously selected capability filters or active inquiry step progress while browsing between sessions. Where first-party telemetry is enabled in future client or studio diagnostics, metrics are strictly aggregated without personal IP harvesting, device fingerprinting, or third-party data sharing outside Windhoek engineering audits. Every stored preference entry uses plain human-readable JSON keys under first-party browser origin boundaries.</p><p>Visitors may accept, decline, or revise browser consent choices at any time using the interactive consent controls inside <a href="/cookies">this Cookie Policy page</a> or via the persistent Cookie Settings trigger in every site footer. You may also restrict or erase site data through Chrome, Safari, Firefox, or Edge browser privacy preferences without impairing access to flagship <a href="/case-studies">case studies</a>, <a href="/programs">studio capabilities</a>, <a href="/privacy">our Privacy Policy</a>, <a href="/terms">Terms &amp; Conditions</a>, <a href="/refund-policy">Refund Policy</a>, or <a href="/contact">direct studio inquiry routes</a>.',
  },
  {
    route: 'refund-policy',
    title: 'Refund, Cancellation & Service Policy | The Tangison Studio',
    description:
      'Clear milestone billing, cancellation notice windows, scope modifications, and refund timelines for The Tangison Studio engagements.',
    h1: 'Refund, Cancellation &amp; Service Policy.',
    body: 'Every commercial brand engagement, custom software build, and self-hosted intelligence sprint delivered by The Tangison Studio (Tangison Technologies &amp; Oryx Institute) follows milestone accountability established in your signed Statement of Work before any mobilization fee is invoiced.</p><p>Discovery deposits reserve dedicated Windhoek strategists, product designers, and senior TypeScript engineers for your launch window. Once discovery kicks off and preliminary positioning artifacts are delivered, discovery retainers remain non-refundable to compensate reserved capacity; however, unused pre-paid implementation milestone balances may be credited toward an adjusted timeline or refunded pro-rata when written cancellation notice is received before the next sprint milestone begins.</p><p>Clients may pause, modify, or rescope active sprints with seven calendar days written notice to studio@tangison.com. When scope adjustments alter sprint deliverables, both parties sign a written change addendum clarifying updated delivery dates and investment adjustments prior to engineering work. Completed, accepted production milestones transferred via client repository handover are final upon acceptance sign-off. In the event of studio scheduling delays outside force majeure, uncompleted prepaid deliverables remain fully refundable upon mutual written notice.</p><p>Disputes over deliverable alignment are reviewed directly against signed acceptance criteria with Windhoek joint venture principals within five business days of formal escalation. Approved milestone refunds are processed back via original bank transfer or electronic settlement rails within ten business days of mutual written resolution. Inspect <a href="/privacy">our Privacy Policy</a>, <a href="/terms">Terms &amp; Conditions</a>, <a href="/cookies">Cookie Policy</a>, or reach <a href="/contact">our Windhoek studio desk</a> before commissioning your next build.',
  },
];

function buildRouteShellHtml(templateHtml: string, meta: StaticRouteMeta): string {
  const canonicalUrl = `https://studio.tangison.com/${meta.route}`;
  const mainMarkup = `<a href="#main-content" class="sr-only focus:not-sr-only">Skip to main content</a><header><nav aria-label="Primary"><a href="/">The Tangison Studio</a> <a href="/case-studies">Our Work</a> <a href="/programs">Capabilities</a> <a href="/arts-culture">Insights</a> <a href="/about">About</a> <a href="/contact">Contact</a></nav></header><main id="main-content"><h1>${meta.h1}</h1><article><p>By The Tangison Studio Editorial Team · Updated <time datetime="2026-12-06">6 December 2026</time></p><p>${meta.body}</p><p>Headquartered in Windhoek West, Namibia, The Tangison Studio joint venture unites <a href="/about">Tangison Technologies and Oryx Polytechnic Institute</a> to ship brand identity architecture, high-speed platforms, interactive design systems, and private self-hosted AI with direct senior accountability from discovery through production launch. Return to <a href="/">studio home</a> or contact studio@tangison.com (+264 85 341 1522).</p></article></main><footer><nav aria-label="Footer"><a href="/">Home</a> <a href="/case-studies">All Client Work</a> <a href="/programs">Capabilities</a> <a href="/arts-culture">Insights</a> <a href="/about">About</a> <a href="/brand">Brand System</a> <a href="/contact">Contact</a> <a href="/privacy">Privacy Policy</a> <a href="/terms">Terms &amp; Conditions</a> <a href="/cookies">Cookie Policy</a> <a href="/refund-policy">Refund Policy</a></nav></footer>`;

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
      /<div id="root">[\s\S]*?<\/footer>\s*<\/div>/,
      `<div id="root">${mainMarkup}</div>`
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
