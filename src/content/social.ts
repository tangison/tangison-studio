export type SocialAspect = '1:1' | '4:5' | '16:9';
export type SocialTheme = 'paper' | 'espresso' | 'teal';

export interface SocialAssetOption {
  id: string;
  label: string;
  category: 'Brand Plate' | 'Layout';
  src: string;
  alt: string;
  cropZoom?: number;
}

export interface LinkedInPostItem {
  slug: string;
  title: string;
  theme: SocialTheme;
  aspect: SocialAspect;
  kicker: string;
  headline: string;
  excerpt: string;
  imageSrc: string;
  assetId: string;
  hashtags: string[];
  body: string;
  markdownPath: string;
  pngPath: string;
}

export interface TweetThreadItem {
  slug: string;
  title: string;
  theme: SocialTheme;
  aspect: SocialAspect;
  kicker: string;
  headline: string;
  excerpt: string;
  imageSrc: string;
  assetId: string;
  tweets: string[];
  markdownPath: string;
  pngPath: string;
}

export interface CarouselSlideTemplate {
  id: string;
  indexLabel: string;
  theme: SocialTheme;
  kicker: string;
  headline: string;
  body: string;
  assetId: string | null;
  footnote: string;
}

export const SOCIAL_ASSET_OPTIONS: SocialAssetOption[] = [
  {
    id: 'none',
    label: 'Typographic only',
    category: 'Layout',
    src: '',
    alt: 'Typography-only layout without a background photograph',
  },
  {
    id: 'oryx-showreel',
    label: 'Oryx Showreel Plate',
    category: 'Brand Plate',
    src: '/images/studio/oryx_studio_showreel_1796483711978.webp',
    alt: 'Torn blue archival paper and graph grid collage with an etched oryx and geometric overlays',
  },
  {
    id: 'oryx-linen',
    label: 'Oryx Linen Study',
    category: 'Brand Plate',
    src: '/images/studio/oryx_institute_plate_1796483713387.webp',
    alt: 'Hand-torn cotton rag paper layered on dark linen with an oryx engraving over terracotta and teal circles',
  },
  {
    id: 'compute-wireframe',
    label: 'Compute and Oryx Wireframe',
    category: 'Brand Plate',
    src: '/images/studio/intelligence_compute_collage_1796483712439.webp',
    alt: 'Archival analog compute racks beside drafted gears and a wireframe oryx diagram',
  },
  {
    id: 'desert-lodge',
    label: 'Desert Lodge Monograph',
    category: 'Brand Plate',
    src: '/images/studio/desert_lodge_monograph_1796560411038.webp',
    alt: 'Halftone desert lodge architecture layered with archival paper, grid rules, and a nautical drawing',
  },
  {
    id: 'namibia-horizon',
    label: 'Dune Horizon and Compass',
    category: 'Brand Plate',
    src: '/images/studio/namibia_horizon_collage_1796483716578.webp',
    alt: 'Topographic Namib dune map with an engraved compass rose, falcon, oryx, and coordinate grid',
  },
  {
    id: 'architecture-staff',
    label: 'Architecture and Builders',
    category: 'Brand Plate',
    src: '/images/studio/namibian_architecture_staff_1796560410333.webp',
    alt: 'Namibian engineers at a drafting table layered with masonry arches and geometric overlays',
  },
  {
    id: 'skeleton-coast',
    label: 'Skeleton Coast Elevation',
    category: 'Brand Plate',
    src: '/images/studio/skeleton_coast_shipwreck_1796560411236.webp',
    alt: 'Skeleton Coast shipwreck beside a Namibian architectural elevation drawing on graph paper',
  },
  {
    id: 'mind-blueprint',
    label: 'Mind Blueprint Plate',
    category: 'Brand Plate',
    src: '/images/studio/ai_mind_blueprint_1796483716443.webp',
    alt: 'Etched profile illustration framed by elliptical drafting arcs and translucent ink circles',
  },
  {
    id: 'studio-naming',
    label: 'Studio Naming Plate',
    category: 'Brand Plate',
    src: '/images/studio/studio_naming_collage_1796483716819.webp',
    alt: 'Framed archival collage with rotary dial, classical plinth, ledger paper, and geometric forms',
  },
];

