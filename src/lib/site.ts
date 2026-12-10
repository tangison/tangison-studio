import type { Metadata } from 'next';

export const SITE_URL = 'https://studio.tangison.com';

export const JV_HOST = {
  enabled: true,
  url: 'https://studio.oryxinstitute.org',
} as const;

export const STUDIO_NAME = 'The Tangison Studio';
export const OG_IMAGE_PATH = '/og-cover.jpg';
export const OG_IMAGE_ALT =
  'The Tangison Studio in Windhoek, Namibia builds brand systems and web software for regional organizations.';

export const DESIGN_TOKENS = {
  warmPaper: '#f8f8f7',
  espressoInk: '#140700',
  studioTeal: '#0f766e',
  mutedInk: '#5e5855',
  stoneRule: '#d0d0c8',
} as const;

export interface PricingTier {
  id: string;
  name: string;
  priceLabel: string;
  cadence: string;
  summary: string;
  idealFor: string;
  deliverablesIncluded: string[];
  supportSla: string;
  revisionRounds: string;
  sourceOwnership: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'foundation',
    name: 'Foundation / Sprint',
    priceLabel: 'From N$ 4,500',
    cadence: '1 to 2 weeks',
    summary: 'Positioning review paired with targeted visual updates or a focused single-page launch.',
    idealFor: 'New ventures and urgent landing-page repairs.',
    deliverablesIncluded: [
      'Positioning review and message structure',
      'Mobile-first single-page layout',
      'Direct WhatsApp inquiry routing',
      'Core on-page metadata and speed pass',
    ],
    supportSla: '14-day post-launch warranty',
    revisionRounds: '2 scheduled review rounds',
    sourceOwnership: 'Full handoff upon final milestone',
  },
  {
    id: 'growth',
    name: 'Growth / Full Build',
    priceLabel: 'From N$ 10,500',
    cadence: '3 to 5 weeks',
    summary: 'Complete visual identity paired with a multi-page website and direct WhatsApp lead routing.',
    idealFor: 'Hospitality operators and established firms updating an older site.',
    deliverablesIncluded: [
      'Logo mark, color palette, and type scale',
      'Up to 8 statically rendered Next.js pages',
      'Validated brief form and WhatsApp handoff',
      'Technical search optimization and sitemap setup',
    ],
    supportSla: '14-day warranty and 1-day reply SLA',
    revisionRounds: '3 scheduled review rounds',
    sourceOwnership: 'Full handoff of brand files and repo',
  },
  {
    id: 'scale',
    name: 'Scale / Platform',
    priceLabel: 'From N$ 24,000',
    cadence: '5 to 8 weeks',
    summary: 'Custom client portals, booking flows, and reusable interface modules.',
    idealFor: 'Larger institutions and multi-department teams.',
    deliverablesIncluded: [
      'Versioned design tokens and UI component kit',
      'Custom booking, intake, or portal workflows',
      'Static site search and WCAG 2.1 AA audit',
      'Automated test coverage on critical logic',
    ],
    supportSla: '30-day stabilization and priority SLA',
    revisionRounds: 'Weekly sprint reviews',
    sourceOwnership: 'Organization repository transfer',
  },
  {
    id: 'enterprise',
    name: 'Enterprise / Custom Systems',
    priceLabel: 'From N$ 45,000+',
    cadence: '8+ weeks',
    summary: 'Private AI servers and internal document search connected to custom web software.',
    idealFor: 'Regulated organizations and multi-site groups.',
    deliverablesIncluded: [
      'Dedicated retrieval index for internal documents',
      'Self-hosted model inference and access controls',
      'Security header hardening and compliance docs',
      'Team training through Oryx Institute cohorts',
    ],
    supportSla: 'Written Statement of Work SLA',
    revisionRounds: 'Milestone sign-off per phase',
    sourceOwnership: 'Full infrastructure and code ownership',
  },
];

