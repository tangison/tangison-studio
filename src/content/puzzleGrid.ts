export interface PuzzleSpecRow {
  platform: string;
  format: string;
  dimensions: string;
  safeZone: string;
  seamRule: string;
}

export interface PuzzleTypeScaleRow {
  role: string;
  font: string;
  feedPx: string;
  thumbReadability: string;
}

export interface PuzzleTileSpec {
  id: string;
  tileNumber: number;
  uploadOrder: number;
  row: 1 | 2;
  col: 1 | 2 | 3;
  indexLabel: string;
  role: string;
  visualFocus: string;
  bridgeElements: string;
  headline: string;
  subcopy: string;
  microCaption: string;
  altText: string;
  igTileSrc: string;
  linkedinSlideSrc: string;
}

export interface PuzzleQaItem {
  id: string;
  area: string;
  check: string;
  passCriteria: string;
}

export const PUZZLE_MASTER_SPECS: PuzzleSpecRow[] = [
  {
    platform: 'Instagram master canvas',
    format: '3 by 2 seamless artboard',
    dimensions: '3240 by 2700 px',
    safeZone: '90 px inner margin per tile',
    seamRule: 'Only hairlines, crosshairs, connecting curves, and grey bands cross tile edges.',
  },
  {
    platform: 'Instagram individual tile',
    format: '4:5 portrait feed post, 6 tiles',
    dimensions: '1080 by 1350 px',
    safeZone: '900 by 1170 px core content box',
    seamRule: 'No headlines, logos, or key faces sit within 90 px of any outer edge.',
  },
  {
    platform: 'LinkedIn seamless carousel',
    format: 'Horizontal 6-slide PDF document',
    dimensions: '6480 by 1350 px cut into 6 slides at 1080 by 1350 px',
    safeZone: '88 px top and bottom, 84 px left and right',
    seamRule: 'One horizontal grid, curve line, and edge guide runs across slides 1 through 6.',
  },
  {
    platform: 'Facebook album, 1 plus 5',
    format: '1 wide cover image plus 5 supporting frames',
    dimensions: '1920 by 1080 px cover plus 5 frames at 1080 by 1350 px',
    safeZone: '100 px outer margin on the cover image',
    seamRule: 'Group all frames inside one album post instead of slicing across timeline posts.',
  },
  {
    platform: 'Google Business Profile',
    format: 'Single un-sliced 4:3 update image',
    dimensions: '1200 by 900 px',
    safeZone: '80 px outer margin',
    seamRule: 'Keep one complete headline and visual with zero seam cuts.',
  },
];

export const PUZZLE_TYPE_SCALE: PuzzleTypeScaleRow[] = [
  {
    role: 'Primary display headline',
    font: 'Radley 400',
    feedPx: '76 to 96 px',
    thumbReadability: 'Readable at a 120 px profile grid thumbnail.',
  },
  {
    role: 'Index or spec numeral',
    font: 'Plus Jakarta Sans 400 or JetBrains Mono',
    feedPx: '64 to 112 px',
    thumbReadability: 'High-contrast numeral that leaves room for the photograph.',
  },
  {
    role: 'Body or descriptor',
    font: 'Plus Jakarta Sans 300',
    feedPx: '24 to 28 px',
    thumbReadability: 'Readable in the home feed and capped at 22 words per tile.',
  },
  {
    role: 'Micro index or metadata',
    font: 'JetBrains Mono 400',
    feedPx: '16 to 18 px',
    thumbReadability: 'Used for registration marks and domain names.',
  },
];

export const PUZZLE_ASSETS = {
  igMaster: '/social/puzzle/ig-master-3240x2700.jpg',
  linkedinBanner: '/social/puzzle/linkedin-banner-6480x1350.jpg',
  linkedinPdf: '/social/puzzle/tangison-linkedin-carousel.pdf',
  fbCover: '/social/puzzle/fb-album-cover-1920x1080.jpg',
  gbpHero: '/social/puzzle/gbp-hero-1200x900.jpg',
  blueprintMd: 'social/puzzle/blueprint.md',
};