export const LINKEDIN_POSTS: LinkedInPostItem[] = [
  {
    slug: 'brand-systems-that-ship',
    title: 'Brand systems that ship',
    theme: 'paper',
    aspect: '1:1',
    kicker: 'Brand Engineering',
    headline: 'Brand systems that ship.',
    excerpt: 'Why a brand guide only holds up once it renders cleanly on a 390px phone screen.',
    imageSrc: '/images/studio/oryx_studio_showreel_1796483711978.webp',
    assetId: 'oryx-showreel',
    hashtags: ['#BrandSystems', '#DesignEngineering', '#Namibia'],
    markdownPath: 'linkedin/brand-systems-that-ship/post.md',
    pngPath: 'linkedin/brand-systems-that-ship/image.png',
    body: `A brand guide only holds up once it renders on a 390px phone screen.

Most identities are signed off as static slides before anyone checks how the type sets with real copy, how the contrast holds in daylight, or how the assets load over mobile data.

At The Tangison Studio in Windhoek, we treat the identity and the codebase as the same file. Headings use Radley at regular weight 400, body text uses Plus Jakarta Sans, and Ink (#1E2124) sits at a 16.0:1 contrast ratio on White (#FFFFFF). Colour belongs inside client photography and artwork, never UI chrome.

You can inspect the live tokens and typography rules at studio.tangison.com/brand.

#BrandSystems #DesignEngineering #Namibia`,
  },
  {
    slug: 'whatsapp-first-conversion',
    title: 'WhatsApp-first conversion',
    theme: 'espresso',
    aspect: '1:1',
    kicker: 'Local Commerce',
    headline: 'Match how local buyers reply.',
    excerpt: 'Observations from client websites built across Windhoek, hospitality, and service firms.',
    imageSrc: '/images/studio/desert_lodge_monograph_1796560411038.webp',
    assetId: 'desert-lodge',
    hashtags: ['#NamibiaBusiness', '#WebDesign', '#UX'],
    markdownPath: 'linkedin/whatsapp-first-conversion/post.md',
    pngPath: 'linkedin/whatsapp-first-conversion/image.png',
    body: `In Namibia, most real customer inquiries start in WhatsApp instead of an email inbox.

Across builds such as Big Brother Guesthouse, C4 Restaurant & Bar, Truly Tours Namibia, and Smart H2O, the pattern stays consistent. Long multi-field forms create friction and delay replies. A short page that states scope clearly and opens a pre-filled WhatsApp message gets answered by a person the same day.

Email forms remain useful for formal tenders and procurement packs. For everyday bookings and project inquiries, matching how local buyers already talk removes an unnecessary step.

Browse selected live work at studio.tangison.com/case-studies.

#NamibiaBusiness #WebDesign #UX`,
  },
  {
    slug: 'sovereign-ai-ownership',
    title: 'Source code and ownership',
    theme: 'teal',
    aspect: '1:1',
    kicker: 'Infrastructure',
    headline: 'Handover ownership as baseline.',
    excerpt: 'Keeping repositories, DNS records, and structured data under direct client control.',
    imageSrc: '/images/studio/intelligence_compute_collage_1796483712439.webp',
    assetId: 'compute-wireframe',
    hashtags: ['#SoftwareOwnership', '#WebEngineering', '#SouthernAfrica'],
    markdownPath: 'linkedin/sovereign-ai-ownership/post.md',
    pngPath: 'linkedin/sovereign-ai-ownership/image.png',
    body: `Before hiring an agency to build a website or internal tool, ask one plain question: if the relationship ends next month, can your team still move the site, domain, and data?

Too many regional businesses operate on locked templates, proprietary plugins, or third-party tools they cannot inspect or export.

Every engagement under Tangison Technologies CC, registration CC/2026/10147, closes with handover ownership. We work with Oryx Institute on applied training. Clients receive the source repository, deployment documentation, clean DNS control, and structured JSON-LD metadata readable by search engines directly.

Read more about our engineering approach at studio.tangison.com/about.

#SoftwareOwnership #WebEngineering #SouthernAfrica`,
  },
];

