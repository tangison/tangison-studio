export interface EditorialPlate {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  palette: [string, string, string];
  masonryAspect: 'tall' | 'medium' | 'wide' | 'square';
}

export const EDITORIAL_PLATES: Record<string, EditorialPlate> = {
  namibiaHorizon: {
    id: 'namibia-horizon',
    src: '/images/studio/namibia_horizon_collage_1796483716578.webp',
    width: 1200,
    height: 896,
    alt: 'Editorial collage combining Namib topographic lines, antique compass rose, falcon, and oryx silhouette on cream grid paper',
    caption: 'Namib cartography and route direction plate',
    palette: ['#C47F38', '#A54822', '#1D1813'],
    masonryAspect: 'tall',
  },
  desertLodge: {
    id: 'desert-lodge',
    src: '/images/studio/desert_lodge_monograph_1796560411038.webp',
    width: 1200,
    height: 896,
    alt: 'Archival monograph collage of Namib stone architecture paired with linework sketch on textured paper',
    caption: 'Desert hospitality and stone monograph',
    palette: ['#7C321A', '#7E9176', '#2B3338'],
    masonryAspect: 'medium',
  },
  skeletonCoast: {
    id: 'skeleton-coast',
    src: '/images/studio/skeleton_coast_shipwreck_1796560411236.webp',
    width: 1280,
    height: 714,
    alt: 'Split collage featuring coastal monochrome heritage imagery alongside architectural facade elevation and terracotta circles',
    caption: 'Atlantic coast heritage and elevation study',
    palette: ['#537889', '#A84226', '#26787B'],
    masonryAspect: 'wide',
  },
  filmDunesBands: {
    id: 'film-dunes-bands',
    src: '/images/studio/film-dunes-bands.webp',
    width: 1240,
    height: 700,
    alt: 'Monochrome Namib dunes intersected by warm ochre, muted rose, deep navy, and sage blocks with relay towers',
    caption: 'Dune infrastructure and signal study',
    palette: ['#B5865E', '#102442', '#7C8A78'],
    masonryAspect: 'wide',
  },
  filmBlueClouds: {
    id: 'film-blue-clouds',
    src: '/images/studio/film-blue-clouds.webp',
    width: 1200,
    height: 720,
    alt: 'Engraved deep-blue cloud field study extracted from The Tangison Studio film',
    caption: 'Atmosphere plate from the studio film',
    palette: ['#0F3B66', '#567F9E', '#A8BDC8'],
    masonryAspect: 'square',
  },
  filmMeridianDunes: {
    id: 'film-meridian-dunes',
    src: '/images/studio/film-meridian-dunes.webp',
    width: 1200,
    height: 576,
    alt: 'Halftone engraved sky above dark Namib dunes framed by sage, muted terracotta, and ochre geometric blocks with radio masts',
    caption: 'Horizon geometry and mast study',
    palette: ['#CC9E8F', '#86A08E', '#CC9659'],
    masonryAspect: 'medium',
  },
  oryxPlate: {
    id: 'oryx-plate',
    src: '/images/studio/oryx_institute_plate_1796483713387.webp',
    width: 1200,
    height: 896,
    alt: 'Engraved oryx portrait set over intersecting teal and terracotta circles on rough handmade paper',
    caption: 'Oryx research and institutional mark study',
    palette: ['#B65A2B', '#1C6C73', '#2F3326'],
    masonryAspect: 'tall',
  },
  aiMindBlueprint: {
    id: 'ai-mind-blueprint',
    src: '/images/studio/ai_mind_blueprint_1796483716443.webp',
    width: 1200,
    height: 896,
    alt: 'Engraved anatomical profile overlaid with orbital geometry and translucent ochre, slate, and terracotta discs',
    caption: 'Applied intelligence and decision systems plate',
    palette: ['#D56241', '#D6A433', '#3D5D88'],
    masonryAspect: 'square',
  },
  intelligenceCompute: {
    id: 'intelligence-compute',
    src: '/images/studio/intelligence_compute_collage_1796483712439.webp',
    width: 1200,
    height: 670,
    alt: 'Split studio plate pairing drafted technical gears and wireframe oryx with monochrome server rack hardware',
    caption: 'Compute rack and mechanical drafting collage',
    palette: ['#7C9986', '#1652B8', '#1E1E1E'],
    masonryAspect: 'wide',
  },
  namibianArchitectureStaff: {
    id: 'namibian-architecture-staff',
    src: '/images/studio/namibian_architecture_staff_1796560410333.webp',
    width: 1200,
    height: 896,
    alt: 'Archival collage of Namibian engineers around a drafting table paired with stone arches and geometric blocks',
    caption: 'Field engineering and architectural study',
    palette: ['#C88E2A', '#566C9C', '#B8664E'],
    masonryAspect: 'tall',
  },
  studioNaming: {
    id: 'studio-naming',
    src: '/images/studio/studio_naming_collage_1796483716819.webp',
    width: 1200,
    height: 896,
    alt: 'Framed collage pairing a classical stone plinth, antique dial, drafted grid, terracotta paper strip, and cobalt circle',
    caption: 'Brand identity and naming system composition',
    palette: ['#BF7560', '#234C96', '#6D889D'],
    masonryAspect: 'medium',
  },
  oryxShowreel: {
    id: 'oryx-showreel',
    src: '/images/studio/oryx_studio_showreel_1796483711978.webp',
    width: 1280,
    height: 714,
    alt: 'Torn cerulean paper next to a monochrome oryx crossing onto millimeter grid paper with overlapping terracotta and teal circles',
    caption: 'Brand direction and grid composition plate',
    palette: ['#4D99BA', '#C4532D', '#2D8C8B'],
    masonryAspect: 'wide',
  },
};