export const PUZZLE_TILES: PuzzleTileSpec[] = [
  {
    id: 'tile-1',
    tileNumber: 1,
    uploadOrder: 6,
    row: 1,
    col: 1,
    indexLabel: '01 / OVERVIEW',
    role: 'Brand statement and hook',
    visualFocus:
      'Radley display statement on pure #FFFFFF white with the Tangison wordmark lockup.',
    bridgeElements:
      'A horizontal hairline at y=160 and a curved line exit the right seam at y=880 into Tile 02. A vertical construction line drops into Tile 04.',
    headline: 'Systems built to outlast trends.',
    subcopy:
      'Web platforms, brand identities, and structured documents built in Windhoek, Namibia.',
    microCaption: `The Tangison Studio builds brand identities, fast websites, and structured digital systems for Namibian businesses.\n\nWe do not use locked templates. Clients receive source ownership at launch.\n\nExplore our work at studio.tangison.com.\n\n#TheTangisonStudio #Namibia #BrandSystems`,
    altText:
      'Tile 1 of 6. Minimal white editorial card with the Tangison Studio lockup, the headline Systems built to outlast trends, and fine grid lines that extend right and down.',
    igTileSrc: '/social/puzzle/ig-tile-1.jpg',
    linkedinSlideSrc: '/social/puzzle/linkedin-slide-1.jpg',
  },
  {
    id: 'tile-2',
    tileNumber: 2,
    uploadOrder: 5,
    row: 1,
    col: 2,
    indexLabel: '02 / IDENTITY',
    role: 'Client visual plate',
    visualFocus:
      'Full-width sharp-cut editorial plate for Truly Tours Namibia with client metadata below.',
    bridgeElements:
      'A curved line enters the left seam from Tile 01, crosses behind the upper margin, and exits right into Tile 03. Crosshair ticks align horizontally across Row 1.',
    headline: 'Truly Tours Namibia',
    subcopy:
      'Safari itinerary site and direct WhatsApp reservation dispatch for NTB operator TFA01521.',
    microCaption: `Truly Tours Namibia in Windhoek.\n\nTravelers who book Sossusvlei, Etosha, and Swakopmund tours need direct access to local Namibian guides.\n\nWe built a fast safari website with multi-day itineraries and direct WhatsApp booking dispatch.\n\nLive site: trulytoursnamibia.com\nCase study: studio.tangison.com/case-studies/truly-tours-namibia`,
    altText:
      'Tile 2 of 6. Editorial wildlife paper collage for Truly Tours Namibia set inside a white grid with hairline guides crossing into adjacent tiles.',
    igTileSrc: '/social/puzzle/ig-tile-2.jpg',
    linkedinSlideSrc: '/social/puzzle/linkedin-slide-2.jpg',
  },
  {
    id: 'tile-3',
    tileNumber: 3,
    uploadOrder: 4,
    row: 1,
    col: 3,
    indexLabel: '03 / INTERFACE',
    role: 'Hospitality interface frame',
    visualFocus:
      'Monochrome mobile-first dining interface frame with C4 Restaurant & Bar artwork.',
    bridgeElements:
      'A horizontal axis enters the left seam from Tile 02. A light grey #F3F3F3 band connects the lower edge into Tile 06 below.',
    headline: 'Clarity on every screen.',
    subcopy:
      'C4 Restaurant & Bar in Swakopmund has readable phone menus, confirmed hours, and direct table requests.',
    microCaption: `C4 Restaurant & Bar in Swakopmund.\n\nDiners should not have to search social feeds for confirmed hours or current grill menus.\n\nWe built a mobile-first menu site for local phone connections.\n\nLive site: c4restaurant.com\nCase study: studio.tangison.com/case-studies/c4-restaurant`,
    altText:
      'Tile 3 of 6. C4 Restaurant and Bar editorial halftone grill collage inside a monochrome layout with intersecting grid lines.',
    igTileSrc: '/social/puzzle/ig-tile-3.jpg',
    linkedinSlideSrc: '/social/puzzle/linkedin-slide-3.jpg',
  },
  {
    id: 'tile-4',
    tileNumber: 4,
    uploadOrder: 3,
    row: 2,
    col: 1,
    indexLabel: '04 / STANDARDS',
    role: 'Verified contrast and ownership specs',
    visualFocus:
      'Contrast specification block listing 16.0:1 AAA Ink on White contrast, WCAG 2.2 AA verification, and direct code handover.',
    bridgeElements:
      'A vertical grid line descends from Tile 01 above. A light grey #F3F3F3 band connects right into Tile 05.',
    headline: '16.0:1',
    subcopy:
      'Ink #1E2124 on White #FFFFFF contrast passes AAA. We verify WCAG 2.2 AA and hand over source code, DNS, and schema directly.',
    microCaption: `Brand rules matter only when they hold up in production.\n\nOur design system uses 16.0:1 AAA Ink on White contrast, Radley at weight 400, Plus Jakarta Sans light body copy, and JetBrains Mono for specs.\n\nInspect the tokens at studio.tangison.com/brand.`,
    altText:
      'Tile 4 of 6. Specification card that lists the 16.0 to 1 Ink on White contrast ratio, WCAG 2.2 AA verification, and direct source code ownership.',
    igTileSrc: '/social/puzzle/ig-tile-4.jpg',
    linkedinSlideSrc: '/social/puzzle/linkedin-slide-4.jpg',
  },
  {
    id: 'tile-5',
    tileNumber: 5,
    uploadOrder: 2,
    row: 2,
    col: 2,
    indexLabel: '05 / SYSTEMS',
    role: 'Hardware product study',
    visualFocus:
      'Smart H2O refill station collage set inside centered grid axes.',
    bridgeElements:
      'The top alignment crosshair meets Tile 02. A horizontal datum line bridges Tile 04 on the left and Tile 06 on the right.',
    headline: 'Smart H2O',
    subcopy:
      'Automated water refill specifications, a five-stage filtration overview, and retail host onboarding.',
    microCaption: `Smart H2O in Namibia.\n\nStore owners ask for filtration specs and floor-space requirements before they install a refill unit.\n\nWe placed the hardware overview and host onboarding flow on one scannable site.\n\nLive site: smarth2o.com.na\nCase study: studio.tangison.com/case-studies/smarth2o`,
    altText:
      'Tile 5 of 6. Smart H2O technical water refill station collage set on white paper with fine grid hairlines extending left, right, and upward.',
    igTileSrc: '/social/puzzle/ig-tile-5.jpg',
    linkedinSlideSrc: '/social/puzzle/linkedin-slide-5.jpg',
  },
  {
    id: 'tile-6',
    tileNumber: 6,
    uploadOrder: 1,
    row: 2,
    col: 3,
    indexLabel: '06 / CONTACT',
    role: 'Direct call to action',
    visualFocus:
      'Full #1E2124 Ink closing plate at the bottom right of the 3 by 2 grid and final LinkedIn slide.',
    bridgeElements:
      'A hairline datum line meets Tile 05 on the left. White crosshair marks align with Row 1 above.',
    headline: 'Start a focused brief.',
    subcopy:
      'Tangison Technologies CC, registration CC/2026/10147, in Windhoek, Namibia. Scope a website, brand identity, or document system.',
    microCaption: `Need to build or refresh a brand system, website, or client document set?\n\nStart a scoped project brief or reach us on WhatsApp at studio.tangison.com/contact.\n\nWindhoek West, Namibia. Email contact@tangison.com.`,
    altText:
      'Tile 6 of 6. Charcoal Ink closing card reading Start a focused brief, with the white Tangison Studio lockup, Windhoek Namibia, and studio.tangison.com.',
    igTileSrc: '/social/puzzle/ig-tile-6.jpg',
    linkedinSlideSrc: '/social/puzzle/linkedin-slide-6.jpg',
  },
];

