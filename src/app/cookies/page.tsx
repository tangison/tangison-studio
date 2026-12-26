import React from 'react';
import { CookiePreferenceWidget } from '@/components/CookiePreferenceWidget';
import { JsonLd } from '@/components/JsonLd';
import { LegalLayoutShell } from '@/components/LegalLayoutShell';
import { LEGAL_POLICIES } from '@/content/legal';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: LEGAL_POLICIES.cookies.pageTitle,
  description: LEGAL_POLICIES.cookies.description,
  path: '/cookies',
});

export default function CookiesPage() {
  return (
    <LegalLayoutShell activePolicy="cookies">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/cookies',
            name: LEGAL_POLICIES.cookies.pageTitle,
            description: LEGAL_POLICIES.cookies.description,
            includeBreadcrumb: true,
            dateModified: LEGAL_POLICIES.cookies.updatedAt,
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Cookie policy', path: '/cookies' },
          ]),
        ])}
      />

      <section className="space-y-3">
        <h2 className="font-editorial text-2xl font-normal text-ink">
          Your current storage preference
        </h2>
        <CookiePreferenceWidget />
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-normal text-ink">
          1. Strictly necessary browser storage
        </h2>
        <p>
          Essential browser storage keeps your preference choice under <code>localStorage[&apos;tangison_cookie_consent_v1&apos;]</code> and preserves your last prepared scoping brief in <code>sessionStorage[&apos;tangison_last_brief&apos;]</code> so you do not lose draft details across navigation. Strictly necessary storage stays active without advertising identifiers.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-normal text-ink">
          2. Performance telemetry and marketing tracker policy
        </h2>
        <p>
          On production Vercel deployments, first-party, cookie-free Vercel Web Analytics and Speed Insights load only after you choose Accept, recording page timings and optional events (<code>brief_submit</code>, <code>mailto_click</code>, <code>wa_click</code>) without cross-site tracking cookies.
        </p>
        <p>
          We load zero marketing cookies, third-party ad pixels, or retargeting beacons on studio.tangison.com.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-normal text-ink">
          3. Browser settings and updating consent
        </h2>
        <p>
          You may block or clear localStorage and cookies in Chrome, Firefox, Safari, or Edge privacy settings at any time, or open <strong>Policies → Cookie settings</strong> in the site footer to change your choice immediately.
        </p>
      </section>
    </LegalLayoutShell>
  );
}
