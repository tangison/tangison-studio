import { SITE_URL, STUDIO_NAME } from '@/lib/site';

export interface InsightStoryItem {
  slug: string;
  kicker: string;
  title: string;
  seoTitle?: string;
  subtitle: string;
  year: string;
  publishedIso: string;
  updatedAt: string;
  dateLabel: string;
  readTime: string;
  location: string;
  author: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  bannerBg: string;
  artTheme: {
    bg: string;
    fg: string;
    accent: string;
    pattern: 'film' | 'poster' | 'monograph';
  };
  excerpt: string;
  sectionTitles?: string[];
  keywords?: string[];
  aboutTopics?: string[];
  mentionedEntities?: Array<{
    type: 'Organization' | 'EducationalOrganization' | 'Brand';
    name: string;
    url?: string;
  }>;
  funders?: Array<{
    name: string;
    url?: string;
  }>;
  essay: string[];
  credits: string[];
}

export const INSIGHT_STORIES: InsightStoryItem[] = [
  {
    slug: 'rebranding-to-times-studio-namibia',
    kicker: 'Studio Notes',
    title: 'Exploratory Concept: Times Studio Namibia Tourism Editorial Imprint',
    seoTitle: 'Exploratory Concept: Times Studio Namibia',
    subtitle:
      'Early internal concept notes exploring a tourism-focused editorial imprint alongside hospitality web work from Tangison Technologies CC.',
    year: '2026',
    publishedIso: '2026-12-17',
    updatedAt: '2026-12-26',
    dateLabel: '17 December 2026',
    readTime: '4 min',
    location: 'Windhoek, Namibia',
    author: 'The Tangison Studio Editorial Team',
    imageUrl: '/images/studio/generated/insight_tourism_magazine.webp',
    imageWidth: 1200,
    imageHeight: 805,
    bannerBg: '#1E2124',
    artTheme: {
      bg: '#F3F3F3',
      fg: '#1E2124',
      accent: '#1E2124',
      pattern: 'monograph',
    },
    excerpt:
      'Exploratory proposal notes on a possible tourism-focused editorial imprint — not yet launched or formally announced across Tangison group entities.',
    sectionTitles: [
      'Why we are exploring a tourism imprint',
      'What a focused Namibia tourism publication could cover',
      'Digital support for rural lodges and guest farms',
      'Current status and governance',
      'Contacting our Windhoek desk',
    ],
    keywords: [
      'Times Studio Namibia',
      'Namibian tourism editorial',
      'hospitality digital consulting',
      'Tangison Technologies CC',
      'Oryx Institute',
      'Truly Tours Namibia',
    ],
    aboutTopics: [
      'Exploratory Brand Concept',
      'Tourism-First Editorial Publishing',
      'Namibian Guest Farm Web Infrastructure',
    ],
    mentionedEntities: [
      { type: 'Brand', name: 'Times Studio Namibia', url: `${SITE_URL}/` },
      { type: 'Organization', name: 'Tangison Technologies CC', url: 'https://tangison.com' },
      { type: 'EducationalOrganization', name: 'Oryx Institute', url: 'https://oryxinstitute.org' },
      { type: 'Organization', name: 'Truly Tours Namibia', url: 'https://trulytoursnamibia.com' },
    ],
    essay: [
      'Over the past year our studio moved beyond general brochure websites into sector-specific web platforms for Namibian tour operators, hospitality venues, and regional enterprises. These notes document an exploratory concept — Times Studio Namibia — rather than a completed rebrand or active legal entity.',
      'The concept centers on an editorial publication profiling Namibian tour operators such as Truly Tours Namibia alongside conservation lodges, guest farms, and routes from Sossusvlei and Swakopmund to the northern conservancies.',
      'Many well-run rural properties still lose direct inquiries to outdated websites, slow email handoffs, or steep offshore commissions. Any future tourism imprint would stay anchored in commercial web infrastructure delivered under Tangison Technologies CC (CC/2026/10147).',
      'Status note: The Tangison Studio remains the active brand at studio.tangison.com under Tangison Technologies CC. No separate hunting-wing funding or operational mandate is active, and accredited courses at collaborating partner Oryx Institute remain paused pending NTA registration.',
      'If you run a guest farm, conservation safari camp, or guiding operation in Namibia and want to discuss direct-booking websites or editorial collaborations, contact our Windhoek desk.',
    ],
    credits: [
      'Status: Exploratory Proposal (Studio Notes)',
      'Active Practice: The Tangison Studio · Tangison Technologies CC (CC/2026/10147)',
      'Training Partner: Oryx Institute (pre-registration)',
    ],
  },
  {
    slug: 'tangison-oryx-institute-training-partnership',
    kicker: 'Studio Notes',
    title: 'Tangison and Oryx Institute: a Training Partnership',
    subtitle:
      'Bringing live product design and applied software work directly into Namibian classrooms.',
    year: '2026',
    publishedIso: '2026-11-02',
    updatedAt: '2026-11-22',
    dateLabel: '2 November 2026',
    readTime: '4 min',
    location: 'Windhoek, Namibia',
    author: 'The Tangison Studio Editorial Team',
    imageUrl: '/images/studio/generated/insight_oryx_training.webp',
    imageWidth: 1200,
    imageHeight: 805,
    bannerBg: '#1E2124',
    artTheme: {
      bg: '#F3F3F3',
      fg: '#1E2124',
      accent: '#1E2124',
      pattern: 'monograph',
    },
    excerpt:
      'Connecting practical studio workflows with applied training while Oryx Institute completes NTA registration.',
    essay: [
      'Graduates often see slow mobile links, ambiguous client specs, and production bugs for the first time during month one at work. Collaborating with Oryx Institute, we structured non-accredited practice briefs around realistic web constraints instead of toy exercises.',
      'During weekly reviews, participants work against our accessibility rules and TypeScript component repos. Accredited courses at Oryx Institute remain paused until NTA registration is finalized.',
      'Working under real constraints prepares local designers and engineers for commercial shipping.',
    ],
    credits: [
      'Partnership: The Tangison Studio x Oryx Institute',
      'Curriculum Track: Systems & Applied AI',
      'Campus: Windhoek, Namibia',
    ],
  },
  {
    slug: 'rebranding-considering-times-studio',
    kicker: 'Studio Notes',
    title: 'A New Name for the Studio? Why times_studio Might Be Next',
    subtitle:
      'How moving from brochure websites into custom portals and internal AI tests an old studio name.',
    year: '2026',
    publishedIso: '2026-10-30',
    updatedAt: '2026-10-30',
    dateLabel: '30 October 2026',
    readTime: '4 min',
    location: 'Windhoek West',
    author: 'The Tangison Studio Editorial Team',
    imageUrl: '/images/studio/generated/insight_naming_review.webp',
    imageWidth: 1200,
    imageHeight: 805,
    bannerBg: '#1E2124',
    artTheme: {
      bg: '#F3F3F3',
      fg: '#1E2124',
      accent: '#1E2124',
      pattern: 'poster',
    },
    excerpt:
      'Internal notes from our naming review as design work and engineering infrastructure converged.',
    essay: [
      'Re-examining a working studio name forces you to compare what you pitched at launch against what clients actually pay for today.',
      'Early projects centered on marketing websites. Over time, organizations began hiring us to combine brand updates with internal tools and self-hosted AI pipelines.',
      'Whether we keep The Tangison Studio banner or split specialized divisions later, buyers mainly care whether the work solves their operational problem.',
    ],
    credits: [
      'Author: The Tangison Studio',
      'Practice Focus: Brand Architecture',
      'Reading Time: 4 minutes',
    ],
  },
  {
    slug: 'how-we-built-our-ai-assistant',
    kicker: 'Intelligence',
    title: 'How We Built Our AI Assistant',
    subtitle:
      'Engineering notes on connecting an internal assistant strictly to project briefs and codebase documentation.',
    year: '2026',
    publishedIso: '2026-09-03',
    updatedAt: '2026-09-18',
    dateLabel: '3 September 2026',
    readTime: '3 min',
    location: 'Tangison Technologies',
    author: 'The Tangison Studio Editorial Team',
    imageUrl: '/images/studio/generated/insight_ai_retrieval.webp',
    imageWidth: 1200,
    imageHeight: 805,
    bannerBg: '#1E2124',
    artTheme: {
      bg: '#1E2124',
      fg: '#FFFFFF',
      accent: '#FFFFFF',
      pattern: 'film',
    },
    excerpt:
      'Wiring source-cited retrieval and strict schema validation instead of open-ended chat guesses.',
    essay: [
      'Interactive demos fail in production when language models guess missing technical specs instead of returning an error.',
      'Our internal assistant only queries indexed Markdown briefs and deployment notes, returning source citations alongside schema-checked JSON before staff approve any summary.',
      'Keeping citations clickable lets anyone on the project verify a claim in seconds.',
    ],
    credits: [
      'Practice: Tangison Intelligence',
      'Architecture: Self-Hosted RAG + Validation',
      'Reading Time: 3 minutes',
    ],
  },
  {
    slug: 'na-domain-vs-com-for-namibian-businesses',
    kicker: 'Studio Notes',
    title: '.na Domain vs .com for Namibian Businesses',
    subtitle:
      'Picking the web extension that matches local tenders, regional trade, or tourist searches.',
    year: '2026',
    publishedIso: '2026-08-30',
    updatedAt: '2026-09-05',
    dateLabel: '30 August 2026',
    readTime: '3 min',
    location: 'Windhoek & SADC',
    author: 'The Tangison Studio Editorial Team',
    imageUrl: '/images/studio/generated/insight_na_domains.webp',
    imageWidth: 1200,
    imageHeight: 805,
    bannerBg: '#1E2124',
    artTheme: {
      bg: '#F3F3F3',
      fg: '#1E2124',
      accent: '#1E2124',
      pattern: 'monograph',
    },
    excerpt:
      'Trade-offs across procurement trust, annual renewals, and mobile link readability across Namibia.',
    essay: [
      'Domain choice matters most when buyers verify who operates a business before paying an invoice. Public tenders in Namibia often recognize .na extensions quickly, while cross-border tourism brands lean toward .com.',
      'We compare DNS lookup latency alongside domain legibility on fleet signage and WhatsApp messages.',
      'Settling the primary extension early avoids awkward redirect chains later.',
    ],
    credits: [
      'Practice: The Tangison Studio',
      'Region: Namibia & Southern Africa',
      'Reading Time: 3 minutes',
    ],
  },
];