export const PUZZLE_PLATFORM_COPY = {
  instagram: {
    schedule:
      'Publish in reverse reading order within 5 to 10 minutes so the 3 by 2 poster locks cleanly. Post Tile 6 bottom right, then Tile 5, Tile 4, Tile 3, Tile 2, and Tile 1 top left.',
    gridProtection:
      'Publish future Instagram posts in groups of three so each row stays aligned across the three-column grid.',
  },
  linkedin: {
    hook: 'Agency brand reveals often break on mobile screens. We build identity systems directly as production code.',
    caption: `A brand system works only when it renders clearly on a 390 px phone screen.

Swipe through six plates from The Tangison Studio in Windhoek. They cover our monochrome design tokens at 16.0:1 Ink on White contrast, client sites including Truly Tours Namibia, C4 Restaurant & Bar, and Smart H2O, and direct repository and DNS handover at launch.

Inspect the design tokens at studio.tangison.com/brand or read client work at studio.tangison.com/case-studies.

#BrandSystems #WebDesign #DesignEngineering #Namibia`,
  },
  facebook: {
    instructions:
      'Create one Facebook album post using the 1 plus 5 layout. Set fb-album-cover-1920x1080.jpg as the cover image, then attach Tiles 2 through 6 in the same post. Do not publish the six sliced tiles separately on the timeline.',
    caption: `Built in Windhoek for mobile speed and daylight readability.

The Tangison Studio is the commercial practice of Tangison Technologies CC, registration CC/2026/10147. We design brand identities, structured documents, and production websites across Namibia, including Truly Tours Namibia, C4 Restaurant & Bar, and Smart H2O.

Read live case studies and start a project brief at studio.tangison.com/contact.`,
  },
  gbp: {
    buttonType: 'Learn more linking to https://studio.tangison.com/case-studies',
    updateText:
      'The Tangison Studio in Windhoek West designs and builds fast, mobile-first websites, brand identity systems, and structured business documents for organizations across Namibia. We do not lock clients into templates. Every engagement under Tangison Technologies CC, registration CC/2026/10147, ends with direct source code, domain, and deployment handover. Explore selected Namibian projects, including Truly Tours Namibia, C4 Restaurant & Bar, and Smart H2O, and review our public monochrome design standards online. Visit studio.tangison.com/case-studies to view live client work or send a scoped project brief for your next website, brand refresh, or document design project.',
  },
};