export interface PricingMatrixRow {
  specification: string;
  foundation: string;
  growth: string;
  scale: string;
  enterprise: string;
}

export const PRICING_SPEC_MATRIX: PricingMatrixRow[] = [
  {
    specification: 'Typical launch timeline',
    foundation: '1 to 2 weeks',
    growth: '3 to 5 weeks',
    scale: '5 to 8 weeks',
    enterprise: '8+ weeks',
  },
  {
    specification: 'Custom visual identity & tokens',
    foundation: 'Targeted refresh',
    growth: 'Full system',
    scale: 'Multi-brand tokens',
    enterprise: 'Full system & docs',
  },
  {
    specification: 'Architecture & SEO setup',
    foundation: 'Metadata & sitemap',
    growth: 'Full JSON-LD & speed pass',
    scale: 'Full index & search',
    enterprise: 'Custom routing & audit',
  },
  {
    specification: 'Lead & workflow routing',
    foundation: 'WhatsApp direct',
    growth: 'Validated brief + WhatsApp',
    scale: 'Custom portals & APIs',
    enterprise: 'Private AI & internal tools',
  },
  {
    specification: 'Post-launch defect warranty',
    foundation: '14 calendar days',
    growth: '14 calendar days',
    scale: '30 calendar days',
    enterprise: 'Per signed contract',
  },
  {
    specification: 'Full code & asset ownership',
    foundation: 'Yes',
    growth: 'Yes',
    scale: 'Yes',
    enterprise: 'Yes',
  },
];

export interface FaqEntry {
  id: string;
  category: 'Pricing & Billing' | 'Timelines & Process' | 'Technical & Security' | 'Policies & Joint Venture';
  question: string;
  answer: string;
}

export const STUDIO_FAQS: FaqEntry[] = [
  {
    id: 'faq-cost-brackets',
    category: 'Pricing & Billing',
    question: 'How much does a brand system or website build cost in Namibia?',
    answer:
      'Foundation sprints start From N$ 4,500, multi-page full builds start From N$ 10,500, custom platforms start From N$ 24,000, and private AI systems start From N$ 45,000+. Exact fixed fees are confirmed in writing after a scoping call.',
  },
  {
    id: 'faq-payment-milestones',
    category: 'Pricing & Billing',
    question: 'How do deposits and milestone invoices work?',
    answer:
      'Commercial builds follow written milestones in a signed Statement of Work, usually starting with a 40 to 50% commencement deposit, followed by a design review milestone and a launch sign-off invoice.',
  },
  {
    id: 'faq-launch-speed',
    category: 'Timelines & Process',
    question: 'How fast can The Tangison Studio launch a production platform?',
    answer:
      'Foundation sprints ship in 1 to 2 weeks. Multi-page company websites ship in 3 to 5 weeks, while custom client portals and private AI deployments run 5 to 8+ weeks depending on integration scope.',
  },
  {
    id: 'faq-direct-engineers',
    category: 'Timelines & Process',
    question: 'Who handles communication once a sprint starts?',
    answer:
      'The designers and software engineers writing your code handle scoping and weekly reviews directly, with replies within 1 business day over email or WhatsApp.',
  },
  {
    id: 'faq-code-ownership',
    category: 'Technical & Security',
    question: 'Do clients keep ownership of source code, domains, and design tokens?',
    answer:
      'Yes. Once milestones settle under the executed Statement of Work, all brand files, design tokens, domain DNS records, and production Git repositories transfer directly to your organization.',
  },
  {
    id: 'faq-security-headers',
    category: 'Technical & Security',
    question: 'What security and accessibility baselines are included in web builds?',
    answer:
      'Every production site ships with strict Content-Security-Policy headers, HTTPS enforcement, WCAG 2.1 AA color contrast ratios of at least 4.5:1 on body text, keyboard navigation, and automated logic tests.',
  },
  {
    id: 'faq-free-audit',
    category: 'Timelines & Process',
    question: 'What is included in the free site audit?',
    answer:
      'Submit your public domain on the contact page and receive a written 1-page review covering load speed, mobile readability, and WhatsApp lead flow within two business days.',
  },
  {
    id: 'faq-jv-entity',
    category: 'Policies & Joint Venture',
    question: 'How does the joint venture between Tangison Technologies and Oryx Institute work?',
    answer:
      'The Tangison Studio operates on both studio.tangison.com and studio.oryxinstitute.org as an official joint venture. Tangison Technologies CC handles commercial software and design contracting, while Oryx Institute leads applied research and technical training cohorts in Windhoek.',
  },
];

