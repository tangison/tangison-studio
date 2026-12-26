import { SITE_URL } from '@/lib/site';
import { getEditorialPlateForSlug } from '@/lib/editorialImagery';

export type CaseStudyDiscipline =
  | 'All'
  | 'Brand Identity'
  | 'Digital Platform'
  | 'Strategy & Systems'
  | 'Applied AI';

export interface CaseStudyOutcome {
  label: string;
  value: string;
}

export interface CaseStudyItem {
  slug: string;
  client: string;
  title: string;
  year: string;
  updatedAt: string;
  discipline: Exclude<CaseStudyDiscipline, 'All'>;
  services: string[];
  liveUrl?: string;
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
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
  outcomes: CaseStudyOutcome[];
  quote: { text: string; attribution: string } | null;
}

const WITHHELD_OUTCOME = 'Withheld — reference on file';

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: 'truly-tours-namibia',
    client: 'Truly Tours Namibia CC',
    title: 'Truly Tours Namibia',
    year: '2026',
    updatedAt: '2026-12-17',
    discipline: 'Digital Platform',
    services: ['Build the Identity', 'Launch the Platform', 'Safari Route & Reservation UX'],
    liveUrl: 'https://trulytoursnamibia.com',
    imageUrl: '/images/clients-retouched/truly-tours-namibia.webp',
    imageWidth: 717,
    imageHeight: 960,
    posterTheme: {
      bg: '#241811',
      fg: '#F8F6F2',
      accent: '#C46A2B',
      motif: 'horizon',
      sublabel: 'NTB-Registered Namibian Safari Operator',
    },
    heightVariant: 'tall',
    summary:
      'Custom safari platform and itinerary inquiry flow for NTB-registered Namibian tour operator Truly Tours Namibia.',
    challenge:
      'International travelers booking Sossusvlei, Etosha, and Swakopmund day tours often get routed through overseas resellers instead of local Namibian guides.',
    transformation:
      'Shipped a high-speed Next.js safari website featuring multi-day itineraries, Windhoek excursions, NTB TFA01521 verification, and direct WhatsApp reservation dispatch.',
    outcomes: [
      { label: 'Direct Safari Inquiries', value: WITHHELD_OUTCOME },
      { label: 'Itinerary Reservation Flow', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'big-brother-guesthouse',
    client: 'Big Brother Guesthouse',
    title: 'Big Brother Guesthouse',
    year: '2026',
    updatedAt: '2026-11-18',
    discipline: 'Digital Platform',
    services: ['Refresh the Brand', 'Launch the Platform', 'Direct WhatsApp Booking'],
    liveUrl: 'https://bigbrotherguesthouse.com',
    imageUrl: '/images/clients-retouched/big-brother-guesthouse.webp',
    imageWidth: 701,
    imageHeight: 960,
    posterTheme: {
      bg: '#211915',
      fg: '#F7F3ED',
      accent: '#C46A2B',
      motif: 'monolith',
      sublabel: 'Usakos Accommodation on the B2',
    },
    heightVariant: 'medium',
    summary:
      'Converting B2 highway traffic into direct room and meal bookings.',
    challenge:
      'Booking directories take high commissions whenever guesthouse sites stall on mobile connections.',
    transformation:
      'Built a fast accommodation website displaying room rates with one-tap WhatsApp booking.',
    outcomes: [
      { label: 'Direct WhatsApp Inquiries', value: WITHHELD_OUTCOME },
      { label: 'Booking Funnel Conversion', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'c4-restaurant',
    client: 'C4 Restaurant & Bar CC',
    title: 'C4 Restaurant & Bar',
    year: '2026',
    updatedAt: '2026-11-12',
    discipline: 'Brand Identity',
    services: ['Build the Identity', 'Launch the Platform', 'Menu & Reservation UX'],
    liveUrl: 'https://www.c4restaurant.com',
    imageUrl: '/images/clients-retouched/c4-restaurant.webp',
    imageWidth: 960,
    imageHeight: 709,
    posterTheme: {
      bg: '#7A1C14',
      fg: '#FFF7ED',
      accent: '#F59E0B',
      motif: 'waves',
      sublabel: 'Braai, Grill & Bar in Swakopmund',
    },
    heightVariant: 'compact',
    summary:
      'Swakopmund dining site built around readable phone menus and group table bookings.',
    challenge:
      'Diners struggle to find confirmed hours or current menus when venues rely solely on social feeds.',
    transformation:
      'Launched a mobile menu site showing grill plates alongside direct reservation requests.',
    outcomes: [
      { label: 'Weekly Table Requests', value: WITHHELD_OUTCOME },
      { label: 'Mobile Menu Engagement', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'mundesha',
    client: 'Mundesha Investment One CC',
    title: 'Mundesha',
    year: '2026',
    updatedAt: '2026-10-28',
    discipline: 'Strategy & Systems',
    services: ['Find Your Position', 'Build the Identity', 'B2B Service Catalogue'],
    liveUrl: 'https://mundesha.com',
    imageUrl: '/images/clients-retouched/mundesha.webp',
    imageWidth: 717,
    imageHeight: 960,
    posterTheme: {
      bg: '#143359',
      fg: '#FFFFFF',
      accent: '#38BDF8',
      motif: 'grid',
      sublabel: 'Trade Services Across Namibia',
    },
    heightVariant: 'medium',
    summary:
      'Industrial contractor portfolio organized for Namibian procurement evaluations.',
    challenge:
      'Procurement officers reject bids faster when service divisions sit buried inside large PDFs.',
    transformation:
      'Structured eight dedicated service pages paired with direct RFQ email and phone links.',
    outcomes: [
      { label: 'Tender Qualification Inquiries', value: WITHHELD_OUTCOME },
      { label: 'RFQ Turnaround', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'kalinasho',
    client: 'Kalinasho Trading Enterprises CC',
    title: 'Kalinasho',
    year: '2026',
    updatedAt: '2026-10-19',
    discipline: 'Digital Platform',
    services: ['Build the Product', 'Positioning', 'Wholesale Catalog'],
    liveUrl: 'https://kalinasho.com',
    imageUrl: '/images/clients-retouched/kalinasho.webp',
    imageWidth: 960,
    imageHeight: 887,
    posterTheme: {
      bg: '#164A2E',
      fg: '#F7FAF5',
      accent: '#84CC16',
      motif: 'horizon',
      sublabel: 'Namibia Food Supply Chain',
    },
    heightVariant: 'compact',
    summary:
      'Portal connecting regional farms with wholesale buyers across Namibia.',
    challenge:
      'Wholesale food buyers need documented supply corridors and seasonal volume schedules before ordering.',
    transformation:
      'Built a wholesale portal outlining regional corridors alongside farm partner onboarding.',
    outcomes: [
      { label: 'Supplier Inquiries', value: WITHHELD_OUTCOME },
      { label: 'Partner Onboarding Flow', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'c4-student-stay',
    client: 'C4 Student Accommodations CC',
    title: 'C4 Student Stay',
    year: '2026',
    updatedAt: '2026-10-06',
    discipline: 'Digital Platform',
    services: ['Improve the Journey', 'Launch the Platform', 'Resident Intake'],
    liveUrl: 'https://c4studentstay.com',
    imageUrl: '/images/clients-retouched/c4-student-stay.webp',
    imageWidth: 960,
    imageHeight: 890,
    posterTheme: {
      bg: '#2A2344',
      fg: '#F8FAFC',
      accent: '#94A3B8',
      motif: 'grid',
      sublabel: 'Student Housing in Windhoek',
    },
    heightVariant: 'tall',
    summary:
      'Room comparison and viewing bookings for student housing in Windhoek.',
    challenge:
      'Parents check security rules, utility inclusions, and distance to campus before booking a visit.',
    transformation:
      'Built a structured room directory with clear monthly rates and direct WhatsApp viewing scheduling.',
    outcomes: [
      { label: 'Viewing Requests', value: WITHHELD_OUTCOME },
      { label: 'Intake Clarity', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'smarth2o',
    client: 'Smart H2O Solutions and Trading CC',
    title: 'Smart H2O',
    year: '2026',
    updatedAt: '2026-09-24',
    discipline: 'Digital Platform',
    services: ['Build the Identity', 'Launch the Platform', 'Refill Kiosk Network UX'],
    liveUrl: 'https://smarth2o.com.na',
    imageUrl: '/images/clients-retouched/smarth2o.webp',
    imageWidth: 960,
    imageHeight: 717,
    posterTheme: {
      bg: '#0E3156',
      fg: '#F8FAFC',
      accent: '#38BDF8',
      motif: 'waves',
      sublabel: 'Automated Pure Water Refill Stations',
    },
    heightVariant: 'compact',
    summary:
      'Refill station specifications and host requirements for purified water kiosks.',
    challenge:
      'Retail store owners expect written filtration specs and floor-space requirements before installing a unit.',
    transformation:
      'Published a hardware overview detailing five-stage filtration alongside retail host onboarding.',
    outcomes: [
      { label: 'Host Location Requests', value: WITHHELD_OUTCOME },
      { label: 'Kiosk Spec Downloads', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'mendozer',
    client: 'Mendozer Investments',
    title: 'Mendozer Investments',
    year: '2025',
    updatedAt: '2026-09-11',
    discipline: 'Strategy & Systems',
    services: ['Find Your Position', 'Build the Identity', 'Engineering Profile'],
    liveUrl: 'https://mendozer.com',
    imageUrl: '/images/clients-retouched/mendozer.webp',
    imageWidth: 960,
    imageHeight: 540,
    posterTheme: {
      bg: '#141B29',
      fg: '#F8F8F7',
      accent: '#1CABF1',
      motif: 'horizon',
      sublabel: 'Telecoms & Engineering Infrastructure',
    },
    heightVariant: 'medium',
    summary:
      'Public-sector engineering profile for a Namibian telecoms and civil contractor.',
    challenge:
      'Public utilities require documented safety compliance and past rollout records upfront.',
    transformation:
      'Organized completed telecoms projects alongside downloadable contractor capability sheets.',
    outcomes: [
      { label: 'Stakeholder Briefings', value: WITHHELD_OUTCOME },
      { label: 'Pitch Readiness', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'weca-offroad',
    client: 'Weca Offroad Centre',
    title: 'Weca Offroad',
    year: '2025',
    updatedAt: '2026-08-29',
    discipline: 'Brand Identity',
    services: ['Refresh the Brand', 'Design Systems', 'Retail Experience'],
    liveUrl: 'https://wecaoffroad.com',
    imageUrl: '/images/clients-retouched/weca-offroad.webp',
    imageWidth: 960,
    imageHeight: 717,
    posterTheme: {
      bg: '#2B2219',
      fg: '#F8F6F2',
      accent: '#E07A2F',
      motif: 'monolith',
      sublabel: '4x4 Outfitting & Expedition Gear',
    },
    heightVariant: 'tall',
    summary:
      'Vehicle fitment catalogs and WhatsApp workshop quotes for an overland 4x4 outfitter.',
    challenge:
      'Drivers travelling between towns must confirm exact vehicle compatibility before booking workshop bays.',
    transformation:
      'Grouped parts by vehicle model and added direct WhatsApp workshop quote forms.',
    outcomes: [
      { label: 'Workshop Quote Requests', value: WITHHELD_OUTCOME },
      { label: 'Catalogue Navigation', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'oryx-institute',
    client: 'Oryx Institute',
    title: 'Oryx Institute',
    year: '2026',
    updatedAt: '2026-11-22',
    discipline: 'Strategy & Systems',
    services: ['Design Systems', 'Launch the Platform', 'Training Partnership'],
    liveUrl: 'https://oryxinstitute.org',
    imageUrl: '/images/clients-retouched/oryx-institute.webp',
    imageWidth: 960,
    imageHeight: 717,
    posterTheme: {
      bg: '#2B1618',
      fg: '#F8F8F7',
      accent: '#991B1B',
      motif: 'orbit',
      sublabel: 'Research, Practice & Ventures in Namibia',
    },
    heightVariant: 'compact',
    summary:
      'Institutional platform linking polytechnic admissions, research programs, and joint studio cohorts.',
    challenge:
      'Prospective students and research partners needed clear paths without digging through old subpages.',
    transformation:
      'Shipped an institutional UI system alongside the joint studio training initiative.',
    outcomes: [
      { label: 'Admissions Inquiries', value: WITHHELD_OUTCOME },
      { label: 'Cohort Applications', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'hola-credit',
    client: 'Hola Credit',
    title: 'Hola Credit',
    year: '2026',
    updatedAt: '2026-11-04',
    discipline: 'Applied AI',
    services: ['Build the Product', 'Add Intelligence', 'Instant Micro-Credit UX'],
    liveUrl: 'https://hola.tangison.com',
    imageUrl: '/images/clients-retouched/hola-credit.webp',
    imageWidth: 960,
    imageHeight: 480,
    posterTheme: {
      bg: '#161618',
      fg: '#F8F8F7',
      accent: '#22C55E',
      motif: 'orbit',
      sublabel: 'Fast Digital Credit & Airtime Rail',
    },
    heightVariant: 'medium',
    summary:
      'Mobile airtime and micro-credit web app built for fast eligibility screening.',
    challenge:
      'Borrowers abandon mobile finance tools when forms ask excessive fields or hide repayment totals.',
    transformation:
      'Implemented automated eligibility screening showing plain repayment schedules on entry-level phones.',
    outcomes: [
      { label: 'Onboarding Flow', value: WITHHELD_OUTCOME },
      { label: 'Triage Automation', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
  {
    slug: 'gods-hope-kitchen',
    client: "God's Hope Children Kitchen",
    title: "God's Hope Children Kitchen",
    year: '2026',
    updatedAt: '2026-12-08',
    discipline: 'Digital Platform',
    services: ['Build the Identity', 'Launch the Platform', 'Volunteer & Pantry Flows'],
    liveUrl: 'https://itsgodshope.org',
    imageUrl: '/images/clients-retouched/gods-hope-kitchen.webp',
    imageWidth: 960,
    imageHeight: 536,
    posterTheme: {
      bg: '#1F2A1E',
      fg: '#F8F8F7',
      accent: '#D97706',
      motif: 'horizon',
      sublabel: 'Daily Meals & Volunteer Pantry in Windhoek',
    },
    heightVariant: 'medium',
    summary:
      'Community soup kitchen site built for Windhoek bread-cart sponsorships and volunteer shift bookings.',
    challenge:
      'Neighborhood donors and volunteers need confirmed kitchen hours, pantry item lists, and direct sponsor links in one place.',
    transformation:
      'Built a fast donation and volunteer booking site listing weekday meal hours in Havana alongside bulk grocery sponsor needs. Status note: the public portal is currently in maintenance / coming-soon.',
    outcomes: [
      { label: 'Volunteer Shift Requests', value: WITHHELD_OUTCOME },
      { label: 'Grocery Sponsorship Flow', value: WITHHELD_OUTCOME },
      { label: 'Client Reference', value: WITHHELD_OUTCOME },
    ],
    quote: null,
  },
];

export interface LiveClientDomainItem {
  name: string;
  sector: string;
  url: string;
  domain: string;
}

export const LIVE_CLIENT_DOMAINS: LiveClientDomainItem[] = [
  { name: 'BKS Contractors', sector: 'General contracting, Namibia', url: 'https://bkscontractors.cc', domain: 'bkscontractors.cc' },
  { name: 'Cluster Leaf Safaris', sector: 'Guided safaris, Namibia', url: 'https://clusterleafsafaris.com', domain: 'clusterleafsafaris.com' },
  { name: 'Crescendo Namibia', sector: 'Musical instruments store, Windhoek', url: 'https://www.crescendona.com', domain: 'crescendona.com' },
  { name: 'Dieselman Nam', sector: 'Diesel mechanics & fleet service, Walvis Bay', url: 'https://dieselman-nam.com', domain: 'dieselman-nam.com' },
  { name: 'Dr. R. Hange', sector: 'Maxillofacial & oral surgery, Windhoek West', url: 'https://dr-hange.com', domain: 'dr-hange.com' },
  { name: 'Emerald Spa & Wellness', sector: 'Spa & wellness retreat, Windhoek North', url: 'https://emeraldspacc.com', domain: 'emeraldspacc.com' },
  { name: 'Enchanted Artistry CC', sector: 'Cosmetology & mentorship', url: 'https://enchantedna.com', domain: 'enchantedna.com' },
  { name: 'Gifted With Purpose', sector: 'Personalised gifts & tumblers', url: 'https://giftedwithpurpose.net', domain: 'giftedwithpurpose.net' },
  { name: 'Liger Tours Namibia', sector: 'Guided overland tours', url: 'https://ligertours.com', domain: 'ligertours.com' },
  { name: 'L&R Clearing Agency CC', sector: 'Customs clearing & freight logistics', url: 'https://lrclearing.com', domain: 'lrclearing.com' },
  { name: 'MI-WAY by Malu Investment', sector: 'Mobility & services platform', url: 'https://mi-way.org', domain: 'mi-way.org' },
  { name: 'M&M Engineering', sector: 'Civil engineering & construction', url: 'https://www.mmengineeringcc.com', domain: 'mmengineeringcc.com' },
  { name: 'Nalago Skincare', sector: 'Kalahari skincare commerce', url: 'https://nalago-nam.com', domain: 'nalago-nam.com' },
  { name: 'NAMproff Group', sector: 'Multi-sector enterprise group', url: 'https://namproff.com', domain: 'namproff.com' },
  { name: "Oom Carlo's Investments CC", sector: 'Commercial enterprise, est. 2014', url: 'https://oci.com.na', domain: 'oci.com.na' },
  { name: 'ProAvia Travel & Tours', sector: 'Tours, transfers & car hire', url: 'https://proaviainc.com', domain: 'proaviainc.com' },
  { name: 'Revive Auto Works', sector: 'Auto servicing & repairs', url: 'https://reviveautoworks.cc', domain: 'reviveautoworks.cc' },
  { name: 'Voye Arts & Designs', sector: 'Custom stationery & binding, Swakopmund', url: 'https://voyearts.com', domain: 'voyearts.com' },
  { name: 'Wildpath Adventures', sector: 'Guided overland travel, Namibia', url: 'https://wildpathnamibia.com', domain: 'wildpathnamibia.com' },
];

export const ALL_LIVE_CLIENTS_ROSTER: LiveClientDomainItem[] = [
  ...CASE_STUDIES.map((study) => ({
    name: study.title,
    sector: study.posterTheme.sublabel,
    url: study.liveUrl ?? `${SITE_URL}/case-studies/${study.slug}`,
    domain: study.liveUrl ? new URL(study.liveUrl).hostname.replace(/^www\./, '') : 'studio.tangison.com',
  })),
  ...LIVE_CLIENT_DOMAINS,
].sort((a, b) => a.name.localeCompare(b.name));

function resolveClientAboutEntity(
  name: string,
  sectorOrDiscipline: string,
  url: string | undefined,
  location: string
) {
  const combined = `${name} ${sectorOrDiscipline}`.toLowerCase();
  let schemaType:
    | 'LodgingBusiness'
    | 'Restaurant'
    | 'TravelAgency'
    | 'EducationalOrganization'
    | 'Organization' = 'Organization';
  if (/guesthouse|hotel|lodge|accommodation|student stay/.test(combined)) {
    schemaType = 'LodgingBusiness';
  } else if (/restaurant|bar|kitchen/.test(combined) && !/children kitchen/.test(combined)) {
    schemaType = 'Restaurant';
  } else if (/safari|tour|travel|adventure/.test(combined)) {
    schemaType = 'TravelAgency';
  } else if (/polytechnic|institute/.test(combined)) {
    schemaType = 'EducationalOrganization';
  }

  const locality = location.split(',')[0]?.trim() || 'Windhoek';

  return {
    '@type': schemaType,
    name,
    ...(url ? { url } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: locality,
      addressCountry: 'NA',
    },
  };
}

export function buildCaseStudyJsonLd(study: CaseStudyItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${SITE_URL}/case-studies/${study.slug}#work`,
    name: study.title,
    headline: study.summary,
    datePublished: study.updatedAt,
    dateModified: study.updatedAt,
    inLanguage: 'en-NA',
    url: `${SITE_URL}/case-studies/${study.slug}`,
    mainEntityOfPage: { '@id': `${SITE_URL}/case-studies/${study.slug}#webpage` },
    image: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${study.imageUrl}`,
      width: study.imageWidth,
      height: study.imageHeight,
    },
    creator: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    locationCreated: {
      '@type': 'Place',
      name: 'Windhoek, Namibia',
    },
    about: resolveClientAboutEntity(
      study.client,
      `${study.discipline} ${study.posterTheme.sublabel}`,
      study.liveUrl,
      study.posterTheme.sublabel
    ),
    genre: study.discipline,
    keywords: study.services.join(', '),
    isPartOf: { '@id': `${SITE_URL}/case-studies#collection` },
  };
}

export function buildWorkClientJsonLd(
  client: {
    slug: string;
    name: string;
    sourceUrl: string;
    sector: string;
    location: string;
    capturedAt: string;
    assets: { path: string; width: number; height: number }[];
    captures: { fold?: { path: string; width: number; height: number } };
  },
  editorialStudy?: CaseStudyItem
) {
  if (editorialStudy) {
    return buildCaseStudyJsonLd(editorialStudy);
  }
  const plate = getEditorialPlateForSlug(client.slug, client.sector);

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${SITE_URL}/case-studies/${client.slug}#work`,
    name: client.name,
    headline: `${client.name} — ${client.sector} platform in ${client.location}`,
    datePublished: client.capturedAt,
    dateModified: client.capturedAt,
    inLanguage: 'en-NA',
    url: `${SITE_URL}/case-studies/${client.slug}`,
    mainEntityOfPage: { '@id': `${SITE_URL}/case-studies/${client.slug}#webpage` },
    image: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${plate.src}`,
      width: plate.width,
      height: plate.height,
    },
    creator: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    locationCreated: {
      '@type': 'Place',
      name: client.location,
    },
    about: resolveClientAboutEntity(client.name, client.sector, client.sourceUrl, client.location),
    genre: client.sector,
    keywords: `${client.sector}, Custom Web Architecture, Production Hosting, ${client.location}`,
    isPartOf: { '@id': `${SITE_URL}/case-studies#collection` },
  };
}

export function buildCaseStudiesCollectionJsonLd(
  clients: {
    slug: string;
    name: string;
    sector: string;
    location: string;
    assets: { path: string }[];
    captures: { fold?: { path: string } };
  }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/case-studies#collection`,
    url: `${SITE_URL}/case-studies`,
    name: 'Our Work & Case Studies | The Tangison Studio',
    description:
      'Selected websites, brand systems, document design, and digital platforms built by The Tangison Studio in Namibia.',
    inLanguage: 'en-NA',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    breadcrumb: { '@id': `${SITE_URL}/case-studies#breadcrumb` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: clients.length,
      itemListElement: clients.map((c, idx) => {
        const plate = getEditorialPlateForSlug(c.slug, c.sector);
        return {
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}/case-studies/${c.slug}`,
          name: c.name,
          image: `${SITE_URL}${plate.src}`,
        };
      }),
    },
  };
}
