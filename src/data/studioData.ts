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
  studioMirrorUrl: string;
  displayUrl: string;
  studioMirrorDisplay: string;
  logoUrl: string;
}

export const TANGISON_CONTACT = {
  brandName: 'The Tangison Studio',
  parentName: 'Tangison Technologies',
  parentUrl: 'https://tangison.com/?utm_source=studio.tangison.com&utm_medium=nav&utm_campaign=cross-site',
  oryxName: 'Oryx Institute',
  oryxUrl: 'https://oryxinstitute.org/?utm_source=studio.tangison.com&utm_medium=nav&utm_campaign=joint-venture',
  studioUrl: 'https://studio.tangison.com',
  oryxStudioUrl: 'https://studio.oryxinstitute.org',
  email: 'studio@tangison.com',
  whatsappNumber: '264853411522',
  whatsappDisplay: '+264 85 341 1522',
  location: 'Windhoek West, Namibia',
  hours: 'Mon to Fri, 08:00 to 17:00 CAT',
};

export const JOINT_VENTURE_PARTNERS: JointVenturePartner[] = [
  {
    id: 'tangison-technologies',
    name: 'Tangison Technologies',
    role: 'Applied Engineering & AI Infrastructure',
    url: 'https://tangison.com/?utm_source=studio.tangison.com&utm_medium=joint-venture&utm_campaign=backlink',
    studioMirrorUrl: 'https://studio.tangison.com',
    displayUrl: 'tangison.com',
    studioMirrorDisplay: 'studio.tangison.com',
    logoUrl: '/src/assets/logos/tangison-technologies.svg',
  },
  {
    id: 'oryx-institute',
    name: 'Oryx Institute',
    role: 'Polytechnic Education & Applied Research',
    url: 'https://oryxinstitute.org/?utm_source=studio.tangison.com&utm_medium=joint-venture&utm_campaign=backlink',
    studioMirrorUrl: 'https://studio.oryxinstitute.org',
    displayUrl: 'oryxinstitute.org',
    studioMirrorDisplay: 'studio.oryxinstitute.org',
    logoUrl: '/src/assets/logos/oryx-institute.svg',
  },
];

