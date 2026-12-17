import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { CareerApplyActions } from '@/components/CareerApplyActions';
import { CollinsArrow } from '@/components/CollinsArrow';
import { JsonLd } from '@/components/JsonLd';
import {
  JOINT_VENTURE_PARTNERS,
  JV_HOST,
  LEADERSHIP_PROFILES,
  OPEN_CAREERS,
  TANGISON_CONTACT,
  WINDHOEK_STUDIO_PHOTO,
  buildAboutPageAndPeopleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildSchemaGraphJsonLd,
} from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'About & Joint Venture | The Tangison Studio',
  description:
    'Windhoek West design and engineering practice. Official joint venture of Tangison Technologies CC and Oryx Institute with verified team leads.',
  path: '/about',
  imageUrl: WINDHOEK_STUDIO_PHOTO.url,
  imageWidth: WINDHOEK_STUDIO_PHOTO.width,
  imageHeight: WINDHOEK_STUDIO_PHOTO.height,
  imageAlt: WINDHOEK_STUDIO_PHOTO.alt,
});

const WORKING_PRINCIPLES = [
  {
    title: 'Direct senior contact',
    body: 'The engineers and designers building your production repo answer scoping and milestone calls without account managers in the middle.',
  },
  {
    title: 'Written fixed scopes',
    body: 'Every sprint starts with named deliverables, Namibian Dollar milestones, and explicit defect warranty dates in a Statement of Work.',
  },
  {
    title: 'Full asset transfer',
    body: 'Clients keep permanent ownership of domain DNS records, SVG logo suites, Figma design tokens, and production source repositories.',
  },
];