export interface LeadershipProfile {
  id: string;
  name: string;
  role: string;
  entity: string;
  bio: string;
  imageUrl: string;
  alt: string;
}

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: 'tangison-principal',
    name: 'Tangeni Shilongo',
    role: 'Managing Principal, Engineering & Infrastructure',
    entity: 'Tangison Technologies CC',
    bio: 'Leads software architecture, private AI server deployments, and technical vendor onboarding for commercial and public-sector builds in Windhoek.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    alt: 'Portrait of software engineering principal in studio workspace',
  },
  {
    id: 'design-systems-lead',
    name: 'Ndapewa Shikongo',
    role: 'Head of Brand Systems & Accessibility',
    entity: 'The Tangison Studio',
    bio: 'Directs typography, visual identity systems, and WCAG 2.1 AA interface audits across hospitality, fintech, and industrial platforms.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    alt: 'Portrait of brand design and accessibility lead in studio office',
  },
  {
    id: 'oryx-research-director',
    name: 'Selma Amupanda',
    role: 'Director of Applied Research & Training',
    entity: 'Oryx Institute',
    bio: 'Coordinates joint polytechnic student cohorts, production code reviews, and applied AI workshops across Windhoek.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
    alt: 'Portrait of applied research director at Oryx Institute',
  },
];

export const WINDHOEK_STUDIO_PHOTO = {
  url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
  width: 1600,
  height: 1067,
  alt: 'Architectural studio workspace for design and software engineering collaboration in Windhoek',
} as const;

export const TANGISON_CONTACT = {
  brandName: STUDIO_NAME,
  parentName: 'Tangison Technologies CC',
  parentUrl: 'https://tangison.com/?utm_source=studio.tangison.com&utm_medium=nav&utm_campaign=cross-site',
  oryxName: 'Oryx Institute',
  oryxUrl: 'https://oryxinstitute.org/?utm_source=studio.tangison.com&utm_medium=nav&utm_campaign=joint-venture',
  studioUrl: SITE_URL,
  oryxStudioUrl: JV_HOST.url,
  email: 'studio@tangison.com',
  whatsappNumber: '264853411522',
  whatsappDisplay: '+264 85 341 1522',
  location: 'Windhoek West, Namibia',
  streetAddress: 'Windhoek West',
  city: 'Windhoek',
  countryCode: 'NA',
  hours: 'Monday to Friday, 08:00 to 17:00 CAT',
  linkedinUrl: 'https://www.linkedin.com/company/tangison',
  githubUrl: 'https://github.com/tangison',
} as const;

export interface JointVenturePartner {
  id: 'tangison-technologies' | 'oryx-institute';
  name: string;
  role: string;
  url: string;
  studioMirrorUrl: string;
  displayUrl: string;
  studioMirrorDisplay: string;
  logoUrl: string;
  logoWidth: number;
  logoHeight: number;
}

