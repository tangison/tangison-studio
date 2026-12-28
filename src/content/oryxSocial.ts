export interface OryxPoster {
  id: string;
  index: string;
  title: string;
  style: string;
  palette: string;
  src: string;
  alt: string;
  caption: string;
}

export const ORYX_EDITORIAL_SHEET_SRC = '/social/oryx/oryx-editorial-sheet.jpg';

export const ORYX_EDITORIAL_POSTERS: OryxPoster[] = [
  {
    id: 'oryx-01-spotlight',
    index: '01',
    title: 'Owner\'s Desk spotlight',
    style: 'Crimson portrait frame',
    palette: 'Crimson and ivory, #71111F and #FFF8EE',
    src: '/social/oryx/oryx-01-spotlight.jpg',
    alt: 'Deep crimson Oryx Institute poster framing a circular monochrome portrait with the line Written records for real decisions.',
    caption: `Owner's Desk advisory gives business owners written records for real decisions. Each engagement sets the scope, sources, and fee before work begins.

Read the practice note at oryxinstitute.org/practice.`,
  },
  {
    id: 'oryx-02-research-sage',
    index: '02',
    title: 'Research spotlight',
    style: 'Sage data quote',
    palette: 'Soft sage and crimson, #A2C7C2 and #71111F',
    src: '/social/oryx/oryx-02-research-sage.jpg',
    alt: 'Sage green Oryx Institute poster quoting Namibia\'s 2025 youth unemployment rate of 38.05 percent from the ILO.',
    caption: `Research Note 02: Namibia's youth unemployment rate stood at 38.05 percent in 2025, according to the ILO. Read the source figures and method at oryxinstitute.org/research.`,
  },
  {
    id: 'oryx-03-crimson-notes',
    index: '03',
    title: 'Oryx Open Research',
    style: 'Crimson typographic band',
    palette: 'Deep crimson and white, #71111F and #FFFFFF',
    src: '/social/oryx/oryx-03-crimson-notes.jpg',
    alt: 'Crimson Oryx Institute poster with bold white display type reading Oryx Open Research.',
    caption: `Four public research notes on Namibian labour, training levies, and buyer demand are open to read without a login. Every source is named.

Read them at oryxinstitute.org/research.`,
  },
  {
    id: 'oryx-04-sossusvlei',
    index: '04',
    title: 'Sossusvlei dune crest',
    style: 'Full-bleed desert poster',
    palette: 'Twilight blue and dune sienna, #163E68 and #7F331E',
    src: '/social/oryx/oryx-04-sossusvlei.jpg',
    alt: 'Blue sky and Namib dune crest with an oryx and the headline Primary research before capital.',
    caption: `Primary research before capital. Grounded field evidence, named sources, and plain records guide decisions before money moves.

Read the open notes at oryxinstitute.org/research.`,
  },
  {
    id: 'oryx-05-fieldwork',
    index: '05',
    title: 'Fieldwork measurement',
    style: 'Parchment editorial poster',
    palette: 'Warm parchment and crimson, #F5F0E6 and #71111F',
    src: '/social/oryx/oryx-05-fieldwork.jpg',
    alt: 'Warm parchment Oryx Institute poster with crimson serif type above a photograph of fieldwork measurement.',
    caption: `Read Notes 1 to 4 on Namibian labour, training levies, and buyer demand. All four notes are public at oryxinstitute.org/research.`,
  },
  {
    id: 'oryx-06-desk',
    index: '06',
    title: 'Status in the open',
    style: 'Full-bleed desk photograph',
    palette: 'Warm stone and oxblood, #1E1C1A and #71111F',
    src: '/social/oryx/oryx-06-desk.jpg',
    alt: 'Sunlit travertine study desk with open notebook and the headline Status stated in the open.',
    caption: `Status stated in the open. Oryx Institute is working toward NTA training provider registration. Qualifications and NQF credits are published only after formal confirmation.

Read the current status at oryxinstitute.org/status.`,
  },
];
