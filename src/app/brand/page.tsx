import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import {
  DESIGN_TOKENS,
  JOINT_VENTURE_PARTNERS,
  TANGISON_CONTACT,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Brand System | The Tangison Studio',
  description:
    'Strict monochrome design tokens (Ink, White, Surface, Border, Muted) and Radley serif display typography paired with Plus Jakarta Sans for The Tangison Studio.',
  path: '/brand',
});

const SWATCHES = [
  {
    name: 'Ink',
    token: '--color-ink',
    hex: DESIGN_TOKENS.ink,
    contrastNote: '16.0:1 on White (AAA)',
    textDark: false,
    border: false,
  },
  {
    name: 'White',
    token: '--color-white',
    hex: DESIGN_TOKENS.white,
    contrastNote: 'Main light canvas',
    textDark: true,
    border: true,
  },
  {
    name: 'Surface',
    token: '--color-surface',
    hex: DESIGN_TOKENS.surface,
    contrastNote: 'Panels & secondary buttons',
    textDark: true,
    border: true,
  },
  {
    name: 'Surface Soft',
    token: '--color-surface-soft',
    hex: DESIGN_TOKENS.surfaceSoft,
    contrastNote: 'Quiet editorial cards',
    textDark: true,
    border: true,
  },
  {
    name: 'Border',
    token: '--color-border',
    hex: DESIGN_TOKENS.border,
    contrastNote: 'Hairline dividers',
    textDark: true,
    border: false,
  },
  {
    name: 'Muted',
    token: '--color-muted',
    hex: DESIGN_TOKENS.muted,
    contrastNote: '6.0:1 on White (AA)',
    textDark: false,
    border: false,
  },
  {
    name: 'Muted on Ink',
    token: '--color-muted-on-ink',
    hex: DESIGN_TOKENS.mutedOnInk,
    contrastNote: '5.6:1 on Ink (AA)',
    textDark: true,
    border: false,
  },
];

export default function BrandPage() {
  return (
    <section className="bg-white text-ink pt-28 pb-20 sm:pt-32 sm:pb-24 md:pt-40 px-5 sm:px-8 md:px-12 min-h-[80vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/brand',
            name: 'Brand System | The Tangison Studio',
            description:
              'Monochrome design tokens and Radley serif display typography paired with Plus Jakarta Sans for The Tangison Studio.',
            includeBreadcrumb: true,
            dateModified: '2026-12-25',
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Brand System', path: '/brand' },
          ]),
        ])}
      />

      <div className="max-w-[1160px] mx-auto space-y-12">
        <div>
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted flex items-center gap-2">
            <Link href="/" className="hover:text-ink underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-ink font-medium">
              Brand System
            </span>
          </nav>

          <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted">
            Design tokens &amp; typography
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.04] tracking-[-0.025em] font-normal mt-2">
            Brand System
          </h1>
          <p className="text-base font-light text-muted mt-3 max-w-2xl">
            Strict monochrome tokens documented in <code className="font-mono text-ink">DESIGN.md</code>. Colour lives inside imagery only.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SWATCHES.map((swatch) => (
            <div
              key={swatch.token}
              className={`p-5 ${swatch.border ? 'border border-border' : ''}`}
              style={{
                backgroundColor: swatch.hex,
                color: swatch.textDark ? DESIGN_TOKENS.ink : DESIGN_TOKENS.white,
              }}
            >
              <p className="text-sm font-medium">{swatch.name}</p>
              <p className="text-xs font-mono mt-1">{swatch.token}</p>
              <p className="text-xs font-mono">{swatch.hex}</p>
              <p className="text-xs mt-4">{swatch.contrastNote}</p>
            </div>
          ))}
        </div>

        <div className="p-8 sm:p-12 bg-ink text-white">
          <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted-on-ink">
            Type &amp; Motion
          </p>
          <p className="font-editorial text-[clamp(28px,5vw,64px)] leading-[1.02] tracking-[-0.025em] font-normal mt-3">
            Brand systems that ship.
          </p>
          <p className="text-sm font-light text-muted-on-ink mt-4 max-w-xl leading-relaxed">
            Display headings resolve through <code className="text-white">Radley</code> (weight 400), body prose uses <code className="text-white">Plus Jakarta Sans</code> (300–500), and data uses <code className="text-white">JetBrains Mono</code>. All transitions use <code className="text-white">cubic-bezier(0.19, 1, 0.22, 1)</code>.
          </p>
        </div>

        <div className="p-6 sm:p-8 bg-surface-soft border border-border space-y-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted">
              Parent &amp; partner entities
            </p>
            <p className="text-sm font-light text-muted mt-2 leading-relaxed">
              Commercial practice of{' '}
              <a
                href={JOINT_VENTURE_PARTNERS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-ink font-normal"
              >
                {TANGISON_CONTACT.parentName}
              </a>{' '}
              (CC/2026/10147), collaborating on applied training with{' '}
              <a
                href={JOINT_VENTURE_PARTNERS[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-ink font-normal"
              >
                {TANGISON_CONTACT.oryxName}
              </a>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {JOINT_VENTURE_PARTNERS.map((partner) => (
              <a
                key={partner.id}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between p-4 bg-white border border-border hover:border-ink transition-colors"
              >
                <div className="h-11 flex items-center">
                  <Image
                    src={partner.logoUrl}
                    alt={`${partner.name} logo`}
                    width={partner.logoWidth}
                    height={partner.logoHeight}
                    className="h-9 w-auto max-w-[180px] object-contain"
                  />
                </div>
                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink truncate">{partner.name}</p>
                    <p className="text-xs font-light text-muted truncate">{partner.role}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-ink shrink-0">
                    <span>{partner.displayUrl}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 bg-white border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted">
              Social campaign assets
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-normal leading-tight text-ink">
              Social Media Kit
            </h2>
            <p className="text-sm font-light text-muted leading-relaxed">
              Interactive 1:1, 4:5 carousel, and 16:9 card builder using archival studio collage plates with PNG export.
            </p>
          </div>
          <Link
            href="/brand/social"
            className="collins-btn min-h-[44px] px-6 rounded-full bg-ink text-white text-sm font-medium inline-flex items-center justify-center whitespace-nowrap shrink-0"
          >
            Open social kit
          </Link>
        </div>
      </div>
    </section>
  );
}
