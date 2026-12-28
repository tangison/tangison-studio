export interface EditorialWallPoster {
  id: string;
  index: string;
  title: string;
  style: string;
  palette: string;
  src: string;
  alt: string;
  caption: string;
}

export const EDITORIAL_WALL_SHEET_SRC = '/social/wall/editorial-wall-sheet.jpg';

export const EDITORIAL_WALL_POSTERS: EditorialWallPoster[] = [
  {
    id: 'wall-01',
    index: '01',
    title: 'Windhoek practice',
    style: 'High-contrast monochrome portrait',
    palette: 'Silver gelatin, #0F1012 and #FFFFFF',
    src: '/social/wall/wall-01.jpg',
    alt: 'Black-and-white editorial portrait poster with the headline Windhoek Practice.',
    caption: `Windhoek practice.\n\nTangison Technologies CC builds identity systems, production websites, and structured documents under registration CC/2026/10147.\n\nstudio.tangison.com`,
  },
  {
    id: 'wall-02',
    index: '02',
    title: 'F.O.R.M. monograph',
    style: 'Printed book flatlay',
    palette: 'Paper grey, #DFE1E3 and #F5F4F0',
    src: '/social/wall/wall-02.jpg',
    alt: 'Hardcover monograph cover flatlay titled F.O.R.M. with a desert lodge plate.',
    caption: `Issue 01. Architecture and Identity in Arid Ground.\n\nWe design every identity system to stay clear on both screens and printed stock.\n\nstudio.tangison.com/brand`,
  },
  {
    id: 'wall-03',
    index: '03',
    title: 'Tangison civic seal',
    style: 'Circular emblem poster',
    palette: 'Midnight navy and gold, #0A213F and #F2D100',
    src: '/social/wall/wall-03.jpg',
    alt: 'Circular acid-yellow emblem on deep navy with the Tangison calligraphic mark in the center.',
    caption: `The Tangison Studio in Windhoek, Namibia.\n\nThe studio is the commercial practice of Tangison Technologies CC, registration CC/2026/10147. We transfer source ownership to the client at launch.\n\nstudio.tangison.com`,
  },
  {
    id: 'wall-04',
    index: '04',
    title: 'Namib by design',
    style: 'Electric cobalt cutout collage',
    palette: 'Cobalt and halftone, #082CFF and #FFFFFF',
    src: '/social/wall/wall-04.jpg',
    alt: 'Cobalt blue graphic poster with high-contrast black-and-white Namibian cutouts and the headline Namib by Design.',
    caption: `Namib by design. Identity, web, and print.\n\nEach layout draws from Namibian photography, client projects, and high-contrast editorial type.\n\nstudio.tangison.com/case-studies`,
  },
  {
    id: 'wall-05',
    index: '05',
    title: 'Form, Radley specimen',
    style: 'Single-word type specimen',
    palette: 'Gallery grey and vermilion, #E2E4E6 and #E84E00',
    src: '/social/wall/wall-05.jpg',
    alt: 'Minimal grey poster with the serif word Form and vermilion curved lines around it.',
    caption: `A serif built for daylight.\n\nRadley at weight 400 sits at a 16.0:1 AAA contrast ratio on white across every headline.\n\nstudio.tangison.com/brand`,
  },
  {
    id: 'wall-06',
    index: '06',
    title: 'Client stationery stack',
    style: 'Fanned letterhead flatlay',
    palette: 'Archival pastels, #D4D3DC',
    src: '/social/wall/wall-06.jpg',
    alt: 'Five fanned printed client stationery cards for Kalinasho, Smart H2O, Oryx Institute, C4 Restaurant, and Truly Tours Namibia.',
    caption: `Selected Namibian clients on paper: Kalinasho, Smart H2O, Oryx Institute, C4 Restaurant & Bar, and Truly Tours Namibia.\n\nRead the live sites at studio.tangison.com/case-studies.`,
  },
  {
    id: 'wall-07',
    index: '07',
    title: 'Craft and code',
    style: 'Full-bleed architectural collage',
    palette: 'Archival ochre and cobalt',
    src: '/social/wall/wall-07.jpg',
    alt: 'Full-bleed collage of Namibian engineers and architectural arches with the title Craft and Code.',
    caption: `Craft and code in Windhoek.\n\nDesigners and engineers work in the same repository so typography stays intact in production.\n\nstudio.tangison.com/about`,
  },
  {
    id: 'wall-08',
    index: '08',
    title: 'Studio 2026',
    style: 'Obsidian wide-tracked type poster',
    palette: 'Obsidian charcoal, #0C0D0F and #FFFFFF',
    src: '/social/wall/wall-08.jpg',
    alt: 'Black poster with wide-tracked white letters spelling STUDIO, the white Tangison wordmark, and the year 2026.',
    caption: `The Tangison Studio, 2026.\n\nWe build identity systems, web software, and structured documents from Windhoek West, Namibia.\n\nstudio.tangison.com/contact`,
  },
  {
    id: 'wall-09',
    index: '09',
    title: '29 client builds',
    style: 'Signal red numeral poster',
    palette: 'Editorial red and cream, #DC1B20 and #F6F5F0',
    src: '/social/wall/wall-09.jpg',
    alt: 'Cream poster with a large red numeral 29 and the text Client Builds across Namibia and beyond.',
    caption: `The archive records 29 client builds across hospitality, safaris, engineering, water systems, retail, and education.\n\nOpen the archive at studio.tangison.com/case-studies.`,
  },
  {
    id: 'wall-10',
    index: '10',
    title: 'Built in motion',
    style: 'Full-bleed cyan portrait',
    palette: 'Deep petrol teal, #1A4B4E and #FFFFFF',
    src: '/social/wall/wall-10.jpg',
    alt: 'Cyan-teal motion portrait with the italic serif headline Built in motion.',
    caption: `Built in motion.\n\nWe work in weekly delivery sprints with written scope and direct ownership transfer at handover.\n\nstudio.tangison.com`,
  },
  {
    id: 'wall-11',
    index: '11',
    title: 'Oryx Institute data plate',
    style: 'Oxblood data chart',
    palette: 'Oxblood and ivory, #750014 and #FFFFFF',
    src: '/social/wall/wall-11.jpg',
    alt: 'Oxblood poster with a ring chart showing 38.05 percent youth unemployment in Namibia in 2025 alongside 45,000 target and 13,500 admitted trainee figures.',
    caption: `Oryx Institute is our applied research and training partner.

The website presents pre-registration status and research notes in plain language.

oryxinstitute.org`,
  },
  {
    id: 'wall-12',
    index: '12',
    title: 'Shipped without shortcuts',
    style: 'Multi-color arrow poster',
    palette: 'Gallery white and primary signals, #FFFFFF',
    src: '/social/wall/wall-12.jpg',
    alt: 'White poster with the headline Shipped Without Shortcuts surrounded by curved colored arrows.',
    caption: `Shipped without shortcuts.\n\nWe do not lock clients into templates or closed page builders. Each client receives the source repository at launch.\n\nSend a project brief at studio.tangison.com/contact.`,
  },
];
