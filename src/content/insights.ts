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
    title: 'Rebranding to Times Studio Namibia: Tourism Magazine & Hunting Consulting Wing',
    subtitle:
      'Launching a tourism-first magazine alongside a hunting and tourism consulting wing funded by Tangison Technologies and C4 Tours and Safaris, managed by Oryx Polytechnic Institute.',
    year: '2026',
    publishedIso: '2026-12-17',
    updatedAt: '2026-12-17',
    dateLabel: '17 December 2026',
    readTime: '5 min',
    location: 'Windhoek & Namibian Hunting Farms',
    author: 'The Tangison Studio Editorial Team',
    imageUrl: '/images/studio/times_studio_tourism_magazine.webp',
    imageWidth: 1200,
    imageHeight: 896,
    bannerBg: '#12352c',
    artTheme: {
      bg: '#d0d0c8',
      fg: '#140700',
      accent: '#0f766e',
      pattern: 'monograph',
    },
    excerpt:
      'Announcing our transition to Times Studio Namibia with a tourism-first magazine and a hunting and tourism consulting wing built to reach Namibian hunting farms and field staff.',
    sectionTitles: [
      'Transitioning to Times Studio Namibia',
      'A tourism-first magazine for Namibia',
      'Hunting and tourism consulting wing',
      'Reaching hunting farms and hospitality staff',
      'Partnering with our Windhoek desk',
    ],
    keywords: [
      'Times Studio Namibia',
      'Namibia hunting farms',
      'Namibian tourism magazine',
      'hunting and tourism consulting',
      'C4 Tours and Safaris',
      'Tangison Technologies',
      'Oryx Polytechnic Institute',
      'Truly Tours Namibia',
      'safari hospitality training',
    ],
    aboutTopics: [
      'Times Studio Namibia Rebrand',
      'Tourism-First Editorial Magazine',
      'Namibian Hunting Farm Digital Consulting',
      'Safari Lodge & Camp Staff Training',
    ],
    mentionedEntities: [
      { type: 'Brand', name: 'Times Studio Namibia', url: `${SITE_URL}/` },
      { type: 'Organization', name: 'Tangison Technologies CC', url: 'https://tangison.com' },
      { type: 'Organization', name: 'C4 Tours and Safaris' },
      { type: 'EducationalOrganization', name: 'Oryx Polytechnic Institute', url: 'https://oryxinstitute.org' },
      { type: 'Organization', name: 'Truly Tours Namibia', url: 'https://trulytoursnamibia.com' },
    ],
    funders: [
      { name: 'Tangison Technologies CC', url: 'https://tangison.com' },
      { name: 'C4 Tours and Safaris' },
    ],
    essay: [
      'Over the past year our studio practice moved well beyond general company brochure websites into sector-specific web platforms for Namibian tour operators, hospitality venues, and regional enterprises. To reflect that focus clearly, we are preparing our transition to Times Studio Namibia—uniting brand architecture, direct booking engineering, and practical field publishing under one Namibian identity.',
      'Central to Times Studio Namibia is a new tourism-first magazine built for international travelers, regional guides, and local operators alike. Instead of generic travel listicles, the publication profiles verified operators such as Truly Tours Namibia alongside conservation ranches, lodges, camp kitchens, and wildlife routes from Sossusvlei and Swakopmund to the northern conservancies.',
      'Alongside the magazine, we are launching a dedicated hunting and tourism consulting wing co-funded by Tangison Technologies CC and C4 Tours and Safaris, and managed operationally by Oryx Polytechnic Institute in Windhoek West. Pairing commercial web infrastructure with polytechnic research and hospitality oversight lets the wing support rural properties with both software and people on the ground.',
      'This announcement is written directly for Namibian hunting farms, guest farms, professional hunters (PHs), trackers, lodge managers, camp chefs, and hospitality staff across the country. Too many well-run hunting and wildlife farms lose bookings to outdated sites, slow email handoffs, or offshore agents taking steep cuts—while great local staff miss out on structured digital operations training. Our consulting wing gives farms direct inquiry websites, trophy and itinerary documentation, multi-language guest onboarding, and practical Oryx Polytechnic training tracks for camp and lodge teams.',
      'If you run a hunting ranch, guest farm, conservation safari camp, or guiding operation anywhere in Namibia—or lead good hospitality and field staff ready to modernize bookings and guest experience—reach out to our Windhoek desk for magazine editorial features, website upgrades, or subsidized consulting sessions.',
    ],
    credits: [
      'Rebrand Track: Times Studio Namibia',
      'Consulting Funders: Tangison Technologies CC & C4 Tours and Safaris',
      'Managed By: Oryx Polytechnic Institute',
      'Reach: Namibian Hunting Farms, Lodges & Safari Staff',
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
    imageUrl: '/images/studio/oryx_institute_plate_1796483713387.webp',
    imageWidth: 1200,
    imageHeight: 896,
    bannerBg: '#3f1e14',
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
    bannerBg: '#16233b',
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
    bannerBg: '#0d4a46',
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
    bannerBg: '#321626',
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
      'Field notes from Windhoek on web engineering, .na domain architecture, Times Studio Namibia tourism initiatives, and applied AI training with Oryx Institute.',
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

