export type PuzzlePlatform = 'instagram' | 'linkedin' | 'facebook' | 'gbp';
export type PuzzleTheme = 'paper' | 'ink';
export type PuzzleViewMode = 'grid' | 'strip';

export interface PuzzleTileSpec {
  /** Reading order position 1..6 (top-left to bottom-right) */
  position: 1 | 2 | 3 | 4 | 5 | 6;
  /** Row index 0..1 on Instagram 3x2 grid */
  row: 0 | 1;
  /** Column index 0..2 on Instagram 3x2 grid */
  col: 0 | 1 | 2;
  /** Instagram reverse upload step (post 6 first, post 1 last) */
  uploadStep: 1 | 2 | 3 | 4 | 5 | 6;
  role: string;
  label: string;
  headline: string;
  caption: string;
}

export interface PuzzlePlatformSpec {
  id: PuzzlePlatform;
  platform: string;
  dimensions: string;
  layout: string;
  guidance: string;
}

export const PUZZLE_CANVAS = {
  tileWidth: 1080,
  tileHeight: 1350,
  columns: 3,
  rows: 2,
  gridWidth: 3240,
  gridHeight: 2700,
  stripWidth: 6480,
  stripHeight: 1350,
  safeMargin: 84,
} as const;

export const PUZZLE_THEMES: Record<
  PuzzleTheme,
  {
    label: string;
    bg: string;
    tileBg: string;
    fg: string;
    muted: string;
    gridLine: string;
    border: string;
    accent: string;
    deviceStroke: string;
    cardBg: string;
  }
> = {
  paper: {
    label: 'Editorial Paper',
    bg: '#F3F3F1',
    tileBg: '#F8F8F7',
    fg: '#140700',
    muted: '#5E5855',
    gridLine: '#DFDFD9',
    border: '#D0D0C8',
    accent: '#0F766E',
    deviceStroke: '#1E2124',
    cardBg: '#EFEFEA',
  },
  ink: {
    label: 'Studio Ink',
    bg: '#141618',
    tileBg: '#1E2124',
    fg: '#F8F8F7',
    muted: '#B4B7BC',
    gridLine: '#2C3035',
    border: '#383D43',
    accent: '#5EEAD4',
    deviceStroke: '#E5E7EB',
    cardBg: '#25292E',
  },
};

export const PUZZLE_TILES: PuzzleTileSpec[] = [
  {
    position: 1,
    row: 0,
    col: 0,
    uploadStep: 6,
    role: 'Statement',
    label: 'Hook',
    headline: 'Rethinking the system',
    caption: 'Brand identity, web software, and search structure designed as one working file in Windhoek.',
  },
  {
    position: 2,
    row: 0,
    col: 1,
    uploadStep: 5,
    role: 'Mobile frame',
    label: 'Core visual',
    headline: 'Built for real screens',
    caption: 'Tested on 390px phones and slower regional networks before launch day.',
  },
  {
    position: 3,
    row: 0,
    col: 2,
    uploadStep: 4,
    role: 'Interface',
    label: 'Architecture',
    headline: 'Seamless structure',
    caption: 'From landing page to booking flow and WhatsApp handoff with zero clutter.',
  },
  {
    position: 4,
    row: 1,
    col: 0,
    uploadStep: 3,
    role: 'Process',
    label: 'Detail',
    headline: 'Typography and grid',
    caption: 'Regular weight editorial serif paired with clean sans copy and verified contrast.',
  },
  {
    position: 5,
    row: 1,
    col: 1,
    uploadStep: 2,
    role: 'Archive proof',
    label: 'Scope',
    headline: '29 live sites',
    caption: 'Client websites, booking hubs, and identity systems maintained across Namibia.',
  },
  {
    position: 6,
    row: 1,
    col: 2,
    uploadStep: 1,
    role: 'Action',
    label: 'Outcome',
    headline: 'Building what lasts.',
    caption: 'Full repository and domain handover. Explore the archive at studio.tangison.com.',
  },
];

export const PUZZLE_PLATFORM_SPECS: PuzzlePlatformSpec[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    dimensions: '3240 × 2700 px',
    layout: '3 columns × 2 rows (six 1080 × 1350 tiles)',
    guidance: 'Post in reverse reading order: tile 6 first, then 5, 4, 3, 2, and tile 1 last so the profile grid reads left to right.',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    dimensions: '6480 × 1350 px',
    layout: '6-slide horizontal seamless PDF carousel',
    guidance: 'Do not slice into 6 separate posts. Export as a continuous horizontal document post so elements bridge cleanly while swiping.',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    dimensions: '1+5 album layout',
    layout: 'Wide overview cover plus 5 portrait frames',
    guidance: 'Publish as a single album or grouped post using the full overview first so Facebook builds a balanced collage instead of random crops.',
  },
  {
    id: 'gbp',
    platform: 'Google Business Profile',
    dimensions: 'Single overview PNG',
    layout: 'Un-sliced hero canvas (no split tiles)',
    guidance: 'Never upload split puzzle fragments to GBP. Use the single full board or one clean mockup with a short update and Learn more link.',
  },
];

export const PUZZLE_ASSETS = {
  mobileCapture: '/work/truly-tours-namibia/mobile-full.webp',
  desktopCapture: '/work/oryx-institute/full.webp',
  secondaryCapture: '/work/kalinasho/full.webp',
} as const;

export function getReverseUploadOrder(tiles: PuzzleTileSpec[]): PuzzleTileSpec[] {
  return [...tiles].sort((a, b) => a.uploadStep - b.uploadStep);
}