export const TWEET_THREADS: TweetThreadItem[] = [
  {
    slug: 'times-studio-namibia-direction',
    title: 'Studio palette and type',
    theme: 'paper',
    aspect: '16:9',
    kicker: 'Design System',
    headline: 'Ink, white, and quiet rules.',
    excerpt: 'Notes on monochrome chrome, Radley type, and pacing from Windhoek.',
    imageSrc: '/images/studio/oryx_institute_plate_1796483713387.webp',
    assetId: 'oryx-linen',
    markdownPath: 'tweets/times-studio-namibia-direction/thread.md',
    pngPath: 'tweets/times-studio-namibia-direction/image.png',
    tweets: [
      '1/5 Why we stripped our own studio site back to Ink, White, and thin hairline dividers.\n\nNotes on typography, photography, and pacing from Windhoek.',
      '2/5 Every heading on studio.tangison.com uses Radley at weight 400. With Plus Jakarta Sans for body text and JetBrains Mono for technical specs, the layout reads cleanly on both wide monitors and small phones.',
      '3/5 Colour belongs strictly inside client photography, studio plates, and real logos. Zero gradients on buttons, cards, or overlays.',
      '4/5 Contrast is checked in production: #1E2124 Ink sits at 16.0:1 on #FFFFFF White, and #636363 Muted sits at 6.0:1 on White for readable metadata.',
      '5/5 All live design tokens, spacing rules, and typography specs are public at studio.tangison.com/brand.',
    ],
  },
  {
    slug: 'na-vs-com-domains',
    title: '.na vs .com domains',
    theme: 'espresso',
    aspect: '16:9',
    kicker: 'Field Guide',
    headline: 'Choosing between .na and .com.',
    excerpt: 'Where your customers search, email routing, and holding your own registrar account.',
    imageSrc: '/images/studio/namibia_horizon_collage_1796483716578.webp',
    assetId: 'namibia-horizon',
    markdownPath: 'tweets/na-vs-com-domains/thread.md',
    pngPath: 'tweets/na-vs-com-domains/image.png',
    tweets: [
      '1/5 Choosing between .na and .com for a Namibian business comes down to where your customers search and how you handle email.\n\nA short guide we share with founders in Windhoek.',
      '2/5 Register .na or .com.na when your customers are primarily local or tied to Namibian geography: hospitality, education, legal services, and institutional work.',
      '3/5 Register .com when you sell regionally or internationally from day one. Set up SPF, DKIM, and DMARC records properly so domain mail lands in inboxes instead of spam folders.',
      '4/5 If you can afford both, keep one canonical domain live and redirect the second cleanly. Running duplicate copies of the same site splits search equity.',
      "5/5 Most importantly, hold the registrar account in your company's own name with two-factor authentication turned on. More notes at studio.tangison.com/insights.",
    ],
  },
  {
    slug: 'twenty-nine-live-sites',
    title: 'Lessons from live client builds',
    theme: 'teal',
    aspect: '4:5',
    kicker: 'Case Archive',
    headline: 'Notes from live client builds.',
    excerpt: 'Logo legibility, mobile footers, and structured schema maintenance.',
    imageSrc: '/images/studio/namibian_architecture_staff_1796560410333.webp',
    assetId: 'architecture-staff',
    markdownPath: 'tweets/twenty-nine-live-sites/thread.md',
    pngPath: 'tweets/twenty-nine-live-sites/image.png',
    tweets: [
      '1/5 Practical lessons from maintaining client websites across Namibia, from Big Brother Guesthouse and Smart H2O to Oryx Institute and Hola Credit.',
      '2/5 Client logos break more often than hero images. Thin SVG strokes disappear on dark backgrounds unless you verify optical padding, contrast, and eager loading across every breakpoint.',
      '3/5 Footers get crowded quickly on 390px screens. Grouping legal policies and studio details behind two accessible popups keeps every link reachable without cluttering the bottom of the page.',
      '4/5 Structured JSON-LD schema for Organization, LocalBusiness, LodgingBusiness, Restaurant, and BreadcrumbList takes steady maintenance, but gives search engines accurate facts directly from the page.',
      '5/5 Selected builds are documented with current links and sector categories at studio.tangison.com/case-studies.',
    ],
  },
];

