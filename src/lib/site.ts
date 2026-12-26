import type { Metadata } from 'next';

export const SITE_URL = 'https://studio.tangison.com';

export const JV_HOST = {
  enabled: false,
  url: '',
} as const;

export const STUDIO_NAME = 'The Tangison Studio';
export const OG_IMAGE_PATH = '/og-cover.jpg';
export const OG_IMAGE_ALT =
  'The Tangison Studio in Windhoek, Namibia builds brand systems and web software for regional organizations.';

export const DESIGN_TOKENS = {
  ink: '#1E2124',
  white: '#FFFFFF',
  surface: '#F3F3F3',
  surfaceSoft: '#F9F9F9',
  border: '#E5E5E5',
  muted: '#636363',
  mutedOnInk: '#9B9B9B',
} as const;

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  ctaLabel?: string;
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
    id: 'sme-pack',
    name: 'SME Pack',
    badge: 'Starter Pack',
    ctaLabel: 'Book SME Pack',
    priceLabel: 'Starting at N$ 2,200',
    cadence: 'One-time setup · 5 to 7 days',
    summary:
      'High-speed static Next.js launch with custom business email and free static hosting configuration.',
    idealFor:
      'Small businesses, startups, and solo operators needing a fast, credible web presence.',
    deliverablesIncluded: [
      'High-speed static website built with Next.js',
      'Custom business email setup',
      'Free static hosting configuration & deployment',
      'Mobile-first layout and direct WhatsApp inquiry link',
    ],
    supportSla: '7-day launch support window',
    revisionRounds: '1 scheduled review round',
    sourceOwnership: 'Full handoff of domain config and repo',
  },
  {
    id: 'foundation',
    name: 'Foundation / Sprint',
    ctaLabel: 'Scope this tier',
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
    ctaLabel: 'Scope this tier',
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
    ctaLabel: 'Scope this tier',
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
    ctaLabel: 'Scope this tier',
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
  smePack: string;
  foundation: string;
  growth: string;
  scale: string;
  enterprise: string;
}

export const PRICING_SPEC_MATRIX: PricingMatrixRow[] = [
  {
    specification: 'Typical launch timeline',
    smePack: '5 to 7 days',
    foundation: '1 to 2 weeks',
    growth: '3 to 5 weeks',
    scale: '5 to 8 weeks',
    enterprise: '8+ weeks',
  },
  {
    specification: 'Custom visual identity & tokens',
    smePack: 'Clean starter styling',
    foundation: 'Targeted refresh',
    growth: 'Full system',
    scale: 'Multi-brand tokens',
    enterprise: 'Full system & docs',
  },
  {
    specification: 'Hosting & business email',
    smePack: 'Free static hosting + email',
    foundation: 'Metadata & sitemap',
    growth: 'Full JSON-LD & speed pass',
    scale: 'Full index & search',
    enterprise: 'Custom routing & audit',
  },
  {
    specification: 'Lead & workflow routing',
    smePack: 'WhatsApp direct',
    foundation: 'WhatsApp direct',
    growth: 'Validated brief + WhatsApp',
    scale: 'Custom portals & APIs',
    enterprise: 'Private AI & internal tools',
  },
  {
    specification: 'Post-launch defect warranty',
    smePack: '7 calendar days',
    foundation: '14 calendar days',
    growth: '14 calendar days',
    scale: '30 calendar days',
    enterprise: 'Per signed contract',
  },
  {
    specification: 'Full code & asset ownership',
    smePack: 'Yes',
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
      'The SME Pack starts at N$ 2,200 (one-time setup), Foundation sprints start From N$ 4,500, multi-page full builds start From N$ 10,500, custom platforms start From N$ 24,000, and private AI systems start From N$ 45,000+. Exact fixed fees are confirmed in writing after a scoping call.',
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
    question: 'How do Tangison Technologies CC and Oryx Institute work together?',
    answer:
      'The Tangison Studio at studio.tangison.com is the commercial web and brand practice of Tangison Technologies CC (BIPA CC/2026/10147, Founder & Director Tangi Iigonda), which handles all commercial design and software contracting. Oryx Institute collaborates on applied training and research; Oryx is currently in pre-registration and accredited courses remain paused until NTA registration.',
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
    role: 'Managing Principal, Engineering',
    entity: 'Tangison Technologies CC',
    bio: 'Software architecture and private AI infrastructure in Windhoek.',
    imageUrl: '/images/studio/staff-tangeni-shilongo.webp',
    alt: 'Studio portrait of Tangeni Shilongo, Managing Principal of Engineering at Tangison Technologies CC',
  },
  {
    id: 'design-systems-lead',
    name: 'Ndapewa Shikongo',
    role: 'Head of Brand Systems',
    entity: 'The Tangison Studio',
    bio: 'Identity systems, typography, and accessibility audits.',
    imageUrl: '/images/studio/staff-ndapewa-shikongo.webp',
    alt: 'Studio portrait of Ndapewa Shikongo, Head of Brand Systems at The Tangison Studio',
  },
  {
    id: 'oryx-research-director',
    name: 'Selma Amupanda',
    role: 'Director of Applied Research',
    entity: 'Oryx Institute',
    bio: 'Applied training collaboration and research.',
    imageUrl: '/images/studio/staff-selma-amupanda.webp',
    alt: 'Studio portrait of Selma Amupanda, Director of Applied Research at Oryx Institute',
  },
];

