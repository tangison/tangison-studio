import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { JOINT_VENTURE_PARTNERS, TANGISON_CONTACT } from '../data/studioData';
import type { CookieConsentDecision } from '../utils/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import type { AppRoute, LegalPolicySlug } from './Header';

interface LegalComplianceViewProps {
  activePolicy: LegalPolicySlug;
  cookieDecision: CookieConsentDecision | null;
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: () => void;
  onUpdateCookieDecision: (decision: CookieConsentDecision) => void;
}

const POLICY_TABS: { slug: LegalPolicySlug; label: string }[] = [
  { slug: 'privacy', label: 'Privacy Policy' },
  { slug: 'terms', label: 'Terms & Conditions' },
  { slug: 'cookies', label: 'Cookie Policy' },
  { slug: 'refund-policy', label: 'Refund & Cancellation' },
];

export const LegalComplianceView: React.FC<LegalComplianceViewProps> = ({
  activePolicy,
  cookieDecision,
  onNavigate,
  onOpenInquiry,
  onUpdateCookieDecision,
}) => {
  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-24 px-4 sm:px-6 md:px-12 min-h-[75vh]">
      <div className="max-w-[960px] mx-auto">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="group inline-flex items-center gap-2 text-xs font-medium text-[#5e5855] hover:text-[#140700] transition-colors cursor-pointer mb-8 sm:mb-10"
        >
          <CollinsArrow direction="left" className="w-3.5 h-3.5" />
          <span>Back to Studio Home</span>
        </button>

        <div className="pb-8 border-b border-[#d0d0c8]">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
            Compliance &amp; Joint Venture Governance
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl leading-[1.06] tracking-[-0.03em] font-medium mt-2">
            {activePolicy === 'privacy' && 'Privacy Policy'}
            {activePolicy === 'terms' && 'Terms & Conditions'}
            {activePolicy === 'cookies' && 'Cookie Policy'}
            {activePolicy === 'refund-policy' && 'Refund, Cancellation & Service Policy'}
          </h1>
          <p className="text-xs sm:text-[13px] text-[#5e5855] mt-3 tabular-nums">
            Effective 6 December 2026 · {TANGISON_CONTACT.location} · Joint Venture of{' '}
            {TANGISON_CONTACT.parentName} &amp; {TANGISON_CONTACT.oryxName}
          </p>

          <nav
            aria-label="Legal and compliance policies"
            className="mt-6 flex flex-wrap items-center gap-1.5 bg-[#eaeae4] p-1.5 rounded-2xl sm:rounded-full w-fit"
          >
            {POLICY_TABS.map((tab) => {
              const active = activePolicy === tab.slug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onNavigate({ page: 'legal', slug: tab.slug })}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#140700] text-[#f8f8f7]'
                      : 'text-[#5e5855] hover:text-[#140700]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Joint Venture Accountability Block */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white border border-[#e3e3dc] space-y-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#0d9488] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#140700]/85">
              The Tangison Studio (<strong className="font-medium">studio.tangison.com</strong>)
              operates as an official joint venture between{' '}
              <a
                href={JOINT_VENTURE_PARTNERS[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#0d9488]/60 underline-offset-4 hover:text-[#0d9488] font-medium"
              >
                Tangison Technologies
              </a>{' '}
              and{' '}
              <a
                href={JOINT_VENTURE_PARTNERS[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#0d9488]/60 underline-offset-4 hover:text-[#0d9488] font-medium"
              >
                Oryx Institute
              </a>
              . All legal, privacy, billing, and data-stewardship commitments apply uniformly
              across both partner entities.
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
                className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#f8f8f7] border border-[#e3e3dc] hover:border-[#0d9488] transition-colors"
              >
                <img
                  src={partner.logoUrl}
                  alt={`${partner.name} logo`}
                  width={140}
                  height={32}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-8 w-auto max-w-[140px] object-contain"
                />
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0f766e] shrink-0">
                  <span>{partner.displayUrl}</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* PRIVACY POLICY */}
        {activePolicy === 'privacy' && (
          <article className="mt-10 space-y-8 text-[15px] leading-[1.75] text-[#140700]/85">
            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                1. Personal Information We Collect
              </h2>
              <p>
                We collect only the information you voluntarily submit through our interactive project
                brief funnel, free site audit request form, career inquiry workflow, or direct
                WhatsApp consultation starters. This typically includes your full name, work email
                address, organization or venture name, live website URL, selected service track,
                timeline preference, estimated budget range, and written project notes.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                2. How We Use Information &amp; Third-Party Service Providers
              </h2>
              <p>
                Submitted information is used exclusively to review project feasibility, prepare
                Statements of Work, execute active design and software engagements, and respond to
                free UX/SEO audit requests. We never sell, rent, or trade personal records to data
                brokers or advertising networks.
              </p>
              <p>
                Infrastructure and direct communication rely strictly on reputable processors: Vercel
                Edge Network (encrypted HTTPS delivery and static security headers) and WhatsApp
                (only when you explicitly click a pre-filled WhatsApp action link to message{' '}
                {TANGISON_CONTACT.whatsappDisplay}). First-party fonts ship locally from our origin
                with zero external font tracking calls.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                3. Data Retention &amp; Security Controls
              </h2>
              <p>
                Pre-engagement scoping correspondence is retained for up to 24 months to reference
                quotes or follow-up phases, while executed project contracts and accounting records
                are retained strictly for statutory recordkeeping windows applicable in Namibia. Access
                to repositories, DNS credentials, and proprietary client datasets follows strict
                least-privilege controls between Tangison Technologies and Oryx Institute principals.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                4. Your Rights (Access, Correction &amp; Deletion)
              </h2>
              <p>
                You may request a copy of personal contact details or project correspondence we hold,
                request inaccurate fields to be corrected, or request permanent deletion of your
                inquiry records at any time. Email{' '}
                <a
                  href={`mailto:${TANGISON_CONTACT.email}`}
                  className="underline decoration-[#0d9488]/60 underline-offset-4 hover:text-[#0d9488] font-medium"
                >
                  {TANGISON_CONTACT.email}
                </a>{' '}
                or contact us on WhatsApp at {TANGISON_CONTACT.whatsappDisplay}; verified requests
                are completed within 10 working days.
              </p>
            </section>
          </article>
        )}

        {/* TERMS & CONDITIONS */}
        {activePolicy === 'terms' && (
          <article className="mt-10 space-y-8 text-[15px] leading-[1.75] text-[#140700]/85">
            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                1. Website Usage Rules &amp; Intellectual Property
              </h2>
              <p>
                Content, architecture notes, design tokens, and interactive showcases on{' '}
                <strong>studio.tangison.com</strong> are provided for informational and project
                scoping purposes. Live client websites, trade names, and vector emblems showcased in{' '}
                Our Work remain trademarks and active digital properties of their respective owners.
                Automated scraping intended to disrupt site availability or misrepresent partner
                ownership is strictly prohibited.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                2. Quotes, Pricing Tiers &amp; Statements of Work
              </h2>
              <p>
                Investment brackets (such as N$&nbsp;15k–35k or N$&nbsp;35k–80k) and sprint timelines
                presented in our interactive funnel serve strictly as preliminary planning guides. No
                fixed price, delivery date, or licensing transfer takes effect until both your
                organization and The Tangison Studio joint venture execute a written Statement of
                Work (SOW) defining deliverables, acceptance criteria, and payment milestones.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                3. Client Responsibilities
              </h2>
              <p>
                Timely delivery depends on mutually honored checkpoints. Clients agree to provide
                accurate business registration disclosures, domain/DNS credentials when required for
                deployment, licensed imagery or copy approvals, and consolidated milestone feedback
                within agreed review windows.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                4. Limitation of Liability &amp; Governing Law
              </h2>
              <p>
                To the fullest extent permitted by law, neither The Tangison Studio nor its parent
                partners shall be liable for indirect, consequential, or third-party cloud outage
                damages arising from preliminary scoping tools on this site. Aggregate liability under
                any active engagement is capped as specified in the governing SOW. These Terms are
                governed by the laws of the <strong>Republic of Namibia</strong>, with Windhoek as
                primary jurisdiction for dispute resolution.
              </p>
            </section>
          </article>
        )}

        {/* COOKIE POLICY */}
        {activePolicy === 'cookies' && (
          <article className="mt-10 space-y-8 text-[15px] leading-[1.75] text-[#140700]/85">
            <section className="space-y-3">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                Your Current Cookie Preference
              </h2>
              <div className="p-5 rounded-2xl bg-white border border-[#e3e3dc] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-[#140700]">
                    Status:{' '}
                    <span className="text-[#0f766e]">
                      {cookieDecision === 'accepted'
                        ? 'All essential & preference cookies accepted'
                        : cookieDecision === 'declined'
                        ? 'Essential storage only (optional preferences declined)'
                        : 'Not yet chosen — using essential storage only'}
                    </span>
                  </p>
                  <p className="text-xs text-[#5e5855] mt-1">
                    Stored locally in your browser via <code>tangison_cookie_consent_v1</code>.
                  </p>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateCookieDecision('accepted')}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      cookieDecision === 'accepted'
                        ? 'bg-[#0d9488] text-white'
                        : 'bg-[#140700] text-white hover:bg-[#0d9488]'
                    }`}
                  >
                    Accept All
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateCookieDecision('declined')}
                    className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      cookieDecision === 'declined'
                        ? 'border-[#140700] bg-[#eaeae4] text-[#140700]'
                        : 'border-[#d0d0c8] text-[#140700] hover:border-[#140700]'
                    }`}
                  >
                    Essential Only
                  </button>
                </div>
              </div>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                1. Essential Storage (Always Active)
              </h2>
              <p>
                Essential browser storage enables core security, route history restoration, and
                recording whether you clicked Accept or Decline on our cookie notice banner so the
                banner does not repeatedly interrupt browsing. Essential entries contain zero
                cross-site tracking identifiers.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                2. Preference Storage &amp; Aggregated Analytics
              </h2>
              <p>
                With your consent, optional preference memory retains in-progress capability filter
                selections across visits, and edge hosting providers record non-identifying
                aggregated performance metrics (such as Core Web Vitals latency and page status
                codes). We do <strong>not</strong> load third-party ad-retargeting pixels, Facebook
                trackers, or cross-domain advertising cookies on studio.tangison.com.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                3. Managing or Clearing Cookies
              </h2>
              <p>
                You may update your preference above at any time or clear site storage inside your
                browser settings. Blocking essential storage may reset consent prompts on each page
                visit.
              </p>
            </section>
          </article>
        )}

        {/* REFUND, CANCELLATION & SERVICE POLICY */}
        {activePolicy === 'refund-policy' && (
          <article className="mt-10 space-y-8 text-[15px] leading-[1.75] text-[#140700]/85">
            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                1. Scoping Deposits &amp; Milestone Billing Structure
              </h2>
              <p>
                Brand architecture, web platform builds, and AI software sprints are structured around
                transparent written milestones defined in each client’s signed Statement of Work
                (typically a 40–50% commencement deposit followed by Design Review and Launch Handoff
                milestones). Free Initial Site Audits and preliminary WhatsApp scoping conversations
                carry zero financial obligation.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                2. Cancellations &amp; Scope Modifications
              </h2>
              <p>
                Either party may pause, reschedule, or cancel an active project with written notice to{' '}
                {TANGISON_CONTACT.email}. Should a client cancel prior to kick-off discovery work
                starting, 100% of any prepaid commencement deposit (less third-party domain
                registrations or software licenses already purchased directly on the client’s behalf)
                is eligible for refund. Once discovery, brand exploration, or sprint coding begins,
                completed work delivered up to the cancellation notice date is billed pro-rata against
                the active milestone, and all completed source assets transfer promptly upon final
                settlement.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                3. Disputes &amp; Defect Resolution Window
              </h2>
              <p>
                Every launched web platform and brand deliverable includes a 14-day post-launch
                warranty window during which verified bugs, broken routes, or layout regressions are
                remedied at no additional charge. Any billing or deliverable dispute should be raised
                in writing within 14 calendar days of milestone handover so our Windhoek principals
                can conduct a formal review within 10 business days.
              </p>
            </section>

            <section className="space-y-2.5">
              <h2 className="font-editorial text-2xl font-medium text-[#140700]">
                4. Approved Refund Timelines
              </h2>
              <p>
                Approved refunds for cancelled unstarted phases or overpayments are remitted to the
                originating bank account via EFT within <strong>10 to 14 business days</strong> of
                written confirmation. Questions regarding invoicing or milestone adjustments can be
                directed to{' '}
                <a
                  href={`mailto:${TANGISON_CONTACT.email}`}
                  className="underline decoration-[#0d9488]/60 underline-offset-4 hover:text-[#0d9488] font-medium"
                >
                  {TANGISON_CONTACT.email}
                </a>
                .
              </p>
            </section>
          </article>
        )}

        <div className="mt-12 pt-8 border-t border-[#d0d0c8] flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#5e5855]">
            Questions? Write to{' '}
            <a
              href={`mailto:${TANGISON_CONTACT.email}`}
              className="underline text-[#140700] hover:text-[#0d9488]"
            >
              {TANGISON_CONTACT.email}
            </a>{' '}
            or call/WhatsApp {TANGISON_CONTACT.whatsappDisplay}.
          </p>
          <button
            type="button"
            onClick={onOpenInquiry}
            className="collins-btn px-5 py-2.5 rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0d9488] cursor-pointer"
          >
            Start a scoped project brief
          </button>
        </div>
      </div>
    </section>
  );
};
