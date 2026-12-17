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
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          Your current storage preference
        </h2>
        <CookiePreferenceWidget />
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          1. Strictly necessary browser storage
        </h2>
        <p>
          Essential localStorage and sessionStorage keep your consent banner selection under <code>tangison_cookie_consent_v1</code> and preserve an in-progress scoping brief across navigation. Strictly necessary storage stays active so your consent decision is respected without advertising identifiers.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          2. Performance telemetry and marketing tracker policy
        </h2>
        <p>
          First-party, cookie-free Vercel Web Analytics and Vercel Speed Insights load only after you choose Accept in the storage banner or widget below, measuring page load timings and brief interactions without cross-site tracking cookies.
        </p>
        <p>
          We load zero marketing cookies, third-party ad pixels, or retargeting beacons on studio.tangison.com or studio.oryxinstitute.org.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-editorial text-2xl font-medium text-[#140700]">
          3. Browser settings and updating consent
        </h2>
        <p>
          You may block or clear localStorage and cookies in Chrome, Firefox, Safari, or Edge privacy settings at any time, or click <strong>Cookie Settings</strong> in the site footer to change your choice immediately.
        </p>
      </section>
    </LegalLayoutShell>
  );
}