export const JOINT_VENTURE_PARTNERS: JointVenturePartner[] = [
  {
    id: 'tangison-technologies',
    name: 'Tangison Technologies',
    role: 'Applied Engineering & AI Infrastructure',
    url: 'https://tangison.com/?utm_source=studio.tangison.com&utm_medium=joint-venture&utm_campaign=backlink',
    studioMirrorUrl: SITE_URL,
    displayUrl: 'tangison.com',
    studioMirrorDisplay: 'studio.tangison.com',
    logoUrl: '/logos/tangison-technologies.svg',
    logoWidth: 2168,
    logoHeight: 642,
  },
  {
    id: 'oryx-institute',
    name: 'Oryx Institute',
    role: 'Polytechnic Education & Applied Research',
    url: 'https://oryxinstitute.org/?utm_source=studio.tangison.com&utm_medium=joint-venture&utm_campaign=backlink',
    studioMirrorUrl: JV_HOST.url,
    displayUrl: 'oryxinstitute.org',
    studioMirrorDisplay: 'studio.oryxinstitute.org',
    logoUrl: '/logos/oryx-institute.svg',
    logoWidth: 646,
    logoHeight: 223,
  },
];

export interface TrustedClientItem {
  id: string;
  name: string;
  sector: string;
  href: string;
  external: boolean;
  logoUrl: string;
  width: number;
  height: number;
}

export const TRUSTED_CLIENTS: TrustedClientItem[] = [
  {
    id: 'mendozer',
    name: 'Mendozer',
    sector: 'Engineering & Infrastructure',
    href: 'https://mendozer.com',
    external: true,
    logoUrl: '/logos/mendozer.svg',
    width: 894,
    height: 230,
  },
  {
    id: 'liger-tours',
    name: 'Liger Tours',
    sector: 'Safari & Tours',
    href: 'https://ligertours.com',
    external: true,
    logoUrl: '/logos/liger-tours.svg',
    width: 2560,
    height: 841,
  },
  {
    id: 'oryx-institute',
    name: 'Oryx Institute',
    sector: 'Polytechnic & Research',
    href: 'https://oryxinstitute.org',
    external: true,
    logoUrl: '/logos/oryx-institute.svg',
    width: 646,
    height: 223,
  },
  {
    id: 'hola-credit',
    name: 'Hola Credit',
    sector: 'Digital Credit & Fintech',
    href: 'https://hola.tangison.com',
    external: true,
    logoUrl: '/logos/hola-credit.svg',
    width: 390,
    height: 84,
  },
  {
    id: 'mm-engineering',
    name: 'M&M Engineering',
    sector: 'Engineering & Consultancy',
    href: 'https://www.mmengineeringcc.com',
    external: true,
    logoUrl: '/logos/mm-engineering.svg',
    width: 1750,
    height: 420,
  },
  {
    id: 'mundesha',
    name: 'Mundesha',
    sector: 'Trade Services',
    href: 'https://mundesha.com',
    external: true,
    logoUrl: '/logos/mundesha.svg',
    width: 3510,
    height: 1107,
  },
  {
    id: 'smarth2o',
    name: 'Smart H2O',
    sector: 'Water Refill Technology',
    href: 'https://smarth2o.com.na',
    external: true,
    logoUrl: '/logos/smarth2o.svg',
    width: 883,
    height: 253,
  },
  {
    id: 'c4-restaurant',
    name: 'C4 Restaurant & Bar',
    sector: 'Dining & Hospitality',
    href: 'https://www.c4restaurant.com',
    external: true,
    logoUrl: '/logos/c4-restaurant.svg',
    width: 816,
    height: 246,
  },
];

export interface ShowreelChapter {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  width: number;
  height: number;
  caption: string;
}

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'tangison-practice',
    title: 'Studio & Intelligence Collage',
    subtitle: 'The Tangison Studio, Windhoek',
    imageUrl: '/images/studio/oryx_studio_showreel_1796483711978.webp',
    width: 1280,
    height: 714,
    caption: 'Oryx identity studies alongside type grids assembled in Windhoek.',
  },
  {
    id: 'namibian-architecture-staff',
    title: 'Namibian Architecture & Builders',
    subtitle: 'Windhoek Studio',
    imageUrl: '/images/studio/namibian_architecture_staff_1796560410333.webp',
    width: 1200,
    height: 896,
    caption: 'Windhoek architectural stonework paired with portraits of our engineering staff.',
  },
  {
    id: 'skeleton-coast-heritage',
    title: 'Skeleton Coast Heritage & Systems',
    subtitle: 'Structure Built to Last',
    imageUrl: '/images/studio/skeleton_coast_shipwreck_1796560411236.webp',
    width: 1280,
    height: 714,
    caption: 'Skeleton Coast textures set against clean grid layouts.',
  },
  {
    id: 'applied-intelligence',
    title: 'Self-Hosted Intelligence',
    subtitle: 'Private AI Compute & Custom Systems',
    imageUrl: '/images/studio/intelligence_compute_collage_1796483712439.webp',
    width: 1200,
    height: 670,
    caption: 'On-premise AI server builds paired with practical internal workflow tools.',
  },
];