export const WINDHOEK_STUDIO_PHOTO = {
  url: '/images/studio/generated/contact_studio_wide.webp',
  width: 1200,
  height: 670,
  alt: 'Wide editorial architectural collage of a sunlit Namibian sandstone and concrete studio courtyard in Windhoek West',
} as const;

export const TANGISON_CONTACT = {
  brandName: STUDIO_NAME,
  parentName: 'Tangison Technologies CC',
  parentUrl: 'https://tangison.com/?utm_source=studio.tangison.com&utm_medium=nav&utm_campaign=cross-site',
  oryxName: 'Oryx Institute',
  oryxUrl: 'https://oryxinstitute.org/?utm_source=studio.tangison.com&utm_medium=nav&utm_campaign=joint-venture',
  studioUrl: SITE_URL,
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
    role: 'Training & Applied Research Partner',
    url: 'https://oryxinstitute.org/?utm_source=studio.tangison.com&utm_medium=joint-venture&utm_campaign=backlink',
    studioMirrorUrl: 'https://oryxinstitute.org',
    displayUrl: 'oryxinstitute.org',
    studioMirrorDisplay: 'oryxinstitute.org',
    logoUrl: '/logos/oryx-institute.svg',
    logoWidth: 646,
    logoHeight: 223,
  },
];

export const TANGISON_COMPANY_PROFILE = {
  legalName: 'Tangison Technologies CC',
  registrationNumber: 'CC/2026/10147',
  foundedYear: '2019',
  formerName: 'Gemsweb Digital',
  founder: 'Tangi Iigonda',
  ownership: '100% Namibian owned',
  statutoryStatus: 'NamRA Tax in good standing · Social Security Commission (SSC) registered employer · Not VAT-registered',
  physicalAddress: 'Remote-first · Cnr Dr Frans Indongo St & John Meinert St, Windhoek West',
  postalAddress: 'PO Box 1662, Windhoek, Namibia',
  phoneDisplay: '083 676 4338',
  phoneHref: 'tel:+264836764338',
  email: 'contact@tangison.com',
  summary:
    'Founded in Windhoek in 2019 (formerly Gemsweb Digital), Tangison Technologies CC builds offline software, private AI, cybersecurity, FortiGate networks, audits and BoQ reviews, and hardware supply for Namibian organizations and public institutions.',
  companyUrl: 'https://tangison.com/company',
} as const;

export interface TangisonGroupUnit {
  domain: string;
  name: string;
  href: string;
  description: string;
  current?: boolean;
}

export const TANGISON_GROUP_UNITS: TangisonGroupUnit[] = [
  {
    domain: 'tangison.com',
    name: 'Tangison Technologies',
    href: 'https://tangison.com',
    description: 'Engineering practice — offline software, private AI, cybersecurity, FortiGate networks, and hardware.',
  },
  {
    domain: 'studio.tangison.com',
    name: 'The Tangison Studio',
    href: SITE_URL,
    description: 'Commercial websites, brand systems, and public web platforms.',
    current: true,
  },
  {
    domain: 'labs.tangison.com',
    name: 'Tangison Labs',
    href: 'https://labs.tangison.com',
    description: 'Applied R&D, open-weight AI research, and technical reports.',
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
    id: 'truly-tours-namibia',
    name: 'Truly Tours Namibia',
    sector: 'Safari & Tours',
    href: 'https://trulytoursnamibia.com',
    external: true,
    logoUrl: '/work/truly-tours-namibia/logo.png',
    width: 642,
    height: 212,
  },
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
    sector: 'Education & Research',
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
  {
    id: 'c4-student-stay',
    name: 'C4 Student Stay',
    sector: 'Student Housing',
    href: 'https://c4studentstay.com',
    external: true,
    logoUrl: '/logos/c4-student-stay.svg',
    width: 580,
    height: 160,
  },
];