export const PUZZLE_QA_CHECKLIST: PuzzleQaItem[] = [
  {
    id: 'qa-1',
    area: 'Thumbnail legibility',
    check: 'Shrink all 6 Instagram tiles to 120 px width.',
    passCriteria: 'Every primary headline, numeral, and focal photograph reads clearly without zooming.',
  },
  {
    id: 'qa-2',
    area: 'Safe zones',
    check: 'Toggle the 90 px inner safe-zone overlay.',
    passCriteria: 'No letters, logos, or faces touch the dashed boundary on any tile.',
  },
  {
    id: 'qa-3',
    area: 'Seam alignment',
    check: 'Inspect the 3240 by 2700 master canvas and the 6480 by 1350 LinkedIn banner.',
    passCriteria: 'Hairlines, crosshairs, and curved lines align to the exact pixel across every seam.',
  },
  {
    id: 'qa-4',
    area: 'Standalone feed value',
    check: 'View each tile alone in a phone frame.',
    passCriteria: 'No tile reads as a broken fragment or a cut-off word in the home feed.',
  },
  {
    id: 'qa-5',
    area: 'Aspect ratios',
    check: 'Verify 4:5 at 1080 by 1350, 16:9 at 1920 by 1080, and 4:3 at 1200 by 900.',
    passCriteria: 'No distortion or unintended cropping appears on Instagram, LinkedIn PDF, Facebook, or Google Business Profile.',
  },
  {
    id: 'qa-6',
    area: 'Upload order',
    check: 'Confirm the Instagram queue sequence.',
    passCriteria: 'Queue posts strictly from 6 down to 1 so Tile 1 sits top left.',
  },
];