export const HERO_HEADLINE = 'REBUILD YOUR WORTH.';

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'tangison-practice',
    title: 'Studio & Intelligence Collage',
    subtitle: 'The Tangison Studio, Windhoek',
    duration: '01:32',
    imageUrl: '/src/assets/images/oryx_studio_showreel_1796483711978.webp',
    caption: 'Oryx brand studies, type grids, and senior product craft in Windhoek.',
  },
  {
    id: 'namibian-architecture-staff',
    title: 'Namibian Architecture & Builders',
    subtitle: 'Windhoek Studio Craft',
    duration: '01:15',
    imageUrl: '/src/assets/images/namibian_architecture_staff_1796560410333.webp',
    caption: 'Windhoek architectural stone and our senior design and engineering team.',
  },
  {
    id: 'identity-craft',
    title: 'Skeleton Coast Heritage & Systems',
    subtitle: 'Structure Built to Last',
    duration: '01:08',
    imageUrl: '/src/assets/images/skeleton_coast_shipwreck_1796560411236.webp',
    caption: 'Skeleton Coast textures paired with crisp architectural grid systems.',
  },
  {
    id: 'applied-intelligence',
    title: 'Self-Hosted Intelligence',
    subtitle: 'Private AI Compute & Custom Systems',
    duration: '00:56',
    imageUrl: '/src/assets/images/intelligence_compute_collage_1796483712439.webp',
    caption: 'On-premise AI servers, compute builds, and practical workflow tools.',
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
    name: 'Smart H2O',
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
    tagline: 'Name the space you own so buyers pick you fast.',
    featured: true,
    imageUrl: '/src/assets/images/skeleton_coast_shipwreck_1796560411236.webp',
    summary:
      'We sharpen your market story and offer tiers so customers grasp your value in five seconds.',
    whenToUse:
      'Best when prospects confuse your work with cheaper competitors.',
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
    tagline: 'Sharp marks and typography built to hold across phones and signage.',
    featured: true,
    imageUrl: '/src/assets/images/desert_lodge_monograph_1796560411038.webp',
    summary:
      'We build wordmarks, color systems, and guidelines that read cleanly on mobile screens and fleet vehicles.',
    whenToUse:
      'Built for new ventures or established companies replacing dated logos.',
    deliverables: [
      'Wordmark & Emblem Suite',
      'Color & Typographic System',
      'Digital & Print Guidelines',
      'Social & Fleet Templates',
    ],
    featuredCaseStudySlug: 'c4-restaurant',
  },
  {
    slug: 'refresh-the-brand',
    index: '03',
    pillar: 'Studio',
    title: 'Refresh the Brand',
    tagline: 'Keep hard-won trust while cutting dated visual noise.',
    featured: true,
    imageUrl: '/src/assets/images/namibian_architecture_staff_1796560410333.webp',
    summary:
      'We modernize trusted brands with faster pages, sharper type, and clearer customer calls to action.',
    whenToUse:
      'Best when real business scale outgrew your current site.',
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
    tagline: 'Fast websites engineered to convert on mobile and WhatsApp.',
    featured: true,
    imageUrl: '/src/assets/images/client_oryx-institute.webp',
    summary:
      'We build fast flagship sites with clear pricing, clean search tags, and direct WhatsApp lead routing.',
    whenToUse:
      'Best when you need a flagship website live in weeks.',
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
    tagline: 'Remove confusing booking steps so more visitors inquire.',
    featured: false,
    imageUrl: '/src/assets/images/client_big-brother-guesthouse.webp',
    summary:
      'We find where mobile visitors drop off and tighten room, menu, and quote flows.',
    whenToUse:
      'Best when search traffic arrives but inquiries stay flat.',
    deliverables: [
      'Drop-Off & Funnel Audit',
      'Booking & Quote UX Redesign',
      'Mobile Touch Refactor',
      'Analytics Event Mapping',
    ],
    featuredCaseStudySlug: 'c4-student-stay',
  },
  {
    slug: 'build-the-product',
    index: '06',
    pillar: 'Studio',
    title: 'Build the Product',
    tagline: 'Custom portals, order desks, and workflow software.',
    featured: false,
    imageUrl: '/src/assets/images/client_kalinasho.webp',
    summary:
      'We ship custom dashboards, intake portals, and supply tools tested on real connections.',
    whenToUse:
      'Best when spreadsheets and off-the-shelf tools slow down your team.',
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
    tagline: 'Practical AI tools that clear real staff bottlenecks.',
    featured: false,
    imageUrl: '/src/assets/images/ai_mind_blueprint_1796483716443.webp',
    summary:
      'We add domain assistants, document sorting, and structured intake straight into daily workflows.',
    whenToUse:
      'Best when teams spend hours reading tenders or answering repeat questions.',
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
    tagline: 'Private AI servers and open models under your own control.',
    featured: false,
    imageUrl: '/src/assets/images/intelligence_compute_collage_1796483712439.webp',
    summary:
      'We deploy open-weight models and private document search inside infrastructure you own.',
    whenToUse:
      'Needed when client privacy or predictable costs block public AI APIs.',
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
    tagline: 'Shared UI tokens and components so teams ship consistently.',
    featured: false,
    imageUrl: '/src/assets/images/studio_naming_collage_1796483716819.webp',
    summary:
      'We turn color rules, type scales, and UI blocks into reusable code your team can extend.',
    whenToUse:
      'Helpful once your group runs several products or sub-brands.',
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
    tagline: 'Direct teardown of site speed, mobile UX, and copy.',
    featured: false,
    imageUrl: '/src/assets/images/oryx_studio_showreel_1796483711978.webp',
    summary:
      'Send your URL and receive a candid list of high-impact fixes for speed and inquiries.',
    whenToUse:
      'Best first step before scoping a site rebuild.',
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
    tagline: 'Discover, Define, Design, Build, Launch direct with makers.',
    featured: false,
    imageUrl: '/src/assets/images/namibian_architecture_staff_1796560410333.webp',
    summary:
      'The strategists and engineers who scope your sprint are the same people who ship it.',
    whenToUse:
      'Built for founders who prefer weekly launches over agency layers.',
    deliverables: [
      '01. Discover & Scope Workshop',
      '02. Define & Information Architecture',
      '03. Design System & Prototypes',
      '04 & 05. Build, QA & Live Launch',
    ],
    featuredCaseStudySlug: 'c4-restaurant',
  },
];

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
      'Turning travelers on the B2 highway into direct room and dining bookings.',
    challenge:
      'Third-party directories take steep commissions when hotel sites load slowly on mobile.',
    transformation:
      'Built a fast accommodation flagship with room rates and one-tap WhatsApp booking.',
    outcomes: [
      { label: 'Direct WhatsApp Inquiries', value: '+68%' },
      { label: 'Mobile Load Speed', value: '0.8s' },
      { label: 'Commission Saved', value: '15 to 18%' },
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
      'Swakopmund dining flagship built for fast menus and group table bookings.',
    challenge:
      'Guests rarely find verified hours, clean mobile menus, or quick booking links on social pages.',
    transformation:
      'Launched a crisp coastal site featuring signature grill plates and instant mobile reservations.',
    outcomes: [
      { label: 'Weekly Table Requests', value: '2.4x' },
      { label: 'Mobile Menu Clarity', value: '100%' },
      { label: 'Coastal Search Rank', value: 'Top 3' },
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
      'Enterprise tender credibility for a Namibian trade and facilities operator.',
    challenge:
      'Procurement buyers lose confidence when industrial contractors rely on stale PDFs.',
    transformation:
      'Structured eight clear service divisions paired with direct RFQ contact routes.',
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
      sublabel: 'Namibia Food Supply Chain',
    },
    heightVariant: 'medium',
    summary:
      'Uniting regional farms, wholesale buyers, and logistics under one clear portal.',
    challenge:
      'Wholesale food buyers need fast proof of supply corridors and seasonal availability.',
    transformation:
      'Created a direct wholesale platform showing supply corridors and farm partner onboarding.',
    outcomes: [
      { label: 'Supplier Inquiries', value: '+62%' },
      { label: 'Partner Clarity', value: 'Unified' },
      { label: 'Mobile Field Ready', value: 'Yes' },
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
      'Helping students and parents compare Windhoek rooms and book viewings cleanly.',
    challenge:
      'Parents check safety standards, utility rules, and campus distance before making a call.',
    transformation:
      'Built a calm room directory with clear pricing tiers and one-tap WhatsApp viewings.',
    outcomes: [
      { label: 'Viewing Requests YoY', value: '+88%' },
      { label: 'Repeat Questions', value: '-45%' },
      { label: 'Semester Occupancy', value: 'Full' },
    ],
  },
  {
    slug: 'smarth2o',
    client: 'Smart H2O Solutions and Trading CC',
    title: 'Smart H2O',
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
      'Purified water refill hardware presented with clear kiosk specs and host ROI.',
    challenge:
      'Retail hosts wanted clear proof of filtration quality and unit economics before signing.',
    transformation:
      'Launched an informative product site detailing five-stage filtration and host onboarding.',
    outcomes: [
      { label: 'Host Location Requests', value: '3.1x' },
      { label: 'Filtration Clarity', value: '5-Stage' },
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
      sublabel: 'Telecoms & Engineering Infrastructure',
    },
    heightVariant: 'medium',
    summary:
      'Tender-ready digital credibility for a Namibian engineering and telecoms contractor.',
    challenge:
      'Public utilities demand verified safety records and clean project history upfront.',
    transformation:
      'Organized telecoms rollouts, safety credentials, and company capability sheets cleanly.',
    outcomes: [
      { label: 'Stakeholder Clarity', value: '100%' },
      { label: 'Project Credentials', value: 'Verified' },
      { label: 'Pitch Velocity', value: '+44%' },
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
      'Structured fitment catalogs and fast workshop quotes for Namibia’s 4x4 outfitter.',
    challenge:
      'Overland drivers travel long distances and must verify vehicle parts before booking bays.',
    transformation:
      'Delivered clear gear categories, fitment filters, and fast WhatsApp workshop quotes.',
    outcomes: [
      { label: 'Workshop Quote Clarity', value: '+50%' },
      { label: 'Product Lines Sorted', value: '300+' },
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
      'Unified institutional site linking polytechnic admissions, research, and joint studio training.',
    challenge:
      'Students, academic partners, and sponsors needed clear, distinct paths under one roof.',
    transformation:
      'Built a clean institutional design system alongside our joint venture studio partnership.',
    outcomes: [
      { label: 'Academic Tracks', value: '12+' },
      { label: 'Admissions Clarity', value: '+74%' },
      { label: 'Training Cohorts', value: '2026' },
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
      'Mobile-first airtime and micro-credit app built for instant eligibility checks.',
    challenge:
      'Financial apps lose users when forms ask too many fields or hide repayment terms.',
    transformation:
      'Shipped automated eligibility triage with plain repayment numbers on everyday phones.',
    outcomes: [
      { label: 'Onboarding Completion', value: '+71%' },
      { label: 'Decision Speed', value: '< 10s' },
      { label: 'Mobile Usability', value: '99/100' },
    ],
  },
];

export const INSIGHT_STORIES: InsightStoryItem[] = [
  {
    slug: 'tangison-oryx-institute-training-partnership',
    kicker: 'Studio Notes',
    title: 'Tangison and Oryx Institute: a Training Partnership',
    subtitle:
      'Bringing live product craft, web systems, and applied AI directly into Namibian classrooms.',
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
      'Pairing live studio work with polytechnic training so graduates ship production code from day one.',
    essay: [
      'Most graduates face slow networks, real client deadlines, and messy production bugs for the first time in their first job. Together with Oryx Polytechnic Institute, we decided to close that gap early.',
      'Through weekly studio critiques and real component system builds, cohorts train directly on the typography, accessibility, and deployment standards we use for paying clients.',
      'The result is local designers and engineers who know how to ship clear software under real constraints.',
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
      'How moving from custom websites into brand systems and AI tools tests a studio name.',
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
      'Inside our naming debate as Studio, Engineering, and Applied AI converge under one roof.',
    essay: [
      'Renaming a working practice is never just picking a neat domain over coffee. It forces you to face what clients actually hire you to build three years in.',
      'Early clients came for clean websites. Today organizations hire us to rebuild market positioning, ship core software, and run private AI workflows together.',
      'Whether we stay The Tangison Studio or spin out specialist marks under our joint venture, clarity always outlasts decoration.',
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
      'Notes on wiring a private workspace assistant that reads real studio briefs and engineering docs.',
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
      'Building grounded retrieval, strict schema checks, and human review without AI hype.',
    essay: [
      'Most AI demos look impressive on Friday and break under Tuesday project pressure. When we built our assistant, we banned open-ended guesswork on day one.',
      'Every lookup runs strictly against verified markdown briefs, milestone logs, and architecture specs with source citations and strict output validation before a person reviews it.',
      'Good intelligence stays quiet and gives your team faster, calmer answers.',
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
      'Choosing the right web address when buyers are local procurement officers, tourists, or regional firms.',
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
      'Practical advice on buyer trust, DNS speed, and WhatsApp link clarity across Namibia.',
    essay: [
      'Your domain choice works best when it fits how real buyers verify who they are paying. Institutional buyers in Namibia trust local .na addresses while tourism brands lean toward global .com domains.',
      'We compare DNS speed, renewal terms, and legibility when customers type your URL off a delivery truck or tap a WhatsApp link.',
      'Choosing the right address upfront saves painful redirect migrations later.',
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