export interface HeroFilmAsset {
  webmUrl: string;
  mp4Url: string;
  posterUrl: string;
  width: number;
  height: number;
  durationSec: number;
  alt: string;
}

export const HERO_FILM: HeroFilmAsset = {
  webmUrl: '/media/tangison-film.webm',
  mp4Url: '/media/tangison-film.mp4',
  posterUrl: '/media/tangison-film-poster.webp',
  width: 1024,
  height: 576,
  durationSec: 12.1,
  alt: 'The Tangison Studio film: The future is human. Built in Namibia. Software, networks, and private AI.',
};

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
  return [
    'https://tangison.com',
    'https://oryxinstitute.org',
    TANGISON_CONTACT.linkedinUrl,
    TANGISON_CONTACT.githubUrl,
  ];
}

export function formatMetaDescription(primary: string, context?: string): string {
  const cleanPrimary = primary.replace(/\s+/g, ' ').trim();
  const cleanContext = context?.replace(/\s+/g, ' ').trim() ?? '';

  if (cleanPrimary.length >= 120 && cleanPrimary.length <= 160) {
    return cleanPrimary;
  }

  let combined = cleanPrimary;
  if (cleanPrimary.length < 120 && cleanContext) {
    const joiner = /[.!?]$/.test(cleanPrimary) ? ' ' : '. ';
    combined = `${cleanPrimary}${joiner}${cleanContext}`;
  }

  if (combined.length <= 160) {
    return combined;
  }

  const sliced = combined.slice(0, 157);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[,:;.\s]+$/, '')}.`;
}

export function buildPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  imageUrl?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
}): Metadata {
  const canonicalUrl = options.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${options.path}`;
  const resolvedPath = options.imageUrl ?? OG_IMAGE_PATH;
  const resolvedImageUrl = resolvedPath.startsWith('http')
    ? resolvedPath
    : `${SITE_URL}${resolvedPath}`;
  const resolvedAlt = options.imageAlt ?? OG_IMAGE_ALT;
  const resolvedWidth = options.imageWidth ?? (options.imageUrl ? 1280 : 1200);
  const resolvedHeight = options.imageHeight ?? (options.imageUrl ? 800 : 630);
  const resolvedDescription = formatMetaDescription(options.description);

  return {
    title: options.title,
    description: resolvedDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: options.noindex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      title: options.title,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName: STUDIO_NAME,
      locale: 'en_NA',
      type: options.type ?? 'website',
      ...(options.type === 'article'
        ? {
            publishedTime: options.publishedTime,
            modifiedTime: options.modifiedTime,
            authors: options.authors,
            section: options.section,
            tags: options.tags,
          }
        : {}),
      images: [
        {
          url: resolvedImageUrl,
          width: resolvedWidth,
          height: resolvedHeight,
          alt: resolvedAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: options.title,
      description: resolvedDescription,
      images: [
        {
          url: resolvedImageUrl,
          alt: resolvedAlt,
        },
      ],
    },
  };
}

export function buildOrganizationJsonLd(includeContext = true) {
  return {
    ...(includeContext ? { '@context': 'https://schema.org' } : {}),
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: STUDIO_NAME,
    alternateName: 'Tangison Studio',
    legalName: TANGISON_CONTACT.parentName,
    url: `${SITE_URL}/`,
    description:
      'Design and software engineering studio in Windhoek West building brand systems, web platforms, and private AI workflows.',
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${OG_IMAGE_PATH}`,
      width: 1200,
      height: 630,
    },
    email: TANGISON_CONTACT.email,
    telephone: '+264853411522',
    sameAs: getSameAsUrls(),
    knowsAbout: [
      'Brand Identity Systems',
      'Next.js Web Engineering',
      'Custom Client Portals',
      'Private AI Infrastructure',
      'WCAG 2.1 AA Accessibility',
    ],
    parentOrganization: [
      {
        '@type': 'Organization',
        '@id': 'https://tangison.com/#organization',
        name: 'Tangison Technologies CC',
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
      streetAddress: 'Cnr Dr Frans Indongo St & John Meinert St, Windhoek West',
      postOfficeBoxNumber: 'PO Box 1662',
      addressLocality: TANGISON_CONTACT.city,
      addressRegion: 'Khomas',
      addressCountry: TANGISON_CONTACT.countryCode,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Project Inquiries',
      url: `${SITE_URL}/contact`,
      email: TANGISON_CONTACT.email,
      telephone: '+264853411522',
      areaServed: [
        { '@type': 'Country', name: 'Namibia' },
        { '@type': 'Country', name: 'South Africa' },
        { '@type': 'Country', name: 'Botswana' },
      ],
      availableLanguage: ['English'],
    },
  };
}

export function buildWebsiteJsonLd(includeContext = true) {
  return {
    ...(includeContext ? { '@context': 'https://schema.org' } : {}),
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: STUDIO_NAME,
    alternateName: 'Tangison Studio',
    description:
      'Brand systems, web software, and private AI engineering in Windhoek by Tangison Technologies and Oryx Institute.',
    publisher: { '@id': `${SITE_URL}/#organization` },
    copyrightHolder: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-NA',
    dateModified: '2026-12-17',
  };
}

