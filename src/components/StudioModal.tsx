import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, ExternalLink, Loader2, MessageCircle, X } from 'lucide-react';
import {
  JOINT_VENTURE_PARTNERS,
  OPEN_CAREERS,
  PROGRAMS,
  TANGISON_CONTACT,
} from '../data/studioData';
import {
  buildFunnelWhatsAppSummary,
  buildWhatsAppUrl,
  FunnelInput,
  getProgramBySlug,
  validateAuditInput,
  validateFunnelStep,
} from '../utils/studioLogic';
import { CollinsArrow } from './CollinsArrow';
import type { AppRoute } from './Header';
import { StudioModalType } from './MenuOverlay';

interface StudioModalProps {
  modal: StudioModalType;
  initialProgramSlug?: string;
  onClose: () => void;
  onNavigate?: (route: AppRoute) => void;
}

const TIMELINES = [
  'Urgent sprint: 2 to 4 weeks',
  'Standard build: 4 to 8 weeks',
  'Full quarter transformation',
  'Ongoing advisory retainer',
];

const BUDGETS = [
  'N$ 15k to N$ 35k',
  'N$ 35k to N$ 80k',
  'N$ 80k+ / Enterprise',
  'Scope together',
];

export const StudioModal: React.FC<StudioModalProps> = ({
  modal,
  initialProgramSlug,
  onClose,
  onNavigate,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<FunnelInput>({
    pillar: 'Studio + Intelligence',
    programSlug: initialProgramSlug ?? PROGRAMS[0].slug,
    timeline: TIMELINES[1],
    budget: BUDGETS[1],
    name: '',
    email: '',
    company: '',
    brief: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FunnelInput, string>>>({});
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquiryNetworkError, setInquiryNetworkError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [appliedRoleId, setAppliedRoleId] = useState<string | null>(null);
  const [auditUrl, setAuditUrl] = useState('');
  const [auditFocus, setAuditFocus] = useState('Conversion & Mobile UX');
  const [auditError, setAuditError] = useState('');
  const [auditSubmitting, setAuditSubmitting] = useState(false);
  const [auditNetworkError, setAuditNetworkError] = useState('');
  const [auditSubmitted, setAuditSubmitted] = useState(false);
  const [normalizedAuditUrl, setNormalizedAuditUrl] = useState('');
  const [failedPartnerLogos, setFailedPartnerLogos] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialProgramSlug) {
      const matched = getProgramBySlug(initialProgramSlug);
      setForm((prev) => ({
        ...prev,
        programSlug: initialProgramSlug,
        pillar:
          matched?.pillar === 'Intelligence'
            ? 'Intelligence'
            : matched?.pillar === 'Studio'
            ? 'Studio'
            : 'Studio + Intelligence',
      }));
      setStep(1);
      setSubmitted(false);
      setInquiryNetworkError('');
    }
  }, [initialProgramSlug]);

  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal, onClose]);

  if (!modal) return null;

  const advanceStep = (next: 2 | 3) => {
    const checkStep = (next - 1) as 1 | 2;
    const result = validateFunnelStep(checkStep, form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setInquiryNetworkError('');
    setStep(next);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inquirySubmitting) return;

    const result = validateFunnelStep(3, form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setInquiryNetworkError('');
    setInquirySubmitting(true);

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 260));
      try {
        window.sessionStorage.setItem(
          'tangison_last_brief',
          JSON.stringify({ ...form, preparedAt: new Date().toISOString() })
        );
      } catch {
        // Optional session cache disabled in private browsing
      }
      setSubmitted(true);
    } catch {
      setInquiryNetworkError(
        `Could not prepare your brief automatically. Please message us directly at ${TANGISON_CONTACT.email} or on WhatsApp.`
      );
    } finally {
      setInquirySubmitting(false);
    }
  };

  const resetInquiry = () => {
    setStep(1);
    setForm({
      pillar: 'Studio + Intelligence',
      programSlug: PROGRAMS[0].slug,
      timeline: TIMELINES[1],
      budget: BUDGETS[1],
      name: '',
      email: '',
      company: '',
      brief: '',
    });
    setErrors({});
    setInquiryNetworkError('');
    setSubmitted(false);
  };

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (auditSubmitting) return;

    const check = validateAuditInput(auditUrl);
    if (!check.valid) {
      setAuditError(check.error ?? 'Enter a valid domain or URL.');
      return;
    }

    setAuditError('');
    setAuditNetworkError('');
    setAuditSubmitting(true);

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 220));
      setNormalizedAuditUrl(check.normalizedUrl);
      setAuditSubmitted(true);
    } catch {
      setAuditNetworkError(
        `Unable to prepare your audit link automatically. Please reach us directly at ${TANGISON_CONTACT.email}.`
      );
    } finally {
      setAuditSubmitting(false);
    }
  };

  const handleLegalNavigation = (slug: 'privacy' | 'terms' | 'cookies' | 'refund-policy') => {
    if (onNavigate) {
      onNavigate({ page: 'legal', slug });
      onClose();
    }
  };

  const modalTitle =
    modal === 'inquiry'
      ? 'Start a Project Funnel'
      : modal === 'careers'
      ? 'Careers at The Tangison Studio'
      : modal === 'brand'
      ? 'Brand System'
      : modal === 'audit'
      ? 'Free Site Audit'
      : 'Studio Dialog';

  const selectedProgram = getProgramBySlug(form.programSlug);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={modalTitle}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-8 bg-black/65 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#f8f8f7] text-[#140700] w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-[16px] px-5 pb-6 md:px-10 md:pb-10 shadow-2xl">
        <div className="sticky top-0 z-10 bg-[#f8f8f7] pt-5 md:pt-8 pb-4 md:pb-5 flex items-center justify-between border-b border-[#d0d0c8]">
          <span className="text-xs font-semibold tracking-[-0.01em] text-[#140700]">
            The Tangison Studio
          </span>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="p-2 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full hover:bg-[#140700]/8 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3-STEP CONVERSION FUNNEL */}
        {modal === 'inquiry' && (
          <div className="pt-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-editorial text-3xl md:text-4xl font-medium tracking-[-0.025em] leading-tight">
                Work with us
              </h2>
              {!submitted && (
                <span className="text-xs font-medium tabular-nums text-[#5e5855]">
                  Step {step} of 3
                </span>
              )}
            </div>

            {!submitted && (
              <div className="mt-4 grid grid-cols-3 gap-2">
                {[1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className={`h-1 rounded-full transition-colors ${
                      idx <= step ? 'bg-[#140700]' : 'bg-[#d0d0c8]'
                    }`}
                  />
                ))}
              </div>
            )}

            {submitted ? (
              <div
                aria-live="polite"
                className="mt-8 p-6 rounded-xl bg-white border border-[#eaeaea]"
              >
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#140700] mb-2">
                  <Check className="w-4 h-4 text-[#0d9488]" />
                  <span>Brief prepared &amp; validated</span>
                </div>
                <p className="font-editorial text-2xl text-[#140700]">
                  Ready to move forward, {form.name}.
                </p>
                <p className="text-sm text-[#5e5855] mt-2 leading-relaxed">
                  We have organized your <strong className="text-[#140700]">{form.pillar}</strong>{' '}
                  scope ({selectedProgram?.title ?? form.programSlug} · {form.timeline} ·{' '}
                  {form.budget}) for <strong className="text-[#140700]">{form.company}</strong>.
                  Jump straight into WhatsApp with your full brief pre-filled, or email{' '}
                  <a
                    href={`mailto:${TANGISON_CONTACT.email}`}
                    className="underline text-[#140700] hover:text-[#0d9488]"
                  >
                    {TANGISON_CONTACT.email}
                  </a>{' '}
                  from <span className="underline text-[#140700]">{form.email}</span>.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildFunnelWhatsAppSummary(form)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="collins-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0d9488] text-white text-xs font-medium hover:bg-[#0f766e]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Continue on WhatsApp</span>
                    <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="collins-btn px-5 py-2.5 rounded-full bg-[#140700] text-white text-xs font-medium cursor-pointer"
                  >
                    Return to site
                  </button>
                  <button
                    type="button"
                    onClick={resetInquiry}
                    className="collins-btn px-5 py-2.5 rounded-full border border-[#140700]/20 text-xs font-medium cursor-pointer"
                  >
                    Start another brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} noValidate className="mt-7 space-y-6">
                {inquiryNetworkError && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-[#991b1b] flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{inquiryNetworkError}</span>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-medium mb-2.5">1. Choose your practice track</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {(['Studio', 'Intelligence', 'Studio + Intelligence'] as const).map(
                          (pillarOption) => {
                            const active = form.pillar === pillarOption;
                            return (
                              <button
                                key={pillarOption}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setForm({ ...form, pillar: pillarOption })}
                                className={`py-3 px-4 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                                  active
                                    ? 'bg-[#140700] border-[#140700] text-white'
                                    : 'bg-white border-[#d0d0c8] text-[#140700] hover:border-[#140700]'
                                }`}
                              >
                                {pillarOption}
                              </button>
                            );
                          }
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="inq-program" className="block text-xs font-medium mb-2">
                        Primary capability focus
                      </label>
                      <select
                        id="inq-program"
                        value={form.programSlug}
                        onChange={(e) => setForm({ ...form, programSlug: e.target.value })}
                        className="w-full rounded-xl border border-[#d0d0c8] bg-white px-4 py-3 text-sm focus:outline-none focus:border-[#140700]"
                      >
                        {PROGRAMS.map((p) => (
                          <option key={p.slug} value={p.slug}>
                            {p.index}. {p.title} ({p.pillar})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-[#5e5855]">{TANGISON_CONTACT.hours}</span>
                      <button
                        type="button"
                        onClick={() => advanceStep(2)}
                        className="collins-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0d9488] cursor-pointer"
                      >
                        <span>Next: Scope &amp; Budget</span>
                        <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-medium mb-2.5">Target launch window</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {TIMELINES.map((item) => (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={form.timeline === item}
                            onClick={() => setForm({ ...form, timeline: item })}
                            className={`py-3 px-4 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                              form.timeline === item
                                ? 'bg-[#140700] border-[#140700] text-white'
                                : 'bg-white border-[#d0d0c8] text-[#140700] hover:border-[#140700]'
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium mb-2.5">Estimated investment tier</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {BUDGETS.map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            aria-pressed={form.budget === tier}
                            onClick={() => setForm({ ...form, budget: tier })}
                            className={`py-3 px-4 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                              form.budget === tier
                                ? 'bg-[#140700] border-[#140700] text-white'
                                : 'bg-white border-[#d0d0c8] text-[#140700] hover:border-[#140700]'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs font-medium text-[#5e5855] hover:text-[#140700] cursor-pointer py-2"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => advanceStep(3)}
                        className="collins-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0d9488] cursor-pointer"
                      >
                        <span>Next: Your Details</span>
                        <CollinsArrow direction="right" className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inq-name" className="block text-xs font-medium mb-1.5">
                          Your name
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          aria-invalid={Boolean(errors.name)}
                          placeholder="Ndapewa Shikongo"
                          className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none ${
                            errors.name
                              ? 'border-[#991b1b] focus:border-[#991b1b]'
                              : 'border-[#d0d0c8] focus:border-[#140700]'
                          }`}
                        />
                        {errors.name && (
                          <p role="alert" className="text-xs text-[#991b1b] mt-1">
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="inq-email" className="block text-xs font-medium mb-1.5">
                          Work email
                        </label>
                        <input
                          id="inq-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          aria-invalid={Boolean(errors.email)}
                          placeholder="name@organization.com"
                          className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none ${
                            errors.email
                              ? 'border-[#991b1b] focus:border-[#991b1b]'
                              : 'border-[#d0d0c8] focus:border-[#140700]'
                          }`}
                        />
                        {errors.email && (
                          <p role="alert" className="text-xs text-[#991b1b] mt-1">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="inq-company" className="block text-xs font-medium mb-1.5">
                        Organization
                      </label>
                      <input
                        id="inq-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => {
                          setForm({ ...form, company: e.target.value });
                          if (errors.company) setErrors({ ...errors, company: undefined });
                        }}
                        aria-invalid={Boolean(errors.company)}
                        placeholder="Organization or venture name"
                        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none ${
                          errors.company
                            ? 'border-[#991b1b] focus:border-[#991b1b]'
                            : 'border-[#d0d0c8] focus:border-[#140700]'
                        }`}
                      />
                      {errors.company && (
                        <p role="alert" className="text-xs text-[#991b1b] mt-1">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inq-brief" className="block text-xs font-medium mb-1.5">
                        What are we building together?
                      </label>
                      <textarea
                        id="inq-brief"
                        rows={4}
                        value={form.brief}
                        onChange={(e) => {
                          setForm({ ...form, brief: e.target.value });
                          if (errors.brief) setErrors({ ...errors, brief: undefined });
                        }}
                        aria-invalid={Boolean(errors.brief)}
                        placeholder="Share context on your brand ambition, platform bottlenecks, or goals..."
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm focus:outline-none ${
                          errors.brief
                            ? 'border-[#991b1b] focus:border-[#991b1b]'
                            : 'border-[#d0d0c8] focus:border-[#140700]'
                        }`}
                      />
                      {errors.brief && (
                        <p role="alert" className="text-xs text-[#991b1b] mt-1">
                          {errors.brief}
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-[#5e5855] leading-relaxed">
                      By completing this brief, you acknowledge our{' '}
                      <a
                        href="/privacy"
                        onClick={(e) => {
                          e.preventDefault();
                          handleLegalNavigation('privacy');
                        }}
                        className="underline text-[#140700] hover:text-[#0d9488]"
                      >
                        Privacy Policy
                      </a>{' '}
                      and{' '}
                      <a
                        href="/terms"
                        onClick={(e) => {
                          e.preventDefault();
                          handleLegalNavigation('terms');
                        }}
                        className="underline text-[#140700] hover:text-[#0d9488]"
                      >
                        Terms &amp; Conditions
                      </a>
                      .
                    </p>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        disabled={inquirySubmitting}
                        onClick={() => setStep(2)}
                        className="text-xs font-medium text-[#5e5855] hover:text-[#140700] cursor-pointer py-2 disabled:opacity-50"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={inquirySubmitting}
                        className="collins-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0d9488] transition-colors cursor-pointer disabled:opacity-65 disabled:cursor-wait"
                      >
                        {inquirySubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                        <span>{inquirySubmitting ? 'Preparing brief...' : 'Complete Brief'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        )}

        {/* CAREERS */}
        {modal === 'careers' && (
          <div className="pt-8">
            <h2 className="font-editorial text-3xl md:text-4xl font-medium tracking-[-0.025em] leading-tight">
              About &amp; Careers
            </h2>
            <p className="text-sm text-[#5e5855] mt-2">
              Joint venture of Tangison Technologies and Oryx Institute on studio.tangison.com and{' '}
              <a
                href={TANGISON_CONTACT.oryxStudioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#140700] hover:text-[#0d9488]"
              >
                studio.oryxinstitute.org
              </a>
              . The people who scope the work build and ship it.
            </p>
            <ul className="mt-8 divide-y divide-[#d0d0c8] border-t border-b border-[#d0d0c8]">
              {OPEN_CAREERS.map((role) => (
                <li key={role.id} className="py-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-medium text-[#140700]">{role.title}</p>
                    <p className="text-xs text-[#5e5855] mt-1">
                      {role.department} · {role.studio} · {role.type}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAppliedRoleId(role.id)}
                    className={`collins-btn px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                      appliedRoleId === role.id
                        ? 'bg-[#140700] text-white'
                        : 'border border-[#140700]/25 hover:bg-[#140700] hover:border-[#140700] hover:text-white'
                    }`}
                  >
                    {appliedRoleId === role.id ? 'Selected' : 'Apply'}
                  </button>
                </li>
              ))}
            </ul>
            {appliedRoleId && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-white border border-[#eaeaea]">
                <p className="text-xs text-[#140700]/80">
                  Send your portfolio or GitHub link to{' '}
                  <strong className="text-[#140700]">{TANGISON_CONTACT.email}</strong> or intro on
                  WhatsApp. Reviewed under our{' '}
                  <a
                    href="/privacy"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLegalNavigation('privacy');
                    }}
                    className="underline text-[#140700] hover:text-[#0d9488]"
                  >
                    Privacy Policy
                  </a>
                  .
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello The Tangison Studio, I would like to apply for role: ${appliedRoleId}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#140700] underline hover:text-[#0d9488]"
                >
                  Apply on WhatsApp
                </a>
              </div>
            )}
          </div>
        )}

        {/* BRAND SYSTEM */}
        {modal === 'brand' && (
          <div className="pt-8 space-y-6">
            <div>
              <h2 className="font-editorial text-3xl md:text-4xl font-medium tracking-[-0.025em] leading-tight">
                Brand System
              </h2>
              <p className="text-sm text-[#5e5855] mt-2">
                Living design tokens across studio.tangison.com and studio.oryxinstitute.org.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { name: 'Warm Paper', hex: '#f8f8f7', border: true },
                { name: 'Espresso Ink', hex: '#140700', dark: true },
                { name: 'Studio Teal', hex: '#0d9488', dark: true },
                { name: 'Stone Rule', hex: '#d0d0c8', border: false },
              ].map((swatch) => (
                <div
                  key={swatch.name}
                  className={`p-4 rounded-xl ${swatch.border ? 'border border-[#d0d0c8]' : ''}`}
                  style={{
                    backgroundColor: swatch.hex,
                    color: swatch.dark ? '#f8f8f7' : '#140700',
                  }}
                >
                  <p className="text-xs font-medium">{swatch.name}</p>
                  <p className="text-xs opacity-80 tabular-nums mt-1">{swatch.hex}</p>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-xl bg-white border border-[#eaeaea] space-y-2">
              <p className="text-xs uppercase tracking-[0.12em] text-[#5e5855]">Typography</p>
              <p className="font-editorial text-2xl font-medium tracking-[-0.03em]">
                Space Grotesk display headlines paired with DM Sans body copy.
              </p>
              <p className="text-xs text-[#5e5855]">
                Self-hosted variable fonts for instant mobile rendering and zero layout shift.
              </p>
            </div>

            <div className="p-5 md:p-6 rounded-xl bg-white border border-[#eaeaea] space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[#5e5855]">
                  Joint Venture Governance
                </p>
                <p className="text-sm text-[#140700]/85 mt-1.5 leading-relaxed">
                  The Tangison Studio operates as a joint venture between{' '}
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
                  </a>{' '}
                  across studio.tangison.com and studio.oryxinstitute.org.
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
                    className="group flex flex-col justify-between p-4 rounded-xl bg-[#f8f8f7] border border-[#e3e3dc] hover:border-[#0d9488] transition-colors"
                  >
                    <div className="h-11 flex items-center">
                      {failedPartnerLogos[partner.id] ? (
                        <span className="text-sm font-semibold text-[#140700]">{partner.name}</span>
                      ) : (
                        <img
                          src={partner.logoUrl}
                          alt={`${partner.name} logo`}
                          width={180}
                          height={36}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedPartnerLogos((prev) => ({ ...prev, [partner.id]: true }))
                          }
                          className="h-9 w-auto max-w-[180px] object-contain"
                        />
                      )}
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#e3e3dc] flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#140700] truncate">
                          {partner.name}
                        </p>
                        <p className="text-xs text-[#5e5855] truncate">{partner.role}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0f766e] shrink-0">
                        <span>{partner.displayUrl}</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FREE AUDIT */}
        {modal === 'audit' && (
          <div className="pt-8">
            <h2 className="font-editorial text-3xl md:text-4xl font-medium tracking-[-0.025em] leading-tight">
              Free Site &amp; Brand Audit
            </h2>
            <p className="text-sm text-[#5e5855] mt-2">
              Share your URL for a direct teardown of messaging, speed, and WhatsApp lead flow.
            </p>

            {auditSubmitted ? (
              <div
                aria-live="polite"
                className="mt-6 p-5 rounded-xl bg-white border border-[#eaeaea] space-y-4"
              >
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#140700]">
                  <Check className="w-4 h-4 text-[#0d9488]" />
                  <span>Audit brief prepared</span>
                </div>
                <p className="text-sm text-[#140700]">
                  Audit requested for <strong>{normalizedAuditUrl || auditUrl}</strong> ({auditFocus}
                  ).
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello The Tangison Studio, please run a Free Audit on ${normalizedAuditUrl || auditUrl} focused on ${auditFocus}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="collins-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0d9488] text-white text-xs font-medium hover:bg-[#0f766e]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Send audit request via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setAuditSubmitted(false);
                      setAuditUrl('');
                      setNormalizedAuditUrl('');
                    }}
                    className="px-4 py-2.5 rounded-full border border-[#d0d0c8] text-xs font-medium text-[#140700] hover:border-[#140700] cursor-pointer"
                  >
                    Audit another URL
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleAuditSubmit} noValidate className="mt-6 space-y-4">
                {auditNetworkError && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-[#991b1b] flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{auditNetworkError}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="audit-url" className="block text-xs font-medium mb-1.5">
                    Website URL
                  </label>
                  <input
                    id="audit-url"
                    type="text"
                    value={auditUrl}
                    onChange={(e) => {
                      setAuditUrl(e.target.value);
                      if (auditError) setAuditError('');
                    }}
                    aria-invalid={Boolean(auditError)}
                    placeholder="https://yourcompany.com"
                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none ${
                      auditError
                        ? 'border-[#991b1b] focus:border-[#991b1b]'
                        : 'border-[#d0d0c8] focus:border-[#140700]'
                    }`}
                  />
                  {auditError && (
                    <p role="alert" className="text-xs text-[#991b1b] mt-1">
                      {auditError}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="audit-focus" className="block text-xs font-medium mb-1.5">
                    Primary focus
                  </label>
                  <select
                    id="audit-focus"
                    value={auditFocus}
                    onChange={(e) => setAuditFocus(e.target.value)}
                    className="w-full rounded-xl border border-[#d0d0c8] bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-[#140700]"
                  >
                    <option>Conversion &amp; Mobile UX</option>
                    <option>Brand Clarity &amp; Messaging</option>
                    <option>Speed &amp; Technical SEO</option>
                    <option>AI Workflow Opportunity</option>
                  </select>
                </div>

                <p className="text-xs text-[#5e5855]">
                  Handled confidentially under our{' '}
                  <a
                    href="/privacy"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLegalNavigation('privacy');
                    }}
                    className="underline text-[#140700] hover:text-[#0d9488]"
                  >
                    Privacy Policy
                  </a>{' '}
                  and{' '}
                  <a
                    href="/refund-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLegalNavigation('refund-policy');
                    }}
                    className="underline text-[#140700] hover:text-[#0d9488]"
                  >
                    Service Policy
                  </a>
                  .
                </p>

                <button
                  type="submit"
                  disabled={auditSubmitting}
                  className="collins-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#140700] text-white text-xs font-medium hover:bg-[#0d9488] cursor-pointer disabled:opacity-65 disabled:cursor-wait"
                >
                  {auditSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{auditSubmitting ? 'Checking domain...' : 'Prepare Free Audit'}</span>
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