export const FLAGSHIP_CAROUSEL_SLIDES: CarouselSlideTemplate[] = [
  {
    id: 'slide-1',
    indexLabel: '01 / 05',
    theme: 'espresso',
    kicker: 'The Tangison Studio',
    headline: 'Brand systems that ship.',
    body: 'Five field notes from Windhoek on typography, direct inquiry flows, and maintainable web engineering.',
    assetId: 'oryx-linen',
    footnote: 'Windhoek, Namibia',
  },
  {
    id: 'slide-2',
    indexLabel: '02 / 05',
    theme: 'paper',
    kicker: 'Typography',
    headline: 'Regular weight holds better.',
    body: 'Radley at weight 400 with Plus Jakarta Sans stays legible at 390px without crowding headings or prose.',
    assetId: 'oryx-showreel',
    footnote: 'WCAG AAA 16.0:1',
  },
  {
    id: 'slide-3',
    indexLabel: '03 / 05',
    theme: 'teal',
    kicker: 'Local Commerce',
    headline: 'Start the reply on WhatsApp.',
    body: 'Across Big Brother Guesthouse, Smart H2O, and C4 Restaurant, clear pages with pre-filled WhatsApp links remove friction.',
    assetId: 'desert-lodge',
    footnote: 'Direct Inquiry UX',
  },
  {
    id: 'slide-4',
    indexLabel: '04 / 05',
    theme: 'paper',
    kicker: 'Ownership',
    headline: 'Repositories stay with the client.',
    body: 'Source code, DNS records, deployment docs, and JSON-LD schema are handed over directly at launch.',
    assetId: 'compute-wireframe',
    footnote: 'Tangison Technologies CC',
  },
  {
    id: 'slide-5',
    indexLabel: '05 / 05',
    theme: 'espresso',
    kicker: 'Archive',
    headline: 'Inspect the live system.',
    body: 'Tokens, sector case studies, and exportable studio templates are documented publicly.',
    assetId: 'skeleton-coast',
    footnote: 'studio.tangison.com',
  },
];

export const SOCIAL_THEME_STYLES: Record<
  SocialTheme,
  {
    label: string;
    bg: string;
    fg: string;
    muted: string;
    rule: string;
    accent: string;
  }
> = {
  paper: {
    label: 'White',
    bg: '#FFFFFF',
    fg: '#1E2124',
    muted: '#636363',
    rule: '#E5E5E5',
    accent: '#1E2124',
  },
  espresso: {
    label: 'Ink',
    bg: '#1E2124',
    fg: '#FFFFFF',
    muted: '#9B9B9B',
    rule: 'rgba(255, 255, 255, 0.16)',
    accent: '#FFFFFF',
  },
  teal: {
    label: 'Surface',
    bg: '#F3F3F3',
    fg: '#1E2124',
    muted: '#636363',
    rule: '#E5E5E5',
    accent: '#1E2124',
  },
};

export const SOCIAL_DIMENSIONS: Record<
  SocialAspect,
  { label: string; width: number; height: number; hint: string }
> = {
  '1:1': { label: '1:1 Square', width: 1080, height: 1080, hint: 'LinkedIn and Instagram feed' },
  '4:5': { label: '4:5 Carousel', width: 1080, height: 1350, hint: 'LinkedIn PDF and IG carousel' },
  '16:9': { label: '16:9 X Card', width: 1200, height: 675, hint: 'X and link preview' },
};