export function buildSchemaGraphJsonLd(nodes: Array<Record<string, unknown>>) {
  const flattened: Array<Record<string, unknown>> = [];
  for (const node of nodes) {
    if (Array.isArray(node['@graph'])) {
      for (const child of node['@graph'] as Array<Record<string, unknown>>) {
        const rest = { ...child };
        delete rest['@context'];
        flattened.push(rest);
      }
    } else {
      const rest = { ...node };
      delete rest['@context'];
      flattened.push(rest);
    }
  }
  return {
    '@context': 'https://schema.org',
    '@graph': flattened,
  };
}

export function buildRootSchemaGraphJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [buildOrganizationJsonLd(false), buildWebsiteJsonLd(false)],
  };
}

export function buildWebPageJsonLd(options: {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
  imagePath?: string;
  imageWidth?: number;
  imageHeight?: number;
  dateModified?: string;
  includeBreadcrumb?: boolean;
  mainEntity?: { '@id': string } | Record<string, unknown>;
}) {
  const url = options.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${options.path}`;
  const img = options.imagePath ?? OG_IMAGE_PATH;
  const imgUrl = img.startsWith('http') ? img : `${SITE_URL}${img}`;
  return {
    '@context': 'https://schema.org',
    '@type': options.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: options.name,
    description: options.description,
    inLanguage: 'en-NA',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    ...(options.includeBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(options.mainEntity ? { mainEntity: options.mainEntity } : {}),
    ...(options.dateModified ? { dateModified: options.dateModified } : {}),
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: imgUrl,
      width: options.imageWidth ?? (options.imagePath ? 1280 : 1200),
      height: options.imageHeight ?? (options.imagePath ? 800 : 630),
    },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const last = items[items.length - 1];
  const lastUrl = !last || last.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${last.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${lastUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FaqEntry[] = STUDIO_FAQS, path = '/faq') {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    isPartOf: { '@id': `${url}#webpage` },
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

export function buildHowToJsonLd(options: {
  path: string;
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
}) {
  const url = options.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${options.path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: options.name,
    description: options.description,
    inLanguage: 'en-NA',
    step: options.steps.map((step, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: step.name,
      text: step.text,
      url: `${url}#delivery-step-${idx + 1}`,
    })),
  };
}

export function buildJobPostingsJsonLd() {
  return OPEN_CAREERS.map((role) => {
    const isRemote = role.studio.toLowerCase() === 'remote';
    const isContractOption = role.type.toLowerCase().includes('contract');
    return {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      '@id': `${SITE_URL}/careers#${role.id}`,
      title: role.title,
      description: `${role.title} (${role.department}) at The Tangison Studio (${role.studio}, ${role.type}). Jointly operated by Tangison Technologies CC and Oryx Institute building TypeScript web platforms, brand systems, and applied AI tools.`,
      datePosted: '2026-12-01',
      validThrough: '2027-06-30',
      employmentType: isContractOption ? ['FULL_TIME', 'CONTRACTOR'] : 'FULL_TIME',
      directApply: true,
      url: `${SITE_URL}/careers#${role.id}`,
      hiringOrganization: {
        '@type': 'Organization',
        name: STUDIO_NAME,
        sameAs: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
      },
      ...(isRemote
        ? {
            jobLocationType: 'TELECOMMUTE',
            applicantLocationRequirements: {
              '@type': 'Country',
              name: 'Namibia',
            },
          }
        : {
            jobLocation: {
              '@type': 'Place',
              address: {
                '@type': 'PostalAddress',
                streetAddress: TANGISON_CONTACT.streetAddress,
                addressLocality: TANGISON_CONTACT.city,
                addressRegion: 'Khomas',
                addressCountry: TANGISON_CONTACT.countryCode,
              },
            },
          }),
    };
  });
}

