export type CaseStudyDiscipline =
  | 'All'
  | 'Brand Identity'
  | 'Digital Platform'
  | 'Strategy & Systems'
  | 'Applied AI';

export type StudioPillar = 'Studio' | 'Intelligence' | 'System';

export interface TrustedClientItem {
  id: string;
  name: string;
  sector: string;
  href: string;
  external: boolean;
  logoUrl: string;
}

export interface ShowreelChapter {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  imageUrl: string;
  caption: string;
}

export interface ProgramItem {
  slug: string;
  index: string;
  pillar: StudioPillar;
  title: string;
  tagline: string;
  featured: boolean;
  imageUrl?: string;
  summary: string;
  whenToUse: string;
  deliverables: string[];
  featuredCaseStudySlug: string;
}

export interface CaseStudyItem {
  slug: string;
  client: string;
  title: string;
  year: string;
  discipline: Exclude<CaseStudyDiscipline, 'All'>;
  services: string[];
  liveUrl?: string;
  imageUrl: string;
  posterTheme: {
    bg: string;
    fg: string;
    accent: string;
    motif: 'grid' | 'waves' | 'orbit' | 'horizon' | 'monolith';
    sublabel: string;
  };
  heightVariant: 'tall' | 'medium' | 'compact';
  summary: string;
  challenge: string;
  transformation: string;
  outcomes: { label: string; value: string }[];
}

export interface InsightStoryItem {
  slug: string;
  kicker: string;
  title: string;
  subtitle: string;
  year: string;
  dateLabel: string;
  readTime: string;
  location: string;
  imageUrl: string;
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

export interface CareerRole {
  id: string;
  title: string;
  studio: 'Windhoek' | 'Remote';
  department: string;
  type: string;
}

export interface JointVenturePartner {
  id: 'tangison-technologies' | 'oryx-institute';
  name: string;
  role: string;
  url: string;
  displayUrl: string;
  logoUrl: string;
}

export const TANGISON_CONTACT = {
  brandName: 'The Tangison Studio',
  parentName: 'Tangison Technologies',
  parentUrl: 'https://tangison.com/?utm_source=studio.tangison.com&utm_medium=nav&utm_campaign=cross-site',
  oryxName: 'Oryx Institute',
  oryxUrl: 'https://oryxinstitute.org/?utm_source=studio.tangison.com&utm_medium=nav&utm_campaign=joint-venture',
  studioUrl: 'https://studio.tangison.com',
  email: 'studio@tangison.com',
  whatsappNumber: '264853411522',
  whatsappDisplay: '+264 85 341 1522',
  location: 'Windhoek West, Namibia',
  hours: 'Monday to Friday, 08:00 to 17:00 Windhoek time',
};

export const JOINT_VENTURE_PARTNERS: JointVenturePartner[] = [
  {
    id: 'tangison-technologies',
    name: 'Tangison Technologies',
    role: 'Applied Engineering & AI Infrastructure',
    url: 'https://tangison.com/?utm_source=studio.tangison.com&utm_medium=joint-venture&utm_campaign=backlink',
    displayUrl: 'tangison.com',
    logoUrl: '/src/assets/logos/tangison-technologies.svg',
  },
  {
    id: 'oryx-institute',
    name: 'Oryx Institute',
    role: 'Polytechnic Education & Applied Research',
    url: 'https://oryxinstitute.org/?utm_source=studio.tangison.com&utm_medium=joint-venture&utm_campaign=backlink',
    displayUrl: 'oryxinstitute.org',
    logoUrl: '/src/assets/logos/oryx-institute.svg',
  },
];

export const HERO_HEADLINE = 'REBUILD YOUR WORTH.';

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'tangison-practice',
    title: 'Studio & Intelligence Collage',
    subtitle: 'The Tangison Studio · Windhoek',
    duration: '01:32',
    imageUrl: '/src/assets/images/oryx_studio_showreel_1796483711978.webp',
    caption: 'Editorial brand collage featuring Oryx mascot studies, typography grids, and senior product craft.',
  },
  {
    id: 'namibian-architecture-staff',
    title: 'Namibian Architecture & Builders',
    subtitle: 'Windhoek Studio Craft',
    duration: '01:15',
    imageUrl: '/src/assets/images/namibian_architecture_staff_1796560410333.webp',
    caption: 'Windhoek desert modernism paired with our senior design and engineering team.',
  },
  {
    id: 'identity-craft',
    title: 'Skeleton Coast Heritage & Systems',
    subtitle: 'Shipwrecks, Landscape & Structure',
    duration: '01:08',
    imageUrl: '/src/assets/images/skeleton_coast_shipwreck_1796560411236.webp',
    caption: 'Atlantic Skeleton Coast shipwreck textures harmonized with crisp architectural grid systems.',
  },
  {
    id: 'applied-intelligence',
    title: 'Self-Hosted Intelligence',
    subtitle: 'Private AI Compute & Custom Systems',
    duration: '00:56',
    imageUrl: '/src/assets/images/intelligence_compute_collage_1796483712439.webp',
    caption: 'On-premise AI infrastructure, hardware compute studies, and practical automation systems.',
  },
];

