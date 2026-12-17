export type StudioPillar = 'Studio' | 'Intelligence' | 'System';

export interface ProgramItem {
  slug: string;
  index: string;
  pillar: StudioPillar;
  title: string;
  tagline: string;
  featured: boolean;
  updatedAt: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  summary: string;
  whenToUse: string;
  deliverables: string[];
  featuredCaseStudySlug: string;
}

export interface ProgramFaqItem {
  question: string;
  answer: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    slug: 'find-your-position',
    index: '01',
    pillar: 'Studio',
    title: 'Find Your Position',
    tagline: 'Name the space you own so buyers pick you fast.',
    featured: true,
    updatedAt: '2026-11-18',
    imageUrl: '/images/studio/skeleton_coast_shipwreck_1796560411236.webp',
    imageWidth: 1280,
    imageHeight: 714,
    summary:
      'Your offer tiers and homepage copy are rewritten so buyers immediately understand what you sell.',
    whenToUse:
      'Best when prospects confuse your work with cheaper generalists.',
    deliverables: [
      'Competitor Positioning Audit',
      'Core Offer Architecture',
      'Homepage Copy Outline',
      'Service Tier Breakdown',
    ],
    featuredCaseStudySlug: 'mundesha',
  },
  {
    slug: 'build-the-identity',
    index: '02',
    pillar: 'Studio',
    title: 'Build the Identity',
    tagline: 'Readable marks and type built for phone screens and signage.',
    featured: true,
    updatedAt: '2026-11-12',
    imageUrl: '/images/studio/desert_lodge_monograph_1796560411038.webp',
    imageWidth: 1200,
    imageHeight: 896,
    summary:
      'Logo suites and accessible color palettes tested on entry-level phones as well as printed vehicle decals.',
    whenToUse:
      'Built for new companies or teams retiring inconsistent older marks.',
    deliverables: [
      'Primary Logo & Wordmark SVG Suite',
      'Color Palette & Font Rules',
      'Print & Fleet Signage Files',
    ],
    featuredCaseStudySlug: 'c4-restaurant',
  },
  {
    slug: 'refresh-the-brand',
    index: '03',
    pillar: 'Studio',
    title: 'Refresh the Brand',
    tagline: 'Keep existing recognition while dropping dated visual habits.',
    featured: true,
    updatedAt: '2026-11-15',
    imageUrl: '/images/studio/namibian_architecture_staff_1796560410333.webp',
    imageWidth: 1200,
    imageHeight: 896,
    summary:
      'Preserve customer recognition while speeding up page loads and simplifying your calls to action.',
    whenToUse:
      'Best when business operations outgrew a legacy website.',
    deliverables: [
      'Existing Brand Equity Review',
      'Refined Visual Hierarchy',
      'Updated Page Copy & Component Kit',
    ],
    featuredCaseStudySlug: 'big-brother-guesthouse',
  },
  {
    slug: 'launch-the-platform',
    index: '04',
    pillar: 'Studio',
    title: 'Launch the Platform',
    tagline: 'Fast websites built for mobile visitors and WhatsApp inquiries.',
    featured: true,
    updatedAt: '2026-11-22',
    imageUrl: '/images/clients/oryx-institute.webp',
    imageWidth: 960,
    imageHeight: 676,
    summary:
      'Production websites engineered with plain pricing guides and direct WhatsApp lead routing.',
    whenToUse:
      'Best when a primary business site needs to ship within weeks.',
    deliverables: [
      'Information Architecture & Copy',
      'Next.js Responsive Web Build',
      'WhatsApp Lead Routing',
      'Metadata & Core Web Vitals Pass',
    ],
    featuredCaseStudySlug: 'oryx-institute',
  },
  {
    slug: 'improve-the-journey',
    index: '05',
    pillar: 'Studio',
    title: 'Improve the Journey',
    tagline: 'Strip extra steps from booking and quote flows.',
    featured: false,
    updatedAt: '2026-10-06',
    imageUrl: '/images/clients/big-brother-guesthouse.webp',
    imageWidth: 960,
    imageHeight: 676,
    summary:
      'Identify where visitors abandon room reservations or quote forms on mobile and remove the friction.',
    whenToUse:
      'Best when search visits arrive steadily while qualified leads stall.',
    deliverables: [
      'Funnel Drop-Off Review',
      'Booking Form Simplification',
      'Mobile Tap-Target Fixes',
    ],
    featuredCaseStudySlug: 'c4-student-stay',
  },
  {
    slug: 'build-the-product',
    index: '06',
    pillar: 'Studio',
    title: 'Build the Product',
    tagline: 'Custom portals and internal operations tools.',
    featured: false,
    updatedAt: '2026-10-19',
    imageUrl: '/images/clients/kalinasho.webp',
    imageWidth: 960,
    imageHeight: 676,
    summary:
      'Customer portals and staff ordering desks verified over typical regional 3G/4G connections.',
    whenToUse:
      'Best when shared spreadsheets slow down daily dispatch or intake.',
    deliverables: [
      'Technical Scope & Data Schema',
      'TypeScript Web Application',
      'Role-Based Access Controls',
      'Automated Testing & Deployment',
    ],
    featuredCaseStudySlug: 'kalinasho',
  },
  {
    slug: 'add-intelligence',
    index: '07',
    pillar: 'Intelligence',
    title: 'Add Intelligence',
    tagline: 'Targeted AI tools built to clear repetitive staff work.',
    featured: false,
    updatedAt: '2026-11-04',
    imageUrl: '/images/studio/ai_mind_blueprint_1796483716443.webp',
    imageWidth: 1200,
    imageHeight: 896,
    summary:
      'Add citation-backed document triage or intake assistants inside tools your team already runs.',
    whenToUse:
      'Best when staff lose hours sorting tenders or repeating standard replies.',
    deliverables: [
      'Task & Bottleneck Audit',
      'Domain Assistant Integration',
      'Schema Output Validation',
    ],
    featuredCaseStudySlug: 'hola-credit',
  },
  {
    slug: 'own-the-infrastructure',
    index: '08',
    pillar: 'Intelligence',
    title: 'Own the Infrastructure',
    tagline: 'Private AI servers and open weights under local control.',
    featured: false,
    updatedAt: '2026-10-12',
    imageUrl: '/images/studio/intelligence_compute_collage_1796483712439.webp',
    imageWidth: 1200,
    imageHeight: 670,
    summary:
      'Deploy open-weight models plus private document indexing on servers controlled by your organization.',
    whenToUse:
      'Needed when procurement rules or predictable billing rule out public AI APIs.',
    deliverables: [
      'Hardware Sizing Plan',
      'Private Model Inference Setup',
      'Document Search Index',
      'Team Access Governance',
    ],
    featuredCaseStudySlug: 'mendozer',
  },
  {
    slug: 'design-systems',
    index: '09',
    pillar: 'System',
    title: 'Design Systems',
    tagline: 'Reusable UI tokens and accessible components for product teams.',
    featured: false,
    updatedAt: '2026-11-20',
    imageUrl: '/images/studio/studio_naming_collage_1796483716819.webp',
    imageWidth: 1200,
    imageHeight: 896,
    summary:
      'Package spacing tokens and accessible UI primitives into versioned code shared across teams.',
    whenToUse:
      'Helpful once an organization maintains multiple web properties.',
    deliverables: [
      'Design Token Package',
      'Accessible UI Component Kit',
      'Live Documentation Page',
    ],
    featuredCaseStudySlug: 'oryx-institute',
  },
  {
    slug: 'free-site-audit',
    index: '10',
    pillar: 'System',
    title: 'Free Site Audit',
    tagline: 'Candid notes on page speed and mobile clarity.',
    featured: false,
    updatedAt: '2026-12-01',
    imageUrl: '/images/studio/oryx_studio_showreel_1796483711978.webp',
    imageWidth: 1280,
    imageHeight: 714,
    summary:
      'Send any public URL for a plain written checklist covering speed bottlenecks and inquiry friction.',
    whenToUse:
      'Practical starting check before funding a full rebuild.',
    deliverables: [
      'Above-the-Fold Copy Review',
      'Mobile Layout & Touch Check',
      'Lead Funnel Findings List',
    ],
    featuredCaseStudySlug: 'weca-offroad',
  },
  {
    slug: 'senior-build-sprint',
    index: '11',
    pillar: 'System',
    title: 'Senior Build Sprint',
    tagline: 'Scope and launch directly with senior contributors.',
    featured: false,
    updatedAt: '2026-11-26',
    imageUrl: '/images/studio/namibian_architecture_staff_1796560410333.webp',
    imageWidth: 1200,
    imageHeight: 896,
    summary:
      'The designers and engineers scoping your sprint handle development directly without account layers.',
    whenToUse:
      'Built for teams preferring direct technical communication over agency handoffs.',
    deliverables: [
      '01. Scope & Priority Workshop',
      '02. Interface & Copy Drafts',
      '03. Production Build & Quality Assurance',
    ],
    featuredCaseStudySlug: 'c4-restaurant',
  },
];