export const RETOUCHED_CLIENT_PLATES: Record<string, EditorialPlate> = {
  'truly-tours-namibia': {
    id: 'retouch-truly-tours-namibia',
    src: '/images/clients-retouched/truly-tours-namibia.webp',
    width: 717,
    height: 960,
    alt: 'Editorial halftone paper collage of Namibian springbok grazing beneath acacia trees and a terracotta sun',
    caption: 'Etosha wildlife collage plate',
    palette: ['#B58B55', '#A54822', '#1E2124'],
    masonryAspect: 'tall',
  },
  'big-brother-guesthouse': {
    id: 'retouch-big-brother-guesthouse',
    src: '/images/clients-retouched/big-brother-guesthouse.webp',
    width: 701,
    height: 960,
    alt: 'Editorial halftone paper collage of the Usakos courtyard pool, thatch lapa, and architectural arch elevations',
    caption: 'Usakos courtyard collage plate',
    palette: ['#C6844E', '#4D99BA', '#7C8A78'],
    masonryAspect: 'tall',
  },
  'c4-restaurant': {
    id: 'retouch-c4-restaurant',
    src: '/images/clients-retouched/c4-restaurant.webp',
    width: 960,
    height: 709,
    alt: 'Editorial halftone paper collage of a grilled braai platter with botanical linework and geometric paper blocks',
    caption: 'Swakopmund grill collage plate',
    palette: ['#A54822', '#1E2124', '#7C8A78'],
    masonryAspect: 'medium',
  },
  'mundesha': {
    id: 'retouch-mundesha',
    src: '/images/clients-retouched/mundesha.webp',
    width: 717,
    height: 960,
    alt: 'Editorial halftone paper collage of a technician on a ladder servicing outdoor condenser units with airflow drafting lines',
    caption: 'Field engineering collage plate',
    palette: ['#C89E74', '#22466E', '#1E2124'],
    masonryAspect: 'tall',
  },
  'smarth2o': {
    id: 'retouch-smarth2o',
    src: '/images/clients-retouched/smarth2o.webp',
    width: 960,
    height: 717,
    alt: 'Editorial halftone paper collage of an automated water refill station schematic split over cerulean paper and millimeter grid',
    caption: 'Water kiosk collage plate',
    palette: ['#4D99BA', '#A54822', '#26787B'],
    masonryAspect: 'medium',
  },
  'weca-offroad': {
    id: 'retouch-weca-offroad',
    src: '/images/clients-retouched/weca-offroad.webp',
    width: 960,
    height: 717,
    alt: 'Editorial halftone paper collage of stacked all-terrain tires and coil suspension blueprint over charcoal paper and grid',
    caption: '4x4 suspension collage plate',
    palette: ['#1E2124', '#B5865E', '#7C8A78'],
    masonryAspect: 'medium',
  },
  'oryx-institute': {
    id: 'retouch-oryx-institute',
    src: '/images/clients-retouched/oryx-institute.webp',
    width: 960,
    height: 717,
    alt: 'Oryx Institute archival collage combining topographic contour lines, compass rose, falcon, and oryx silhouette',
    caption: 'Institutional research plate',
    palette: ['#B67B3A', '#8A3B1E', '#1E2124'],
    masonryAspect: 'medium',
  },
  'gods-hope-kitchen': {
    id: 'retouch-gods-hope-kitchen',
    src: '/images/clients-retouched/gods-hope-kitchen.webp',
    width: 960,
    height: 536,
    alt: "Archival documentary photograph of children at God's Hope Children Kitchen in Havana, Windhoek",
    caption: 'Havana community kitchen plate',
    palette: ['#9A7C60', '#1E646C', '#1E2124'],
    masonryAspect: 'wide',
  },
  'c4-student-stay': {
    id: 'retouch-c4-student-stay',
    src: '/images/clients-retouched/c4-student-stay.webp',
    width: 960,
    height: 890,
    alt: 'Archival photograph of students walking up to C4 Student Stay in Windhoek',
    caption: 'Windhoek residence exterior plate',
    palette: ['#C88A38', '#1C3F3A', '#5E4B3C'],
    masonryAspect: 'square',
  },
  'kalinasho': {
    id: 'retouch-kalinasho',
    src: '/images/clients-retouched/kalinasho.webp',
    width: 960,
    height: 887,
    alt: 'Archival studio visual plate for Kalinasho Trading Enterprises',
    caption: 'Wholesale supply visual plate',
    palette: ['#28563A', '#C8A670', '#1E2124'],
    masonryAspect: 'square',
  },
  'mendozer': {
    id: 'retouch-mendozer',
    src: '/images/clients-retouched/mendozer.webp',
    width: 960,
    height: 540,
    alt: 'Archival studio visual plate for Mendozer Investments',
    caption: 'Telecoms infrastructure visual plate',
    palette: ['#1E2124', '#567F9E', '#A8A8A8'],
    masonryAspect: 'wide',
  },
  'hola-credit': {
    id: 'retouch-hola-credit',
    src: '/images/clients-retouched/hola-credit.webp',
    width: 960,
    height: 480,
    alt: 'Archival studio brand visual for Hola Credit digital credit platform',
    caption: 'Digital credit brand plate',
    palette: ['#1A7D7D', '#EFE2C6', '#1E2124'],
    masonryAspect: 'wide',
  },
  'bks-contractors': {
    id: 'retouch-bks-contractors',
    src: '/images/clients-retouched/bks-contractors.webp',
    width: 960,
    height: 640,
    alt: 'Archival studio project photograph for BKS Contractors',
    caption: 'BKS Contractors build plate',
    palette: ['#636363', '#B58958', '#1E2124'],
    masonryAspect: 'medium',
  },
  'cluster-leaf-safaris': {
    id: 'retouch-cluster-leaf-safaris',
    src: '/images/clients-retouched/cluster-leaf-safaris.webp',
    width: 960,
    height: 540,
    alt: 'Archival studio safari photograph for Cluster Leaf Safaris',
    caption: 'Cluster Leaf Safaris visual plate',
    palette: ['#4F6A4A', '#C49A64', '#1E2124'],
    masonryAspect: 'wide',
  },
  'crescendo-namibia': {
    id: 'retouch-crescendo-namibia',
    src: '/images/clients-retouched/crescendo-namibia.webp',
    width: 960,
    height: 960,
    alt: 'Archival studio visual plate for Crescendo Namibia musical instruments store',
    caption: 'Crescendo Namibia retail plate',
    palette: ['#1E2124', '#8B6B4D', '#D6D2CA'],
    masonryAspect: 'square',
  },
  'dieselman-nam': {
    id: 'retouch-dieselman-nam',
    src: '/images/clients-retouched/dieselman-nam.webp',
    width: 960,
    height: 540,
    alt: 'Archival studio workshop photograph for Dieselman Nam',
    caption: 'Dieselman Nam fleet plate',
    palette: ['#1E2124', '#5A6D7E', '#C47D3B'],
    masonryAspect: 'wide',
  },
  'enchanted-artistry': {
    id: 'retouch-enchanted-artistry',
    src: '/images/clients-retouched/enchanted-artistry.webp',
    width: 960,
    height: 480,
    alt: 'Archival studio brand photograph for Enchanted Artistry CC',
    caption: 'Enchanted Artistry editorial plate',
    palette: ['#B59684', '#1E2124', '#E5DDD5'],
    masonryAspect: 'wide',
  },
  'gifted-with-purpose': {
    id: 'retouch-gifted-with-purpose',
    src: '/images/clients-retouched/gifted-with-purpose.webp',
    width: 640,
    height: 960,
    alt: 'Archival studio product photograph for Gifted With Purpose',
    caption: 'Gifted With Purpose product plate',
    palette: ['#1E2124', '#A68874', '#E8E4DF'],
    masonryAspect: 'tall',
  },
  'liger-tours': {
    id: 'retouch-liger-tours',
    src: '/images/clients-retouched/liger-tours.webp',
    width: 960,
    height: 640,
    alt: 'Archival studio overland tour photograph for Liger Tours Namibia',
    caption: 'Liger Tours expedition plate',
    palette: ['#9A7A50', '#4A5B4E', '#1E2124'],
    masonryAspect: 'medium',
  },
  'lr-clearing': {
    id: 'retouch-lr-clearing',
    src: '/images/clients-retouched/lr-clearing.webp',
    width: 960,
    height: 717,
    alt: 'Archival studio logistics photograph for L&R Clearing Agency CC',
    caption: 'Freight and customs plate',
    palette: ['#32546E', '#A89F92', '#1E2124'],
    masonryAspect: 'medium',
  },
  'mi-way': {
    id: 'retouch-mi-way',
    src: '/images/clients-retouched/mi-way.webp',
    width: 960,
    height: 717,
    alt: 'Archival studio brand visual for MI-WAY by Malu Investment',
    caption: 'MI-WAY mobility plate',
    palette: ['#1E2124', '#4A6E82', '#C2B9AE'],
    masonryAspect: 'medium',
  },
  'mm-engineering': {
    id: 'retouch-mm-engineering',
    src: '/images/clients-retouched/mm-engineering.webp',
    width: 960,
    height: 640,
    alt: 'Archival studio engineering photograph for M&M Engineering',
    caption: 'M&M Engineering project plate',
    palette: ['#3D4952', '#B58958', '#1E2124'],
    masonryAspect: 'medium',
  },
  'nalago-skincare': {
    id: 'retouch-nalago-skincare',
    src: '/images/clients-retouched/nalago-skincare.webp',
    width: 960,
    height: 945,
    alt: 'Archival studio product photograph for Nalago Skincare',
    caption: 'Nalago Skincare commerce plate',
    palette: ['#B59676', '#566452', '#EFEAE2'],
    masonryAspect: 'square',
  },
  'namproff-group': {
    id: 'retouch-namproff-group',
    src: '/images/clients-retouched/namproff-group.webp',
    width: 960,
    height: 720,
    alt: 'Archival studio visual plate for NAMproff Group',
    caption: 'NAMproff Group enterprise plate',
    palette: ['#1E2124', '#636363', '#D4CCC0'],
    masonryAspect: 'medium',
  },
  'oom-carlos-investments': {
    id: 'retouch-oom-carlos-investments',
    src: '/images/clients-retouched/oom-carlos-investments.webp',
    width: 960,
    height: 445,
    alt: "Archival studio visual plate for Oom Carlo's Investments CC",
    caption: "Oom Carlo's Investments plate",
    palette: ['#2D3842', '#A68868', '#E5E5E5'],
    masonryAspect: 'wide',
  },
  'proavia-travel': {
    id: 'retouch-proavia-travel',
    src: '/images/clients-retouched/proavia-travel.webp',
    width: 960,
    height: 640,
    alt: 'Archival studio travel photograph for ProAvia Travel and Tours',
    caption: 'ProAvia Travel visual plate',
    palette: ['#32546E', '#C49556', '#1E2124'],
    masonryAspect: 'medium',
  },
  'revive-auto-works': {
    id: 'retouch-revive-auto-works',
    src: '/images/clients-retouched/revive-auto-works.webp',
    width: 960,
    height: 641,
    alt: 'Archival studio workshop photograph for Revive Auto Works',
    caption: 'Revive Auto Works workshop plate',
    palette: ['#1E2124', '#7C3E2A', '#9B9B9B'],
    masonryAspect: 'medium',
  },
  'voye-arts': {
    id: 'retouch-voye-arts',
    src: '/images/clients-retouched/voye-arts.webp',
    width: 960,
    height: 773,
    alt: 'Archival studio print and stationery photograph for Voye Arts and Designs',
    caption: 'Voye Arts print studio plate',
    palette: ['#B5967C', '#1E2124', '#E8E2D8'],
    masonryAspect: 'medium',
  },
  'wildpath-adventures': {
    id: 'retouch-wildpath-adventures',
    src: '/images/clients-retouched/wildpath-adventures.webp',
    width: 960,
    height: 720,
    alt: 'Archival studio safari photograph for Wildpath Adventures',
    caption: 'Wildpath Adventures overland plate',
    palette: ['#8C6E48', '#3F4F42', '#1E2124'],
    masonryAspect: 'medium',
  },
};