export function buildArticleJsonLd(story: InsightStoryItem) {
  const wordCount = [story.subtitle, story.excerpt, ...story.essay]
    .join(' ')
    .trim()
    .split(/\s+/).length;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${SITE_URL}/insights/${story.slug}#article`,
    headline: story.title,
    alternativeHeadline: story.subtitle,
    description: story.excerpt,
    datePublished: story.publishedIso,
    dateModified: story.updatedAt,
    inLanguage: 'en-NA',
    articleSection: story.kicker,
    wordCount,
    keywords:
      story.keywords?.join(', ') ?? `${story.kicker}, Windhoek, ${story.location}, ${STUDIO_NAME}`,
    ...(story.aboutTopics
      ? {
          about: story.aboutTopics.map((topic) => ({
            '@type': 'Thing',
            name: topic,
          })),
        }
      : {}),
    ...(story.mentionedEntities
      ? {
          mentions: story.mentionedEntities.map((entity) => ({
            '@type': entity.type,
            name: entity.name,
            ...(entity.url ? { url: entity.url } : {}),
          })),
        }
      : {}),
    ...(story.funders
      ? {
          funder: story.funders.map((funder) => ({
            '@type': 'Organization',
            name: funder.name,
            ...(funder.url ? { url: funder.url } : {}),
          })),
        }
      : {}),
    locationCreated: {
      '@type': 'Place',
      name: story.location,
    },
    image: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${story.imageUrl}`,
      width: story.imageWidth,
      height: story.imageHeight,
    },
    author: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/about#editorial-team`,
      name: story.author,
      url: `${SITE_URL}/about`,
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: STUDIO_NAME,
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
    isPartOf: { '@id': `${SITE_URL}/insights#blog` },
    mainEntityOfPage: { '@id': `${SITE_URL}/insights/${story.slug}#webpage` },
  };
}

export function buildInsightsCollectionJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_URL}/insights#blog`,
    url: `${SITE_URL}/insights`,
    name: `Notes & Insights | ${STUDIO_NAME}`,
    description:
      'Field notes from Windhoek on web engineering, .na domain architecture, exploratory brand concepts, and applied AI workflows.',
    inLanguage: 'en-NA',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    breadcrumb: { '@id': `${SITE_URL}/insights#breadcrumb` },
    blogPost: INSIGHT_STORIES.map((story) => ({
      '@type': 'BlogPosting',
      '@id': `${SITE_URL}/insights/${story.slug}#article`,
      headline: story.title,
      description: story.excerpt,
      datePublished: story.publishedIso,
      dateModified: story.updatedAt,
      url: `${SITE_URL}/insights/${story.slug}`,
      author: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/about#editorial-team`,
        name: story.author,
        url: `${SITE_URL}/about`,
      },
      publisher: { '@id': `${SITE_URL}/#organization` },
      image: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${story.imageUrl}`,
        width: story.imageWidth,
        height: story.imageHeight,
      },
    })),
  };
}