export const PROGRAM_FAQS: ProgramFaqItem[] = [
  {
    question: 'How much does a brand system or website build cost in Namibia?',
    answer:
      'Planning tiers cover Foundation / Sprint scopes From N$ 4,500, Growth / Full Build packages From N$ 10,500, Scale / Platform builds From N$ 24,000, and Enterprise / Custom Systems From N$ 45,000+. Fixed project fees are confirmed in writing after scoping.',
  },
  {
    question: 'How fast can The Tangison Studio launch a production platform?',
    answer:
      'Foundation sprints ship in 1 to 2 weeks. Full company sites usually launch in 3 to 5 weeks, while custom portals or private AI deployments run 5 to 8+ weeks depending on integration scope.',
  },
  {
    question: 'Do we keep ownership of source code, domains, and design tokens?',
    answer:
      'Yes. Once milestones settle under the signed Statement of Work, all project brand files, design tokens, and production source repositories transfer directly to your organization.',
  },
  {
    question: 'What is included in the Free Site Audit in Windhoek?',
    answer:
      'Share your URL on the contact page and receive a written one-page teardown covering mobile speed and WhatsApp conversion within two working days.',
  },
];

export function buildProgramsFaqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://studio.tangison.com/programs#faq',
    url: 'https://studio.tangison.com/programs',
    isPartOf: { '@id': 'https://studio.tangison.com/programs#collection' },
    mainEntity: PROGRAM_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildProgramsCollectionJsonLd(siteUrl: string, studioName: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/programs#collection`,
    url: `${siteUrl}/programs`,
    name: `Capabilities & Pricing | ${studioName}`,
    description:
      'Eleven modular capabilities spanning brand positioning, web software, and self-hosted AI infrastructure in Windhoek.',
    inLanguage: 'en-NA',
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#organization` },
    breadcrumb: { '@id': `${siteUrl}/programs#breadcrumb` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PROGRAMS.length,
      itemListElement: PROGRAMS.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${siteUrl}/programs/${p.slug}`,
        name: p.title,
        description: p.summary,
      })),
    },
  };
}

export function buildProgramServiceJsonLd(program: ProgramItem, siteUrl: string, studioName: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteUrl}/programs/${program.slug}#service`,
    name: program.title,
    serviceType: program.pillar,
    description: `${program.summary} ${program.tagline}`,
    image: {
      '@type': 'ImageObject',
      url: `${siteUrl}${program.imageUrl}`,
      width: program.imageWidth,
      height: program.imageHeight,
    },
    provider: {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: studioName,
      url: `${siteUrl}/`,
    },
    areaServed: [
      { '@type': 'Country', name: 'Namibia' },
      { '@type': 'Country', name: 'South Africa' },
      { '@type': 'Country', name: 'Botswana' },
    ],
    inLanguage: 'en-NA',
    url: `${siteUrl}/programs/${program.slug}`,
    mainEntityOfPage: { '@id': `${siteUrl}/programs/${program.slug}#webpage` },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${program.title} Deliverables`,
      itemListElement: program.deliverables.map((deliverable) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: deliverable.replace(/^\d+\.\s*/, ''),
        },
      })),
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'NAD',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'NAD',
        minPrice: 4500,
        valueAddedTaxIncluded: false,
      },
      url: `${siteUrl}/contact?program=${program.slug}`,
    },
    isRelatedTo: { '@id': `${siteUrl}/programs#collection` },
  };
}