export const TRUSTED_CLIENTS: TrustedClientItem[] = [
  {
    id: 'mendozer',
    name: 'Mendozer',
    sector: 'Engineering & Infrastructure',
    href: 'https://mendozer.com',
    external: true,
    logoUrl: '/src/assets/logos/mendozer.svg',
  },
  {
    id: 'liger-tours',
    name: 'Liger Tours',
    sector: 'Safari & Tours',
    href: 'https://ligertours.com',
    external: true,
    logoUrl: '/src/assets/logos/liger-tours.svg',
  },
  {
    id: 'oryx-institute',
    name: 'Oryx Institute',
    sector: 'Polytechnic & Research',
    href: 'https://oryxinstitute.org',
    external: true,
    logoUrl: '/src/assets/logos/oryx-institute.svg',
  },
  {
    id: 'hola-credit',
    name: 'Hola Credit',
    sector: 'Digital Credit & Fintech',
    href: 'https://hola.tangison.com',
    external: true,
    logoUrl: '/src/assets/logos/hola-credit.svg',
  },
  {
    id: 'mm-engineering',
    name: 'M&M Engineering',
    sector: 'Engineering & Consultancy',
    href: 'https://www.mmengineeringcc.com',
    external: true,
    logoUrl: '/src/assets/logos/mm-engineering.svg',
  },
  {
    id: 'mundesha',
    name: 'Mundesha',
    sector: 'Trade Services',
    href: 'https://mundesha.com',
    external: true,
    logoUrl: '/src/assets/logos/mundesha.svg',
  },
  {
    id: 'smarth2o',
    name: 'Smart H₂O',
    sector: 'Water Refill Technology',
    href: 'https://smarth2o.com.na',
    external: true,
    logoUrl: '/src/assets/logos/smarth2o.svg',
  },
  {
    id: 'c4-restaurant',
    name: 'C4 Restaurant & Bar',
    sector: 'Dining & Hospitality',
    href: 'https://www.c4restaurant.com',
    external: true,
    logoUrl: '/src/assets/logos/c4-restaurant.svg',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    slug: 'find-your-position',
    index: '01',
    pillar: 'Studio',
    title: 'Find Your Position',
    tagline: 'Clarity before design. Own the category space nobody else can claim.',
    featured: true,
    imageUrl: '/src/assets/images/skeleton_coast_shipwreck_1796560411236.webp',
    summary:
      'Before pixels move or code compiles, we anchor your market thesis, audience truth, and competitive wedge so every customer understands why you exist in five seconds.',
    whenToUse:
      'Ideal when customers confuse your offering with lower-margin competitors or when entering a new regional market.',
    deliverables: [
      'Market & Competitor Diagnostic',
      'Positioning Architecture',
      'Founder Messaging Script',
      'Service Tier Clarity Map',
    ],
    featuredCaseStudySlug: 'mundesha',
  },
  {
    slug: 'build-the-identity',
    index: '02',
    pillar: 'Studio',
    title: 'Build the Identity',
    tagline: 'Cohesive marks, clean typography, and unmistakable commercial presence.',
    featured: true,
    imageUrl: '/src/assets/images/desert_lodge_monograph_1796560411038.webp',
    summary:
      'We craft primary wordmarks, bespoke color palettes, signage rules, and digital design tokens built for African enterprise realities, equally legible on mobile screens and fleet signage.',
    whenToUse:
      'Built for ambitious new ventures or established operators replacing fragmented clip-art logos with lasting authority.',
    deliverables: [
      'Wordmark & Emblem Suite',
      'Color & Typographic System',
      'Digital & Print Guidelines',
      'Social & Fleet Collateral Templates',
    ],
    featuredCaseStudySlug: 'c4-restaurant',
  },
  {
    slug: 'refresh-the-brand',
    index: '03',
    pillar: 'Studio',
    title: 'Refresh the Brand',
    tagline: 'Preserve hard-earned reputation while eliminating visual friction.',
    featured: true,
    imageUrl: '/src/assets/images/namibian_architecture_staff_1796560410333.webp',
    summary:
      'Modernize legacy brands with surgical restraint, keeping trusted recognition intact while upgrading web speed, mobile readability, photography art direction, and conversion flows.',
    whenToUse:
      'When your company has multi-year customer loyalty but your current website and collateral understate your actual scale.',
    deliverables: [
      'Brand Equity Audit',
      'Modernized Visual Language',
      'Conversion Copy Rewrite',
      'Updated Component Kit',
    ],
    featuredCaseStudySlug: 'big-brother-guesthouse',
  },
  {
    slug: 'launch-the-platform',
    index: '04',
    pillar: 'Studio',
    title: 'Launch the Platform',
    tagline: 'Fast, responsive flagship websites built from first principle for conversion.',
    featured: true,
    imageUrl: '/src/assets/images/client_oryx-institute.webp',
    summary:
      'We design and ship fast static and interactive web platforms tailored around direct WhatsApp lead capture, transparent pricing, search discoverability, and low-bandwidth resilience.',
    whenToUse:
      'When an institution or company needs a credible online flagship within weeks rather than slow, bloated agency templates.',
    deliverables: [
      'UX Architecture & Content Flow',
      'Responsive Web Engineering',
      'WhatsApp & Inquiry Funnel Setup',
      'Technical SEO & Speed Tuning',
    ],
    featuredCaseStudySlug: 'oryx-institute',
  },
  {
    slug: 'improve-the-journey',
    index: '05',
    pillar: 'Studio',
    title: 'Improve the Journey',
    tagline: 'Turn fragmented booking and enquiry steps into effortless momentum.',
    featured: false,
    imageUrl: '/src/assets/images/client_big-brother-guesthouse.webp',
    summary:
      'We audit where prospective guests, students, or procurement leads abandon your flow, streamlining navigation, room/catalogue clarity, and mobile touch targets.',
    whenToUse:
      'When site traffic arrives from social or Google Search but inquiries stay flat due to confusing page paths.',
    deliverables: [
      'Drop-Off & Funnel Audit',
      'Booking & Quote UX Redesign',
      'Mobile Thumb-Zone Refactor',
      'Analytics Event Mapping',
    ],
    featuredCaseStudySlug: 'c4-student-stay',
  },
  {
    slug: 'build-the-product',
    index: '06',
    pillar: 'Studio',
    title: 'Build the Product',
    tagline: 'Custom web applications, portals, and workflow software that ships clean.',
    featured: false,
    imageUrl: '/src/assets/images/client_kalinasho.webp',
    summary:
      'Beyond marketing sites: we architect full-stack operational dashboards, order desks, institutional portals, and supply-chain tools tested under real local constraints.',
    whenToUse:
      'When off-the-shelf SaaS tools create awkward workarounds across spreadsheets, invoices, or multi-branch teams.',
    deliverables: [
      'Product Scope & Data Model',
      'React & TypeScript Frontend',
      'Role-Based Portal Workflows',
      'Testing & Production Handoff',
    ],
    featuredCaseStudySlug: 'kalinasho',
  },
  {
    slug: 'add-intelligence',
    index: '07',
    pillar: 'Intelligence',
    title: 'Add Intelligence',
    tagline: 'Applied AI workflows that solve real operational bottlenecks, never hype.',
    featured: false,
    imageUrl: '/src/assets/images/ai_mind_blueprint_1796483716443.webp',
    summary:
      'We embed practical domain assistants, document triage, structured intake classification, and multilingual query tools straight into the software your staff already uses.',
    whenToUse:
      'When your team spends hours summarizing inquiries, parsing tender documents, or answering repetitive support requests.',
    deliverables: [
      'Workflow Opportunity Audit',
      'Domain Assistant Integration',
      'Structured Output Schemas',
      'Evaluation & Safety Guardrails',
    ],
    featuredCaseStudySlug: 'hola-credit',
  },
  {
    slug: 'own-the-infrastructure',
    index: '08',
    pillar: 'Intelligence',
    title: 'Own the Infrastructure',
    tagline: 'Self-hosted AI compute, private models, and data sovereignty under your roof.',
    featured: false,
    imageUrl: '/src/assets/images/intelligence_compute_collage_1796483712439.webp',
    summary:
      'For regulated institutions and privacy-conscious firms, we deploy local open-weight models, private document retrieval pipelines, and auditable API gateways on infrastructure you control.',
    whenToUse:
      'Required when strict customer confidentiality or predictable unit economics rule out unconstrained external API billing.',
    deliverables: [
      'Hardware & Compute Sizing',
      'Self-Hosted Inference Pipeline',
      'Private Knowledge Retrieval',
      'Team Access & Audit Governance',
    ],
    featuredCaseStudySlug: 'mendozer',
  },
  {
    slug: 'design-systems',
    index: '09',
    pillar: 'System',
    title: 'Design Systems',
    tagline: 'Reusable component libraries and living documentation so teams move fast.',
    featured: false,
    imageUrl: '/src/assets/images/studio_naming_collage_1796483716819.webp',
    summary:
      'We codify color tokens, type scales, spacing math, and UI components into shared code and living references, ensuring page twenty ships as cleanly as page one.',
    whenToUse:
      'Essential once your organization runs multiple sub-brands, portals, or recurring marketing campaigns.',
    deliverables: [
      'Design Token Architecture',
      'Accessible Component Library',
      'Living Brand Manual Page',
      'Engineer Handoff Kit',
    ],
    featuredCaseStudySlug: 'oryx-institute',
  },
  {
    slug: 'free-site-audit',
    index: '10',
    pillar: 'System',
    title: 'Free Site Audit',
    tagline: 'Sharp teardown of speed, mobile UX, messaging clarity, and trust signals.',
    featured: false,
    imageUrl: '/src/assets/images/oryx_studio_showreel_1796483711978.webp',
    summary:
      'Send us your current URL and receive a candid written breakdown highlighting the highest-leverage improvements to visual hierarchy, load time, and conversion path.',
    whenToUse:
      'Best first step before committing to a rebuild or deciding what needs immediate repair versus long-term redesign.',
    deliverables: [
      'Messaging & First-Screen Check',
      'Mobile Usability Review',
      'WhatsApp & Lead Funnel Check',
      'Prioritized Action List',
    ],
    featuredCaseStudySlug: 'weca-offroad',
  },
  {
    slug: 'senior-build-sprint',
    index: '11',
    pillar: 'System',
    title: 'Senior Build Sprint',
    tagline: 'Discover, Define, Design, Build, Launch, direct with the makers.',
    featured: false,
    imageUrl: '/src/assets/images/namibian_architecture_staff_1796560410333.webp',
    summary:
      'The people who scope your engagement are the exact same strategists, designers, and engineers who build it. Zero account-layer telephone, focused weekly shipping milestones.',
    whenToUse:
      'For leaders who value direct founder-to-builder speed over multi-month agency retainers.',
    deliverables: [
      '01. Discover & Scope Workshop',
      '02. Define & Information Architecture',
      '03. Design System & Prototypes',
      '04–05. Build, QA & Live Launch',
    ],
    featuredCaseStudySlug: 'c4-restaurant',
  },
];