export interface CareerRole {
  id: string;
  title: string;
  studio: 'Windhoek' | 'Remote';
  department: string;
  type: string;
}

export const OPEN_CAREERS: CareerRole[] = [
  {
    id: 'senior-brand-designer-whk',
    title: 'Senior Brand & Systems Designer',
    studio: 'Windhoek',
    department: 'Studio',
    type: 'Full-time / Hybrid',
  },
  {
    id: 'product-engineer-ts',
    title: 'Full-Stack TypeScript Product Engineer',
    studio: 'Windhoek',
    department: 'Studio & Web',
    type: 'Full-time',
  },
  {
    id: 'applied-ai-engineer',
    title: 'Applied Intelligence Systems Engineer',
    studio: 'Remote',
    department: 'Intelligence',
    type: 'Full-time',
  },
  {
    id: 'strategy-editorial-lead',
    title: 'Brand Strategist & Editorial Writer',
    studio: 'Remote',
    department: 'Studio Notes',
    type: 'Contract / Full-time',
  },
];

export function getSameAsUrls(): string[] {
  const urls = [
    'https://tangison.com',
    'https://oryxinstitute.org',
    TANGISON_CONTACT.linkedinUrl,
    TANGISON_CONTACT.githubUrl,
  ];
  if (JV_HOST.enabled) {
    urls.splice(2, 0, JV_HOST.url);
  }
  return urls;
}

export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}): Metadata {
  const canonicalUrl = options.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${options.path}`;
  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: options.noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: options.title,
      description: options.description,
      url: canonicalUrl,
      siteName: STUDIO_NAME,
      locale: 'en_NA',
      type: options.type ?? 'website',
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
      title: options.title,
      description: options.description,
      images: [
        {
          url: `${SITE_URL}${OG_IMAGE_PATH}`,
          alt: OG_IMAGE_ALT,
        },
      ],
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: STUDIO_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`,
    email: TANGISON_CONTACT.email,
    sameAs: getSameAsUrls(),
    parentOrganization: [
      {
        '@type': 'Organization',
        name: 'Tangison Technologies',
        url: 'https://tangison.com',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Oryx Institute',
        url: 'https://oryxinstitute.org',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: TANGISON_CONTACT.streetAddress,
      addressLocality: TANGISON_CONTACT.city,
      addressCountry: TANGISON_CONTACT.countryCode,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Project Inquiries',
      email: TANGISON_CONTACT.email,
      telephone: '+264853411522',
      areaServed: ['NA', 'ZA', 'BW'],
      availableLanguage: ['en'],
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: STUDIO_NAME,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-NA',
    dateModified: '2026-12-08',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/programs?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqEntry[] = STUDIO_FAQS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/contact#localbusiness`,
    name: STUDIO_NAME,
    url: `${SITE_URL}/contact`,
    email: TANGISON_CONTACT.email,
    telephone: '+264853411522',
    priceRange: 'N$ 4,500 - N$ 45,000+',
    address: {
      '@type': 'PostalAddress',
      streetAddress: TANGISON_CONTACT.streetAddress,
      addressLocality: TANGISON_CONTACT.city,
      addressCountry: TANGISON_CONTACT.countryCode,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '17:00',
      },
    ],
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
  };
}
