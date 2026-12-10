import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { LEGAL_POLICIES, LegalPolicySlug } from '@/content/legal';
import { JOINT_VENTURE_PARTNERS, JV_HOST, TANGISON_CONTACT } from '@/lib/site';
import { CollinsArrow } from './CollinsArrow';

interface LegalLayoutShellProps {
  activePolicy: LegalPolicySlug;
  children: React.ReactNode;
}

const POLICY_TABS: LegalPolicySlug[] = ['privacy', 'terms', 'cookies', 'refund-policy'];

export const LegalLayoutShell: React.FC<LegalLayoutShellProps> = ({
  activePolicy,
  children,
}) => {
  const meta = LEGAL_POLICIES[activePolicy];

  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <div className="max-w-[960px] mx-auto">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#5e5855] flex items-center gap-2">
          <Link href="/" className="hover:text-[#140700] underline underline-offset-4">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#140700] font-medium">
            {meta.label}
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
            Compliance &amp; Joint Venture Governance
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl leading-[1.06] tracking-[-0.03em] font-medium mt-2">
            {meta.title}
          </h1>
          <p className="text-[13px] text-[#5e5855] mt-3 tabular-nums">
            Effective <time dateTime={meta.updatedAt}>{meta.effectiveLabel}</time> ·{' '}
            {TANGISON_CONTACT.location} · Joint Venture of {TANGISON_CONTACT.parentName} &amp;{' '}
            {TANGISON_CONTACT.oryxName}
          </p>

          <nav
            aria-label="Legal and compliance policies"
            className="mt-6 flex flex-wrap items-center gap-1.5 bg-[#eaeae4] p-1.5 rounded-2xl sm:rounded-full w-fit"
          >
            {POLICY_TABS.map((slug) => {
              const tab = LEGAL_POLICIES[slug];
              const active = activePolicy === slug;
              return (
                <Link
                  key={slug}
                  href={`/${slug}`}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3.5 py-2 min-h-[44px] inline-flex items-center rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#140700] text-[#f8f8f7]'
                      : 'text-[#5e5855] hover:text-[#140700]'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
            <Link
              href="/accessibility"
              className="px-3.5 py-2 min-h-[44px] inline-flex items-center rounded-full text-xs font-medium whitespace-nowrap text-[#5e5855] hover:text-[#140700]"
            >
              Accessibility
            </Link>
          </nav>
        </div>

        {/* Joint Venture Accountability Block */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white border border-[#e3e3dc] space-y-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#0f766e] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#140700]/85">
              The Tangison Studio (<strong className="font-medium">studio.tangison.com</strong>
              {JV_HOST.enabled && (
                <>
                  {' '}
                  and <strong className="font-medium">studio.oryxinstitute.org</strong>
                </>
              )}
              ) operates as an official joint venture between{' '}
              <a
                href={JOINT_VENTURE_PARTNERS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#0f766e]/70 underline-offset-4 text-[#0f766e] hover:text-[#115e59] font-medium"
              >
                Tangison Technologies
              </a>{' '}
              and{' '}
              <a
                href={JOINT_VENTURE_PARTNERS[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#0f766e]/70 underline-offset-4 text-[#0f766e] hover:text-[#115e59] font-medium"
              >
                Oryx Institute
              </a>
              . All legal, privacy, billing, and data-stewardship commitments apply identically across both joint venture addresses and partner entities.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {JOINT_VENTURE_PARTNERS.map((partner) => (
              <a
                key={partner.id}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${partner.name} (${partner.displayUrl})`}
                className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#f8f8f7] border border-[#e3e3dc] hover:border-[#0f766e] transition-colors"
              >
                <Image
                  src={partner.logoUrl}
                  alt={`${partner.name} logo`}
                  width={partner.logoWidth}
                  height={partner.logoHeight}
                  className="h-8 w-auto max-w-[140px] object-contain"
                />
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0f766e] shrink-0">
                  <span>{partner.displayUrl}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>

        <article className="mt-10 space-y-8 text-[15px] leading-[1.75] text-[#140700]/85">
          {children}
        </article>

        <div className="mt-12 pt-8 border-t border-[#d0d0c8] flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#5e5855]">
            Questions? Write to{' '}
            <a
              href={`mailto:${TANGISON_CONTACT.email}`}
              className="underline text-[#0f766e] hover:text-[#115e59] font-medium"
            >
              {TANGISON_CONTACT.email}
            </a>{' '}
            or call/WhatsApp {TANGISON_CONTACT.whatsappDisplay}.
          </p>
          <Link
            href="/contact"
            className="collins-btn px-5 py-2.5 min-h-[44px] inline-flex items-center rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0f766e]"
          >
            Start a scoped project brief
          </Link>
        </div>
      </div>
    </section>
  );
};