export default function AboutPage() {
  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <JsonLd
        data={buildSchemaGraphJsonLd([
          buildAboutPageAndPeopleJsonLd(),
          buildBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ])}
      />

      <div className="max-w-[1160px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium">
            About
          </span>
        </nav>

        <div className="pb-10 border-b border-[#d0d0c8] max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
            Windhoek West, Namibia
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.03em] font-medium mt-2">
            The people who scope the work build and ship it.
          </h1>
          <p className="text-base sm:text-lg text-[#5e5855] mt-5 leading-relaxed">
            The Tangison Studio operates as an official joint venture between{' '}
            <strong className="font-medium text-[#140700]">Tangison Technologies CC</strong> and{' '}
            <strong className="font-medium text-[#140700]">Oryx Institute</strong> across{' '}
            <span className="font-medium text-[#140700]">studio.tangison.com</span>
            {JV_HOST.enabled && (
              <>
                {' '}
                and{' '}
                <a
                  href={JV_HOST.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#0f766e]/70 underline-offset-4 text-[#0f766e] hover:text-[#115e59] font-medium"
                >
                  studio.oryxinstitute.org
                </a>
              </>
            )}
            .
          </p>
        </div>

        {/* Studio Workspace Hero Photo */}
        <div className="mt-10 rounded-2xl overflow-hidden border border-[#e3e3dc] bg-[#140700]">
          <Image
            src={WINDHOEK_STUDIO_PHOTO.url}
            alt={WINDHOEK_STUDIO_PHOTO.alt}
            width={WINDHOEK_STUDIO_PHOTO.width}
            height={WINDHOEK_STUDIO_PHOTO.height}
            priority
            sizes="(max-width: 1160px) 100vw, 1160px"
            className="w-full h-[260px] sm:h-[380px] md:h-[440px] object-cover"
          />
        </div>

        {/* Origin Story & Operating Principles */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
              Studio origin
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium tracking-[-0.025em] mt-2">
              Built to connect commercial web engineering with local technical training.
            </h2>
            <p className="text-sm sm:text-base text-[#5e5855] mt-4 leading-relaxed">
              Tangison Technologies CC began building infrastructure and custom software in Windhoek before joining forces with Oryx Institute. Running one combined studio lets commercial teams access senior product engineering while applied cohorts work on live codebase standards.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {WORKING_PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-white border border-[#e3e3dc] space-y-2"
              >
                <h3 className="font-editorial text-lg font-medium text-[#140700]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#5e5855] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Practice Leads */}
        <section aria-labelledby="leadership-heading" className="mt-14 sm:mt-16 pt-12 border-t border-[#d0d0c8]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
              Studio leadership
            </p>
            <h2
              id="leadership-heading"
              className="font-editorial text-2xl sm:text-4xl font-medium tracking-[-0.025em] mt-2"
            >
              Principals guiding engineering, design, and research.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP_PROFILES.map((leader) => (
              <article
                key={leader.id}
                className="rounded-2xl overflow-hidden bg-white border border-[#e3e3dc] flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0e3c38]">
                  <Image
                    src={leader.imageUrl}
                    alt={leader.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#0f766e]">{leader.entity}</p>
                    <h3 className="font-editorial text-xl font-medium text-[#140700] mt-1">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-medium text-[#5e5855] mt-0.5">{leader.role}</p>
                  </div>
                  <p className="text-sm text-[#140700]/85 leading-relaxed">{leader.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Entity Verification & Governance */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-white border border-[#e3e3dc] space-y-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#0f766e] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="font-editorial text-xl font-medium text-[#140700]">
                Backed by Tangison Technologies CC and Oryx Institute
              </h2>
              <p className="text-sm text-[#5e5855] mt-2 leading-relaxed">
                Tangison Technologies CC is a BIPA-registered Namibian engineering and Fortinet partner practice based in Windhoek West. Registration certificates and joint venture contracting packs are provided directly during vendor onboarding and Statement of Work execution.
              </p>
            </div>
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
                <div className="h-10 flex items-center">
                  <Image
                    src={partner.logoUrl}
                    alt={`${partner.name} logo`}
                    width={partner.logoWidth}
                    height={partner.logoHeight}
                    className="h-8 w-auto max-w-[170px] object-contain"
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

        {/* Open Roles with link to full /careers page */}
        <section aria-labelledby="careers-heading" className="mt-14 sm:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2
                id="careers-heading"
                className="font-editorial text-2xl sm:text-4xl font-medium tracking-[-0.025em]"
              >
                Open roles ({OPEN_CAREERS.length})
              </h2>
              <p className="text-sm text-[#5e5855] mt-2">
                Send your portfolio or GitHub directly to{' '}
                <a
                  href={`mailto:${TANGISON_CONTACT.email}`}
                  className="underline text-[#0f766e] font-medium"
                >
                  {TANGISON_CONTACT.email}
                </a>{' '}
                or visit our{' '}
                <Link href="/careers" className="underline text-[#0f766e] font-medium">
                  dedicated careers page
                </Link>
                .
              </p>
            </div>
            <Link
              href="/privacy"
              className="text-xs font-medium text-[#5e5855] underline underline-offset-4 hover:text-[#140700]"
            >
              Applicant Privacy Policy
            </Link>
          </div>

          <ul className="mt-6 divide-y divide-[#d0d0c8] border-t border-b border-[#d0d0c8]">
            {OPEN_CAREERS.map((role) => (
              <li
                key={role.id}
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-[#140700]">
                    {role.title}
                  </h3>
                  <p className="text-sm text-[#5e5855] mt-1">
                    {role.department} · {role.studio} · {role.type}
                  </p>
                </div>
                <CareerApplyActions roleId={role.id} roleTitle={role.title} />
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/careers"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#0f766e] hover:text-[#115e59] py-2"
            >
              <span>View studio benefits and open application form</span>
              <CollinsArrow direction="right" className="w-4 h-4" />
            </Link>
            <Link
              href="/case-studies"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#140700] hover:text-[#0f766e] py-2"
            >
              <span>See shipped client platforms</span>
              <CollinsArrow direction="right" className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}
