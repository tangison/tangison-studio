import React from 'react';
import Link from 'next/link';
import { CollinsArrow } from '@/components/CollinsArrow';
import { JsonLd } from '@/components/JsonLd';
import {
  DESIGN_TOKENS,
  TANGISON_CONTACT,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Accessibility statement | The Tangison Studio',
  description:
    'WCAG 2.1 Level AA accessibility statement covering color contrast ratios, keyboard support, reduced motion, and barrier reporting.',
  path: '/accessibility',
});

export default function AccessibilityPage() {
  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/accessibility',
            name: 'Accessibility statement | The Tangison Studio',
            description:
              'WCAG 2.1 Level AA accessibility statement covering color contrast ratios, keyboard support, reduced motion, and barrier reporting.',
            includeBreadcrumb: true,
            dateModified: '2026-12-08',
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Accessibility statement', path: '/accessibility' },
          ]),
        ])}
      />

      <div className="max-w-[960px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium">
            Accessibility statement
          </span>
        </nav>

        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-xs font-medium text-[#5e5855] hover:text-[#140700] transition-colors mb-8 sm:mb-10 py-2"
        >
          <CollinsArrow direction="left" className="w-3.5 h-3.5" />
          <span>Back to Studio Home</span>
        </Link>

        <div className="pb-8 border-b border-[#d0d0c8]">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
            Accessibility and standards
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl leading-[1.06] tracking-[-0.03em] font-normal mt-2">
            Accessibility statement
          </h1>
          <p className="text-[13px] text-[#5e5855] mt-3 tabular-nums">
            Last reviewed <time dateTime="2026-12-08">8 December 2026</time> · Target conformance: WCAG 2.1 Level AA
          </p>
        </div>

        <article className="mt-10 space-y-8 text-[15px] leading-[1.75] text-[#140700]/85">
          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-normal text-[#140700]">
              1. Design and contrast benchmarks
            </h2>
            <p>
              The Tangison Studio designs and builds against the Web Content Accessibility Guidelines 2.1 Level AA across <strong>studio.tangison.com</strong> and <strong>studio.oryxinstitute.org</strong>. Interactive accents use Studio Teal {DESIGN_TOKENS.studioTeal} at 5.15:1 against Warm Paper and 5.4:1 with white text, Muted Ink {DESIGN_TOKENS.mutedInk} at 6.58:1 on Warm Paper, and Espresso Ink {DESIGN_TOKENS.espressoInk} at 18.7:1 on Warm Paper.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-normal text-[#140700]">
              2. Keyboard navigation and assistive technologies
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Skip navigation and landmarks.</strong> Every route provides a keyboard-focusable Skip to Content link, semantic <code>header</code>, <code>nav</code>, <code>main</code>, and <code>footer</code> landmarks, and a single descriptive <code>h1</code>.
              </li>
              <li>
                <strong>Keyboard and screen reader support.</strong> Menus, site search, discipline filters, FAQ accordions, and brief forms are tested with NVDA, VoiceOver, and keyboard-only navigation using <code>Tab</code>, <code>Enter</code>, and <code>Escape</code> with focus restoration.
              </li>
              <li>
                <strong>Reduced motion support.</strong> Enabling <code>prefers-reduced-motion: reduce</code> halts automatic hero slide transitions and disables kinetic hover transforms.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-editorial text-2xl font-normal text-[#140700]">
              3. Known limitations and feedback channel
            </h2>
            <p>
              External client websites linked from Our Work operate under their respective owners&apos; release cycles. If you encounter any barrier accessing content or submitting a brief, write directly to{' '}
              <a
                href={`mailto:${TANGISON_CONTACT.email}`}
                className="underline text-[#0f766e] font-medium"
              >
                {TANGISON_CONTACT.email}
              </a>{' '}
              or message {TANGISON_CONTACT.whatsappDisplay}. We respond with an accessible format or fix within 5 business days.
            </p>
          </section>
        </article>
      </div>
    </section>
  );
}