// Official portfolio order matching studio.tangison.com/cases with real captured website screenshots
export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: 'big-brother-guesthouse',
    client: 'Big Brother Guesthouse',
    title: 'Big Brother Guesthouse',
    year: '2026',
    discipline: 'Digital Platform',
    services: ['Refresh the Brand', 'Launch the Platform', 'Direct WhatsApp Booking'],
    liveUrl: 'https://bigbrotherguesthouse.com',
    imageUrl: '/src/assets/images/client_big-brother-guesthouse.webp',
    posterTheme: {
      bg: '#211915',
      fg: '#F7F3ED',
      accent: '#C46A2B',
      motif: 'monolith',
      sublabel: 'Usakos Accommodation on the B2',
    },
    heightVariant: 'tall',
    summary:
      'Turning travelers along Namibia’s busy B2 corridor from third-party directory clicks into direct room bookings and restaurant table inquiries.',
    challenge:
      'Highway hospitality businesses lose margin to OTAs when their own web presence loads slowly or hides room rates and check-in logistics on mobile.',
    transformation:
      'We designed a warm editorial accommodation flagship with crisp room breakdowns, B2 location cues, and one-tap WhatsApp reservation pre-fills.',
    outcomes: [
      { label: 'Direct WhatsApp Inquiries', value: '+68%' },
      { label: 'Mobile Load Speed', value: '0.8s' },
      { label: 'Commission Saved on Direct Bookings', value: '15–18%' },
    ],
  },
  {
    slug: 'c4-restaurant',
    client: 'C4 Restaurant & Bar CC',
    title: 'C4 Restaurant & Bar',
    year: '2026',
    discipline: 'Brand Identity',
    services: ['Build the Identity', 'Launch the Platform', 'Menu & Reservation UX'],
    liveUrl: 'https://www.c4restaurant.com',
    imageUrl: '/src/assets/images/client_c4-restaurant.webp',
    posterTheme: {
      bg: '#7A1C14',
      fg: '#FFF7ED',
      accent: '#F59E0B',
      motif: 'waves',
      sublabel: 'Braai, Grill & Bar in Swakopmund',
    },
    heightVariant: 'medium',
    summary:
      'Capturing the warmth and unmistakable flavor of Swakopmund dining with a high-contrast digital flagship built for group tables and coastal visitors.',
    challenge:
      'Local diners and tourists often struggle to find verified hours, digital menus, and fast table confirmation on social-only pages.',
    transformation:
      'Built a rich visual presence highlighting signature braai and grill plates paired with instant mobile menu navigation and direct booking links.',
    outcomes: [
      { label: 'Weekly Table Requests', value: '2.4x' },
      { label: 'Mobile Menu Clarity', value: '100%' },
      { label: 'Coastal Search Discovery', value: 'Top 3' },
    ],
  },
  {
    slug: 'mundesha',
    client: 'Mundesha Investment One CC',
    title: 'Mundesha',
    year: '2026',
    discipline: 'Strategy & Systems',
    services: ['Find Your Position', 'Build the Identity', 'B2B Service Catalogue'],
    liveUrl: 'https://mundesha.com',
    imageUrl: '/src/assets/images/client_mundesha.webp',
    posterTheme: {
      bg: '#143359',
      fg: '#FFFFFF',
      accent: '#38BDF8',
      motif: 'grid',
      sublabel: 'Trade Services Across Namibia',
    },
    heightVariant: 'compact',
    summary:
      'Giving a multi-disciplinary Namibian trade services firm enterprise procurement credibility from its very first URL click.',
    challenge:
      'Industrial and facilities contractors are frequently judged on outdated PDFs rather than transparent digital proof of capability.',
    transformation:
      'Structured clear capability divisions, compliance readiness highlights, and immediate commercial RFQ pathways for procurement managers.',
    outcomes: [
      { label: 'Tender Readiness Index', value: '+55%' },
      { label: 'Service Scope Pages', value: '8 Divisions' },
      { label: 'Quote Turnaround', value: '< 24h' },
    ],
  },
  {
    slug: 'kalinasho',
    client: 'Kalinasho Trading Enterprises CC',
    title: 'Kalinasho',
    year: '2026',
    discipline: 'Digital Platform',
    services: ['Build the Product', 'Positioning', 'Supply Chain Storytelling'],
    liveUrl: 'https://kalinasho.com',
    imageUrl: '/src/assets/images/client_kalinasho.webp',
    posterTheme: {
      bg: '#164A2E',
      fg: '#F7FAF5',
      accent: '#84CC16',
      motif: 'horizon',
      sublabel: 'Namibia’s Local Food Supply Chain',
    },
    heightVariant: 'medium',
    summary:
      'Connecting regional growers, buyers, and distribution logistics under one clear digital narrative built for food security and trade scale.',
    challenge:
      'Wholesale food supply chains require immediate clarity on sourcing reliability, seasonal availability, and distributor onboarding.',
    transformation:
      'Crafted an earthy, high-trust digital home showcasing supply corridors, partner farms, and streamlined wholesale contact routing.',
    outcomes: [
      { label: 'Supplier Inquiries', value: '+62%' },
      { label: 'Partner Transparency', value: 'Unified' },
      { label: 'Mobile Field Usable', value: 'Yes' },
    ],
  },
  {
    slug: 'c4-student-stay',
    client: 'C4 Student Accommodations CC',
    title: 'C4 Student Stay',
    year: '2026',
    discipline: 'Digital Platform',
    services: ['Improve the Journey', 'Launch the Platform', 'Resident Intake'],
    liveUrl: 'https://c4studentstay.com',
    imageUrl: '/src/assets/images/client_c4-student-stay.webp',
    posterTheme: {
      bg: '#2A2344',
      fg: '#F8FAFC',
      accent: '#94A3B8',
      motif: 'grid',
      sublabel: 'Student Housing in Windhoek',
    },
    heightVariant: 'tall',
    summary:
      'Helping university students and parents compare rooms, safety features, and distance to Windhoek campuses without confusing phone tag.',
    challenge:
      'Parents funding student housing prioritize safety clarity, utilities inclusion, and verified management contacts upfront.',
    transformation:
      'Delivered a calm, structured accommodation platform with clean room tiers, FAQ transparency, and one-tap parent/student WhatsApp viewing booking.',
    outcomes: [
      { label: 'Viewing Requests YoY', value: '+88%' },
      { label: 'Support Repeat Questions', value: '-45%' },
      { label: 'Semester Occupancy', value: 'Full' },
    ],
  },
  {
    slug: 'smarth2o',
    client: 'Smart H₂O Solutions and Trading CC',
    title: 'Smart H₂O',
    year: '2026',
    discipline: 'Digital Platform',
    services: ['Build the Identity', 'Launch the Platform', 'Refill Kiosk Network UX'],
    liveUrl: 'https://smarth2o.com.na',
    imageUrl: '/src/assets/images/client_smarth2o.webp',
    posterTheme: {
      bg: '#0E3156',
      fg: '#F8FAFC',
      accent: '#38BDF8',
      motif: 'waves',
      sublabel: 'Automated Pure Water Refill Stations',
    },
    heightVariant: 'compact',
    summary:
      'Showcasing Namibia’s automated purified water refill hardware with interactive station specs, retail partner onboarding, and clean public trust.',
    challenge:
      'Physical water-refill kiosk operators needed a credible digital flagship proving filtration standards and commercial host ROI.',
    transformation:
      'Built an informative, conversion-ready product site highlighting kiosk engineering, purification stages, and turnkey host inquiries.',
    outcomes: [
      { label: 'Host Location Requests', value: '3.1x' },
      { label: 'Filtration Trust Clarity', value: '5-Stage' },
      { label: 'Mobile Speed', value: '0.7s' },
    ],
  },
  {
    slug: 'mendozer',
    client: 'Mendozer Investments',
    title: 'Mendozer Investments',
    year: '2025',
    discipline: 'Strategy & Systems',
    services: ['Find Your Position', 'Build the Identity', 'Engineering Profile'],
    liveUrl: 'https://mendozer.com',
    imageUrl: '/src/assets/images/client_mendozer.webp',
    posterTheme: {
      bg: '#141B29',
      fg: '#F8F8F7',
      accent: '#1CABF1',
      motif: 'horizon',
      sublabel: 'Telecoms, Civil & Engineering Infrastructure',
    },
    heightVariant: 'medium',
    summary:
      'Positioning a flagship Namibian engineering and telecoms contractor for public-utility tenders with institutional discipline.',
    challenge:
      'Infrastructure contractors working with national utilities need authoritative case credentials and immediate proof of engineering safety.',
    transformation:
      'Delivered a structured engineering flagship organizing telecoms tower rollouts, client credentials, and tender-ready company data.',
    outcomes: [
      { label: 'Utility Stakeholder Clarity', value: '100%' },
      { label: 'Project Credentials', value: 'Verified' },
      { label: 'Enterprise Pitch Velocity', value: '+44%' },
    ],
  },
  {
    slug: 'weca-offroad',
    client: 'Weca Offroad Centre',
    title: 'Weca Offroad',
    year: '2025',
    discipline: 'Brand Identity',
    services: ['Refresh the Brand', 'Design Systems', 'Retail Experience'],
    liveUrl: 'https://wecaoffroad.com',
    imageUrl: '/src/assets/images/client_weca-offroad.webp',
    posterTheme: {
      bg: '#2B2219',
      fg: '#F8F6F2',
      accent: '#E07A2F',
      motif: 'monolith',
      sublabel: '4x4 Outfitting & Expedition Gear',
    },
    heightVariant: 'tall',
    summary:
      'Structuring rugged expedition equipment, vehicle fitment guides, and aftermarket catalog systems for Namibia’s premier 4x4 outfitter.',
    challenge:
      'Overland customers travel thousands of kilometers and need clear fitment verification before arriving at the workshop.',
    transformation:
      'Designed an organized category architecture, high-contrast trail visual grammar, and rapid quote workflows.',
    outcomes: [
      { label: 'Workshop Quote Clarity', value: '+50%' },
      { label: 'Product Lines Organized', value: '300+' },
      { label: 'Brand Recall', value: 'Coastal Leader' },
    ],
  },
  {
    slug: 'oryx-institute',
    client: 'Oryx Polytechnic Institute',
    title: 'Oryx Institute',
    year: '2026',
    discipline: 'Strategy & Systems',
    services: ['Design Systems', 'Launch the Platform', 'Training Partnership'],
    liveUrl: 'https://oryxinstitute.org',
    imageUrl: '/src/assets/images/client_oryx-institute.webp',
    posterTheme: {
      bg: '#2B1618',
      fg: '#F8F8F7',
      accent: '#991B1B',
      motif: 'orbit',
      sublabel: 'Research, Practice & Ventures in Namibia',
    },
    heightVariant: 'compact',
    summary:
      'Establishing an institutional digital architecture uniting research programs, student admissions, and venture practice across Southern Africa.',
    challenge:
      'Prospective learners, academic partners, and institutional sponsors needed distinct, transparent information paths under one credible emblem.',
    transformation:
      'Created a structured design system and clean institutional flagship, alongside a live curriculum and talent training partnership with The Tangison Studio.',
    outcomes: [
      { label: 'Academic Tracks Unified', value: '12+' },
      { label: 'Admissions Clarity Score', value: '+74%' },
      { label: 'Training Cohorts Launched', value: '2026' },
    ],
  },
  {
    slug: 'hola-credit',
    client: 'Hola Credit',
    title: 'Hola Credit',
    year: '2026',
    discipline: 'Applied AI',
    services: ['Build the Product', 'Add Intelligence', 'Instant Micro-Credit UX'],
    liveUrl: 'https://hola.tangison.com',
    imageUrl: '/src/assets/images/client_hola-credit.webp',
    posterTheme: {
      bg: '#161618',
      fg: '#F8F8F7',
      accent: '#22C55E',
      motif: 'orbit',
      sublabel: 'Fast Digital Credit & Airtime Rail',
    },
    heightVariant: 'medium',
    summary:
      'Designing a clean, mobile-first airtime and micro-credit platform built for instant qualification checks and zero friction on everyday phones.',
    challenge:
      'Consumer financial products often fail trust tests when onboarding asks for too many fields or uses intimidating jargon.',
    transformation:
      'Built an accessible interface with automated eligibility triage, crisp repayment transparency, and instant mobile responsiveness.',
    outcomes: [
      { label: 'Onboarding Completion', value: '+71%' },
      { label: 'Decision Speed', value: '< 10s' },
      { label: 'Mobile Usability Score', value: '99/100' },
    ],
  },
];

