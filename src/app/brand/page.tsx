import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { JsonLd } from '@/components/JsonLd';
import {
  DESIGN_TOKENS,
  JOINT_VENTURE_PARTNERS,
  JV_HOST,
  TANGISON_CONTACT,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Brand System & Joint Venture | The Tangison Studio',
  description:
    'Live WCAG AA design tokens (#0f766e Teal, #5e5855 Muted Ink), Radley serif display typography paired with Plus Jakarta Sans, and Tangison × Oryx JV guidelines.',
  path: '/brand',
});

const SWATCHES = [
  {
    name: 'Warm Paper',
    hex: DESIGN_TOKENS.warmPaper,
    contrastNote: 'Surface background',
    textDark: true,
    border: true,
  },
  {
    name: 'Espresso Ink',
    hex: DESIGN_TOKENS.espressoInk,
    contrastNote: '18.7:1 on Paper (AAA)',
    textDark: false,
    border: false,
  },
  {
    name: 'Studio Teal (AA)',
    hex: DESIGN_TOKENS.studioTeal,
    contrastNote: '5.15:1 on Paper · 5.4:1 white text (AA)',
    textDark: false,
    border: false,
  },
  {
    name: 'Muted Ink (AA)',
    hex: DESIGN_TOKENS.mutedInk,
    contrastNote: '6.58:1 on Paper (AA+)',
    textDark: false,
    border: false,
  },
  {
    name: 'Stone Rule',
    hex: DESIGN_TOKENS.stoneRule,
    contrastNote: 'Hairline dividers',
    textDark: true,
    border: false,
  },
];

export default function BrandPage() {
  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/brand',
            name: 'Brand System & Joint Venture | The Tangison Studio',
            description:
              'Live WCAG AA design tokens (#0f766e Teal, #5e5855 Muted Ink), Radley serif display typography paired with Plus Jakarta Sans, and Tangison × Oryx JV guidelines.',
            includeBreadcrumb: true,
            dateModified: '2026-12-17',
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Brand System', path: '/brand' },
          ]),
        ])}
      />

      <div className="max-w-[1040px] mx-auto space-y-10">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
            <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-[#140700] font-medium">
              Brand System
            </span>
          </nav>

          <p className="text-sm text-[#5e5855]">
            Design tokens and typography
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.04] tracking-[-0.02em] font-normal mt-2">
            Brand System
          </h1>
          <p className="text-base text-[#5e5855] mt-3 max-w-2xl">
            Living WCAG AA tokens across{' '}
            <strong className="font-medium text-[#140700]">studio.tangison.com</strong>
            {JV_HOST.enabled && (
              <>
                {' '}
                and{' '}
                <a
                  href={JV_HOST.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-[#0f766e] font-medium"
                >
                  studio.oryxinstitute.org
                </a>
              </>
            )}
            .
          </p>
        </div>

        {/* Contrast-Compliant Palette Swatches (ST-005) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {SWATCHES.map((swatch) => (
            <div
              key={swatch.name}
              className={`p-4 rounded-xl ${swatch.border ? 'border border-[#d0d0c8]' : ''}`}
              style={{
                backgroundColor: swatch.hex,
                color: swatch.textDark ? '#140700' : '#f8f8f7',
              }}
            >
              <p className="text-sm font-medium">{swatch.name}</p>
              <p className="text-xs font-mono opacity-90 mt-1">{swatch.hex}</p>
              <p className="text-xs opacity-85 mt-3">{swatch.contrastNote}</p>
            </div>
          ))}
        </div>

        {/* Studio Manifesto Wallpaper (preserved from homepage H1 per ST-008) */}
        <div className="p-6 sm:p-10 rounded-2xl bg-[#140700] text-[#f8f8f7] border border-[#140700]">
          <p className="text-xs text-[#f8f8f7]/70">
            Studio wallpaper lockup
          </p>
          <p className="font-editorial text-[clamp(28px,5vw,64px)] leading-[1.02] tracking-[-0.02em] font-normal mt-3">
            Brand systems that ship.
          </p>
          <p className="text-sm font-light text-[#f8f8f7]/80 mt-4 max-w-xl">
            Editorial display headings resolve through <code className="text-[#f8f8f7]">Radley</code> (<code className="text-[#f8f8f7]">--font-radley</code>, weight 400), body prose uses <code className="text-[#f8f8f7]">Plus Jakarta Sans</code> (<code className="text-[#f8f8f7]">--font-jakarta</code>, weights 300–500), and tabular figures resolve through <code className="text-[#f8f8f7]">JetBrains Mono</code> via <code className="text-[#f8f8f7]">next/font</code>.
          </p>
        </div>

        {/* JV Partner Logos */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#e3e3dc] space-y-5">
          <div>
            <p className="text-xs text-[#5e5855]">
              Joint venture governance
            </p>
            <p className="text-sm text-[#140700]/85 mt-2 leading-relaxed">
              The Tangison Studio operates as an official joint venture between{' '}
              <a
                href={JOINT_VENTURE_PARTNERS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#0f766e] font-medium"
              >
                {TANGISON_CONTACT.parentName}
              </a>{' '}
              and{' '}
              <a
                href={JOINT_VENTURE_PARTNERS[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#0f766e] font-medium"
              >
                {TANGISON_CONTACT.oryxName}
              </a>{' '}
              on studio.tangison.com and{' '}
              <a
                href={JV_HOST.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#0f766e] font-medium"
              >
                studio.oryxinstitute.org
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
                className="group flex flex-col justify-between p-4 rounded-xl bg-[#f8f8f7] border border-[#e3e3dc] hover:border-[#0f766e] transition-colors"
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
                <div className="mt-4 pt-3 border-t border-[#e3e3dc] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#140700] truncate">{partner.name}</p>
                    <p className="text-xs text-[#5e5855] truncate">{partner.role}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0f766e] shrink-0">
                    <span>{partner.displayUrl}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