const EXTRA_CLIENT_PLATE_KEY: Record<string, keyof typeof EDITORIAL_PLATES> = {
  'dr-hange': 'aiMindBlueprint',
  'emerald-spa': 'filmBlueClouds',
};

const FALLBACK_KEYS: Array<keyof typeof EDITORIAL_PLATES> = [
  'namibiaHorizon',
  'desertLodge',
  'skeletonCoast',
  'filmDunesBands',
  'oryxPlate',
  'studioNaming',
  'filmBlueClouds',
  'intelligenceCompute',
  'filmMeridianDunes',
  'oryxShowreel',
  'aiMindBlueprint',
  'namibianArchitectureStaff',
];

export function getEditorialPlateForSlug(slug: string, sector = ''): EditorialPlate {
  const retouched = RETOUCHED_CLIENT_PLATES[slug];
  if (retouched) {
    return retouched;
  }

  const mappedKey = EXTRA_CLIENT_PLATE_KEY[slug];
  if (mappedKey) {
    return EDITORIAL_PLATES[mappedKey];
  }

  const s = sector.toLowerCase();
  if (/safari|tour|travel|adventure/.test(s)) return EDITORIAL_PLATES.namibiaHorizon;
  if (/hospitality|lodge|guesthouse|dining|spa|wellness/.test(s)) return EDITORIAL_PLATES.desertLodge;
  if (/water|cloud|health|medical|dental|surgery/.test(s)) return EDITORIAL_PLATES.filmBlueClouds;
  if (/fintech|ai|tech|software/.test(s)) return EDITORIAL_PLATES.aiMindBlueprint;
  if (/engineering|telecom|construction|logistics|auto|fleet/.test(s)) return EDITORIAL_PLATES.filmDunesBands;
  if (/education|research/.test(s)) return EDITORIAL_PLATES.oryxPlate;

  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return EDITORIAL_PLATES[FALLBACK_KEYS[hash % FALLBACK_KEYS.length]];
}

export function getSecondaryEditorialPlate(slug: string): EditorialPlate {
  const primary = getEditorialPlateForSlug(slug);
  const idx = FALLBACK_KEYS.findIndex((key) => EDITORIAL_PLATES[key].id === primary.id);
  const nextKey = FALLBACK_KEYS[(Math.max(0, idx) + 4) % FALLBACK_KEYS.length];
  return EDITORIAL_PLATES[nextKey];
}

export function getMasonryAspectClass(slug: string, index: number): string {
  const retouched = RETOUCHED_CLIENT_PLATES[slug];
  if (slug === 'truly-tours-namibia') {
    return 'aspect-[4/5]';
  }
  if (retouched) {
    if (retouched.masonryAspect === 'tall') return 'aspect-[3/4]';
    if (retouched.masonryAspect === 'square') return 'aspect-square';
    if (retouched.masonryAspect === 'wide') return 'aspect-[16/10]';
    return 'aspect-[4/3]';
  }
  const pattern = [
    'aspect-[4/3]',
    'aspect-[4/5]',
    'aspect-[16/10]',
    'aspect-square',
    'aspect-[4/3]',
    'aspect-[4/5]',
  ];
  return pattern[index % pattern.length];
}