export const INSIGHT_STORIES: InsightStoryItem[] = [
  {
    slug: 'tangison-oryx-institute-training-partnership',
    kicker: 'Studio Notes',
    title: 'Tangison and Oryx Institute: a Training Partnership',
    subtitle:
      'Co-designing applied digital craft, web systems, and practical AI literacy directly inside Namibian classrooms.',
    year: '2026',
    dateLabel: '2 November 2026',
    readTime: '4 min',
    location: 'Windhoek, Namibia',
    imageUrl: '/src/assets/images/oryx_institute_plate_1796483713387.webp',
    bannerBg: '#23201e',
    artTheme: {
      bg: '#d0d0c8',
      fg: '#140700',
      accent: '#0d9488',
      pattern: 'monograph',
    },
    excerpt:
      'Why bridging studio practice with polytechnic education builds talent capable of shipping production software from day one.',
    essay: [
      'Most digital graduates encounter real production constraints, slow client networks, messy real-world requirements, tight launch calendars, for the very first time in their first job. Together with Oryx Polytechnic Institute, we decided to collapse that gap.',
      'Through studio critiques, live component system reviews, and joint research sprints, cohorts work side-by-side with senior builders using the exact typography, accessibility, and deployment standards we ship for clients.',
      'The result is a pipeline of confident local designers and engineers who understand that clarity beats noise on every screen size.',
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
      'Examining how evolving from bespoke websites into brand systems plus intelligence changes the story a studio name tells.',
    year: '2026',
    dateLabel: '30 October 2026',
    readTime: '4 min',
    location: 'Windhoek West',
    imageUrl: '/src/assets/images/namibian_architecture_staff_1796560410333.webp',
    bannerBg: '#2d2427',
    artTheme: {
      bg: '#d0d0c8',
      fg: '#140700',
      accent: '#0d9488',
      pattern: 'poster',
    },
    excerpt:
      'Inside our internal naming debate: testing heritage weight against sharper creative velocity as Studio and Intelligence converge.',
    essay: [
      'Renaming a living practice is never about finding a clever domain name in an afternoon. It is an honest reckoning with what your best clients actually hire you to solve three years after day one.',
      'When we started, organizations came for clean web design. Today they arrive asking to rebuild brand positioning, ship core operations software, and deploy private AI assistants under a single roof.',
      'Whether we stay The Tangison Studio or spin out specialized marks under Tangison Technologies, the rule we teach our clients applies equally to us: clarity always outlasts ornament.',
    ],
    credits: [
      'Author: The Tangison Studio',
      'Practice Pillar: Brand Architecture',
      'Reading Time: 4 minutes',
    ],
  },
  {
    slug: 'how-we-built-our-ai-assistant',
    kicker: 'Intelligence',
    title: 'How We Built Our AI Assistant',
    subtitle:
      'Notes from wiring an internal self-hosted workspace assistant that actually reads studio briefs, proposals, and architecture docs.',
    year: '2026',
    dateLabel: '3 September 2026',
    readTime: '3 min',
    location: 'Tangison Technologies',
    imageUrl: '/src/assets/images/ai_mind_blueprint_1796483716443.webp',
    bannerBg: '#1c2426',
    artTheme: {
      bg: '#140700',
      fg: '#f8f8f7',
      accent: '#0d9488',
      pattern: 'film',
    },
    excerpt:
      'Lessons from building grounded retrieval, deterministic validation, and human-in-the-loop controls without bloated hype.',
    essay: [
      'Every studio claims AI workflows; few survive real Tuesday-morning project pressure. When we built our assistant, we banned open-ended guesswork from the start.',
      'Instead, we constrained retrieval strictly to verified markdown dossiers, project milestones, and client transcripts, requiring explicit citation spans and strict schema validation before any draft reaches a human reviewer.',
      'Good intelligence disappears quietly into better response speed and sharper strategic preparation.',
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
      'Choosing the right web address strategy when your buyers are local procurement teams, tourists, or regional partners.',
    year: '2026',
    dateLabel: '30 August 2026',
    readTime: '3 min',
    location: 'Windhoek & SADC',
    imageUrl: '/src/assets/images/namibia_horizon_collage_1796483716578.webp',
    bannerBg: '#1f2825',
    artTheme: {
      bg: '#d0d0c8',
      fg: '#140700',
      accent: '#0d9488',
      pattern: 'monograph',
    },
    excerpt:
      'Practical guidance on trust signals, DNS speed, search ranking, and WhatsApp shareability across Namibia and Southern Africa.',
    essay: [
      'Technology only compounds in value when it matches how real people already discover and verify businesses. Across Southern Africa, institutional tenders often look for local .na authority while hospitality brands benefit from global .com familiarity.',
      'We walk through real client launches, comparing DNS propagation, renewal cost structures, and brand memorability when customers type your URL straight from vehicle signage or WhatsApp links.',
      'Picking the right domain early prevents costly redirect chains and fractured email reputation down the road.',
    ],
    credits: [
      'Practice: The Tangison Studio',
      'Region: Namibia & Southern Africa',
      'Reading Time: 3 minutes',
    ],
  },
];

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
