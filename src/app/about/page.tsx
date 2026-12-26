import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { CareerApplyActions } from '@/components/CareerApplyActions';
import { CollinsArrow } from '@/components/CollinsArrow';
import { JsonLd } from '@/components/JsonLd';
import { ScrollStaffRail } from '@/components/ScrollStaffRail';
import {
  JOINT_VENTURE_PARTNERS,
  LEADERSHIP_PROFILES,
  OPEN_CAREERS,
  TANGISON_COMPANY_PROFILE,
  TANGISON_CONTACT,
  TANGISON_GROUP_UNITS,
  WINDHOEK_STUDIO_PHOTO,
  buildAboutPageAndPeopleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'About & Company Profile | The Tangison Studio',
  description:
    'Windhoek West commercial web and brand practice of Tangison Technologies CC (CC/2026/10147), collaborating with Oryx Institute on applied training.',
  path: '/about',
  imageUrl: '/og/about.jpg',
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: 'Namibian architectural studio practice and engineering staff of The Tangison Studio in Windhoek West.',
});

const WORKING_PRINCIPLES = [
  {
    title: 'Direct senior contact',
    body: 'Engineers and designers answer scoping and milestone calls directly.',
  },
  {
    title: 'Written fixed scopes',
    body: 'Named deliverables, NAD milestones, and warranty dates before kickoff.',
  },
  {
    title: 'Full asset transfer',
    body: 'Permanent ownership of DNS records, SVG marks, tokens, and Git repo.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white text-ink">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildAboutPageAndPeopleJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ])}
      />

      <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-40 px-5 sm:px-8 md:px-12">
        <div className="max-w-[1160px] mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted flex items-center gap-2">
            <Link href="/" className="hover:text-ink underline underline-offset-4">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-ink font-medium">
              About
            </span>
          </nav>

          <div className="pb-10 border-b border-border max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-muted">
              Windhoek West, Namibia
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-[-0.025em] font-normal mt-3">
              The people who scope the work ship it.
            </h1>
            <p className="text-base sm:text-lg font-light text-muted mt-5 leading-relaxed">
              Commercial web and brand practice of{' '}
              <strong className="font-normal text-ink">Tangison Technologies CC</strong> (CC/2026/10147), collaborating with{' '}
              <strong className="font-normal text-ink">Oryx Institute</strong> on applied training.
            </p>
          </div>

          <div className="mt-10 w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden border border-border bg-surface">
            <Image
              src={WINDHOEK_STUDIO_PHOTO.url}
              alt={WINDHOEK_STUDIO_PHOTO.alt}
              width={WINDHOEK_STUDIO_PHOTO.width}
              height={WINDHOEK_STUDIO_PHOTO.height}
              priority
              sizes="(max-width: 1160px) 100vw, 1160px"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {WORKING_PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="pt-5 border-t border-border space-y-2"
              >
                <h2 className="font-editorial text-xl font-normal text-ink">{item.title}</h2>
                <p className="text-sm font-light text-muted leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Auto-scrolling staff rail driven smoothly by vertical page scroll */}
      <ScrollStaffRail
        profiles={LEADERSHIP_PROFILES}
        variant="ink"
        eyebrow="Principals"
        heading="Engineering, design, and research."
      />

      <section className="bg-white text-ink py-16 sm:py-24 px-5 sm:px-8 md:px-12">
        <div className="max-w-[1160px] mx-auto space-y-16">
          <div className="p-6 sm:p-8 bg-surface-soft border border-border space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3 max-w-2xl">
                <ShieldCheck className="w-5 h-5 text-ink shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-editorial text-2xl font-normal text-ink">
                    {TANGISON_COMPANY_PROFILE.legalName} &amp; Partners
                  </h2>
                  <p className="text-sm font-light text-muted mt-2 leading-relaxed">
                    {TANGISON_COMPANY_PROFILE.summary}
                  </p>
                </div>
              </div>
              <a
                href={TANGISON_COMPANY_PROFILE.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-ink underline underline-offset-4 hover:opacity-65 shrink-0"
              >
                <span>tangison.com/company</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5 pt-6 border-t border-border text-sm">
              <div>
                <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-muted">
                  BIPA Registration
                </dt>
                <dd className="mt-1 font-medium text-ink">
                  {TANGISON_COMPANY_PROFILE.registrationNumber}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-muted">
                  Origin & Ownership
                </dt>
                <dd className="mt-1 font-light text-ink">
                  Est. {TANGISON_COMPANY_PROFILE.foundedYear} (formerly {TANGISON_COMPANY_PROFILE.formerName}) · {TANGISON_COMPANY_PROFILE.ownership}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-muted">
                  Founder & Director
                </dt>
                <dd className="mt-1 font-medium text-ink">
                  {TANGISON_COMPANY_PROFILE.founder}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-muted">
                  Statutory Standing
                </dt>
                <dd className="mt-1 font-light text-ink">
                  {TANGISON_COMPANY_PROFILE.statutoryStatus}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-muted">
                  Address
                </dt>
                <dd className="mt-1 font-light text-ink">
                  {TANGISON_COMPANY_PROFILE.physicalAddress} · {TANGISON_COMPANY_PROFILE.postalAddress}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-mono uppercase tracking-[0.1em] text-muted">
                  Parent Desk
                </dt>
                <dd className="mt-1 font-light text-ink">
                  <a href={TANGISON_COMPANY_PROFILE.phoneHref} className="hover:underline">
                    {TANGISON_COMPANY_PROFILE.phoneDisplay}
                  </a>
                  {' · '}
                  <a href={`mailto:${TANGISON_COMPANY_PROFILE.email}`} className="hover:underline">
                    {TANGISON_COMPANY_PROFILE.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="pt-6 border-t border-border">
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-muted mb-3">
                Group Architecture
              </p>
              <div className="divide-y divide-border border-t border-b border-border bg-white">
                {TANGISON_GROUP_UNITS.map((unit) => (
                  <a
                    key={unit.domain}
                    href={unit.href}
                    target={unit.current ? undefined : '_blank'}
                    rel={unit.current ? undefined : 'noopener noreferrer'}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-4 hover:bg-surface-soft transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">
                        {unit.name}
                        {unit.current ? (
                          <span className="ml-2 text-[11px] font-mono font-normal text-muted">
                            (this site)
                          </span>
                        ) : null}
                      </p>
                      <p className="text-xs font-light text-muted mt-0.5 leading-relaxed">
                        {unit.description}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-ink shrink-0">
                      <span>{unit.domain}</span>
                      {!unit.current && <ExternalLink className="w-3 h-3" aria-hidden="true" />}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {JOINT_VENTURE_PARTNERS.map((partner) => (
                <a
                  key={partner.id}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-5 bg-white border border-border hover:border-ink transition-colors"
                >
                  <div className="h-10 flex items-center">
                    <Image
                      src={partner.logoUrl}
                      alt={`${partner.name} logo`}
                      width={partner.logoWidth}
                      height={partner.logoHeight}
                      className="h-8 w-auto max-w-[170px] object-contain"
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

          <section aria-labelledby="careers-heading">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2
                  id="careers-heading"
                  className="font-editorial text-2xl sm:text-4xl font-normal tracking-[-0.025em]"
                >
                  Open roles ({OPEN_CAREERS.length})
                </h2>
                <p className="text-sm font-light text-muted mt-2">
                  Send portfolios to{' '}
                  <a
                    href={`mailto:${TANGISON_CONTACT.email}`}
                    className="underline text-ink font-normal"
                  >
                    {TANGISON_CONTACT.email}
                  </a>
                  .
                </p>
              </div>
              <Link
                href="/privacy"
                className="text-xs font-light text-muted underline underline-offset-4 hover:text-ink"
              >
                Applicant Privacy Policy
              </Link>
            </div>

            <ul className="mt-6 divide-y divide-border border-t border-b border-border">
              {OPEN_CAREERS.map((role) => (
                <li
                  key={role.id}
                  className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="text-base sm:text-lg font-medium text-ink">
                      {role.title}
                    </h3>
                    <p className="text-sm font-light text-muted mt-1">
                      {role.department} · {role.studio} · {role.type}
                    </p>
                  </div>
                  <CareerApplyActions roleId={role.id} roleTitle={role.title} />
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-8">
              <Link
                href="/careers"
                className="group inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-muted py-2"
              >
                <span>Open application form</span>
                <CollinsArrow direction="right" className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies"
                className="group inline-flex items-center gap-2 text-sm font-light text-muted hover:text-ink py-2"
              >
                <span>View client work</span>
                <CollinsArrow direction="right" className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