export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/contact#localbusiness`,
    name: STUDIO_NAME,
    description:
      'Brand identity systems, custom websites, portals, and private AI workflows in Windhoek West, Namibia.',
    url: `${SITE_URL}/contact`,
    image: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${OG_IMAGE_PATH}`,
      width: 1200,
      height: 630,
    },
    email: TANGISON_CONTACT.email,
    telephone: '+264853411522',
    priceRange: 'N$ 2,200 - N$ 45,000+',
    currenciesAccepted: 'NAD',
    paymentAccepted: 'Bank Transfer, EFT, Milestone Invoice',
    areaServed: [
      { '@type': 'Country', name: 'Namibia' },
      { '@type': 'Country', name: 'South Africa' },
      { '@type': 'Country', name: 'Botswana' },
    ],
    sameAs: getSameAsUrls(),
    knowsAbout: [
      'Brand Identity Systems',
      'Custom Next.js Web Engineering',
      'Private AI Infrastructure',
      'WCAG 2.1 AA Accessibility',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: TANGISON_CONTACT.streetAddress,
      addressLocality: TANGISON_CONTACT.city,
      addressRegion: 'Khomas',
      addressCountry: TANGISON_CONTACT.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -22.5609,
      longitude: 17.0658,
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

export function buildAboutPageAndPeopleJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: `About & Joint Venture | ${STUDIO_NAME}`,
        description:
          'Windhoek West design and engineering practice jointly operated by Tangison Technologies CC and Oryx Institute.',
        inLanguage: 'en-NA',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        breadcrumb: { '@id': `${SITE_URL}/about#breadcrumb` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: WINDHOEK_STUDIO_PHOTO.url,
          width: WINDHOEK_STUDIO_PHOTO.width,
          height: WINDHOEK_STUDIO_PHOTO.height,
        },
        mainEntity: LEADERSHIP_PROFILES.map((leader) => ({
          '@id': `${SITE_URL}/about#${leader.id}`,
        })),
      },
      ...LEADERSHIP_PROFILES.map((leader) => ({
        '@type': 'Person',
        '@id': `${SITE_URL}/about#${leader.id}`,
        name: leader.name,
        jobTitle: leader.role,
        description: leader.bio,
        image: {
          '@type': 'ImageObject',
          url: leader.imageUrl.startsWith('http')
            ? leader.imageUrl
            : `${SITE_URL}${leader.imageUrl}`,
          width: 960,
          height: 720,
        },
        worksFor: {
          '@type': leader.entity === 'Oryx Institute' ? 'EducationalOrganization' : 'Organization',
          name: leader.entity,
          url:
            leader.entity === 'Oryx Institute'
              ? 'https://oryxinstitute.org'
              : leader.entity === 'Tangison Technologies CC'
              ? 'https://tangison.com'
              : `${SITE_URL}/`,
        },
        workLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Windhoek',
            addressRegion: 'Khomas',
            addressCountry: 'NA',
          },
        },
      })),
    ],
  };
}

function parseTierMinPrice(priceLabel: string): number {
  const digits = priceLabel.replace(/[^0-9]/g, '');
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 4500;
}

export function buildPricingCatalogJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': `${SITE_URL}/pricing#catalog`,
    name: 'The Tangison Studio Scope & Investment Tiers',
    description:
      'Indicative starting scopes in Namibian Dollars from SME Pack launches (N$ 2,200) through Enterprise private AI systems.',
    url: `${SITE_URL}/pricing`,
    provider: { '@id': `${SITE_URL}/#organization` },
    itemListElement: PRICING_TIERS.map((tier, idx) => ({
      '@type': 'Offer',
      position: idx + 1,
      name: tier.name,
      description: `${tier.summary} Delivery cadence: ${tier.cadence}.`,
      url: `${SITE_URL}/pricing#${tier.id}`,
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'NAD',
        minPrice: parseTierMinPrice(tier.priceLabel),
        valueAddedTaxIncluded: false,
      },
      itemOffered: {
        '@type': 'Service',
        name: tier.name,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: ['NA', 'ZA', 'BW'],
      },
    })),
  };
}

