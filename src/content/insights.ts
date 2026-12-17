import { SITE_URL, STUDIO_NAME } from '@/lib/site';

export interface InsightStoryItem {
  slug: string;
  kicker: string;
  title: string;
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
  essay: string[];
  credits: string[];
}

export const INSIGHT_STORIES: InsightStoryItem[] = [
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
    imageUrl: '/images/studio/oryx_institute_plate_1796483713387.webp',
    imageWidth: 1200,
    imageHeight: 896,
    bannerBg: '#23201e',
    artTheme: {
      bg: '#d0d0c8',
      fg: '#140700',
      accent: '#0f766e',
      pattern: 'monograph',
    },
    excerpt:
      'Connecting active studio projects with polytechnic training so graduates handle real deployment constraints.',
    essay: [
      'Graduates often see slow mobile links, ambiguous client specs, and production bugs for the first time during month one at work. Working with Oryx Polytechnic Institute, we structured cohorts around live client deliverables instead of toy exercises.',
      'During weekly reviews, students build against our actual accessibility rules and TypeScript component repos.',
      'Working under real constraints prepares local designers and engineers for commercial shipping before graduation.',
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
    imageUrl: '/images/studio/namibian_architecture_staff_1796560410333.webp',
    imageWidth: 1200,
    imageHeight: 896,
    bannerBg: '#2d2427',
    artTheme: {
      bg: '#d0d0c8',
      fg: '#140700',
      accent: '#0f766e',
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
    imageUrl: '/images/studio/ai_mind_blueprint_1796483716443.webp',
    imageWidth: 1200,
    imageHeight: 896,
    bannerBg: '#1c2426',
    artTheme: {
      bg: '#140700',
      fg: '#f8f8f7',
      accent: '#0f766e',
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
    imageUrl: '/images/studio/namibia_horizon_collage_1796483716578.webp',
    imageWidth: 1200,
    imageHeight: 896,
    bannerBg: '#1f2825',
    artTheme: {
      bg: '#d0d0c8',
      fg: '#140700',
      accent: '#0f766e',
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
    keywords: `${story.kicker}, Windhoek, ${story.location}, ${STUDIO_NAME}`,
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
      '@id': `${SITE_URL}/#organization`,
      name: story.author,
      url: `${SITE_URL}/about`,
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
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/insights/${story.slug}`,
      breadcrumb: { '@id': `${SITE_URL}/insights/${story.slug}#breadcrumb` },
    },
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
      'Field notes from Windhoek on web engineering, .na domain architecture, and applied AI training with Oryx Institute.',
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
        '@id': `${SITE_URL}/#organization`,
        name: story.author,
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

