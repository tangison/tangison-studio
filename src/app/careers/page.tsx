import React from 'react';
import Link from 'next/link';
import { CareerApplyActions } from '@/components/CareerApplyActions';
import { ComponentErrorBoundary } from '@/components/ComponentErrorBoundary';
import { JsonLd } from '@/components/JsonLd';
import { OpenApplicationForm } from '@/components/OpenApplicationForm';
import {
  OPEN_CAREERS,
  TANGISON_CONTACT,
  buildBreadcrumbJsonLd,
  buildJobPostingsJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Careers & Open Roles | The Tangison Studio',
  description:
    'Join designers, TypeScript engineers, and applied AI builders in Windhoek West across Tangison Technologies CC and Oryx Institute.',
  path: '/careers',
});

const BENEFITS = [
  {
    title: 'Small senior teams',
    body: 'Work directly with principals who ship TypeScript codebases and visual systems rather than layers of project coordinators.',
  },
  {
    title: 'Windhoek hybrid or remote',
    body: 'Collaborate in person in Windhoek West or remotely across Southern Africa during standard CAT working hours.',
  },
  {
    title: 'Research and training track',
    body: 'Contribute to open-weight infrastructure tooling and mentor student builders through Oryx Institute cohorts.',
  },
];

export default function CareersPage() {
  return (
    <section className="bg-white text-ink pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildWebPageJsonLd({
            path: '/careers',
            name: 'Careers & Open Roles | The Tangison Studio',
            description:
              'Join designers, TypeScript engineers, and applied AI builders in Windhoek West across Tangison Technologies CC and Oryx Institute.',
            includeBreadcrumb: true,
            dateModified: '2026-12-17',
          }),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
            { name: 'Careers', path: '/careers' },
          ]),
          ...buildJobPostingsJsonLd(),
        ])}
      />

      <div className="max-w-[1040px] mx-auto space-y-14">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted flex items-center gap-2">
            <Link href="/" className="hover:text-ink underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/about" className="hover:text-ink underline underline-offset-4">
              About
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-ink font-medium">
              Careers
            </span>
          </nav>

          <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink">
            Work with us
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-normal mt-2">
            Build production software and identity systems in Windhoek.
          </h1>
          <p className="text-base text-muted mt-4 max-w-2xl leading-relaxed">
            The Tangison Studio hires designers, full-stack TypeScript engineers, and applied AI contributors across Tangison Technologies CC and Oryx Institute.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BENEFITS.map((item) => (
            <div key={item.title} className="p-6 rounded-2xl bg-white border border-border space-y-2">
              <h2 className="font-editorial text-lg font-normal text-ink">{item.title}</h2>
              <p className="text-sm text-muted leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-normal tracking-[-0.025em]">
                Open roles ({OPEN_CAREERS.length})
              </h2>
              <p className="text-sm text-muted mt-1">
                Apply directly to a role below or email{' '}
                <a
                  href={`mailto:${TANGISON_CONTACT.email}`}
                  className="underline text-ink font-medium"
                >
                  {TANGISON_CONTACT.email}
                </a>
                .
              </p>
            </div>
            <Link
              href="/privacy"
              className="text-xs font-medium text-muted underline underline-offset-4 hover:text-ink"
            >
              Applicant Privacy Policy
            </Link>
          </div>

          <ul className="mt-6 divide-y divide-border border-t border-b border-border">
            {OPEN_CAREERS.map((role) => (
              <li
                key={role.id}
                id={role.id}
                className="scroll-mt-24 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-ink">{role.title}</h3>
                  <p className="text-sm text-muted mt-1">
                    {role.department} · {role.studio} · {role.type}
                  </p>
                </div>
                <CareerApplyActions roleId={role.id} roleTitle={role.title} />
              </li>
            ))}
          </ul>
        </div>

        <ComponentErrorBoundary sectionLabel="open application form">
          <OpenApplicationForm />
        </ComponentErrorBoundary>
      </div>
    </section>
  );
}
