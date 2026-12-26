'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Check, MessageCircle } from 'lucide-react';
import { PROGRAMS } from '@/content/programs';
import { trackStudioEvent } from '@/lib/analytics';
import { TANGISON_CONTACT } from '@/lib/site';
import {
  BRIEF_BUDGET_OPTIONS,
  ProjectBriefInput,
  buildBriefWhatsAppSummary,
  buildWhatsAppUrl,
  resolvePricingBudgetOption,
  validateAuditInput,
  validateProjectBrief,
} from '@/lib/studioLogic';
import { CollinsArrow } from './CollinsArrow';

interface ContactBriefFormProps {
  initialProgramSlug?: string;
  initialTierSlug?: string;
}

export const ContactBriefForm: React.FC<ContactBriefFormProps> = ({
  initialProgramSlug,
  initialTierSlug,
}) => {
  const defaultProgram =
    PROGRAMS.find((p) => p.slug === initialProgramSlug)?.slug ?? PROGRAMS[3].slug;
  const defaultBudget = resolvePricingBudgetOption(initialTierSlug) ?? BRIEF_BUDGET_OPTIONS[1];

  const [form, setForm] = useState<ProjectBriefInput>({
    name: '',
    email: '',
    organization: '',
    projectType: defaultProgram,
    budget: defaultBudget,
    message: '',
  });
  const [companyFax, setCompanyFax] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof ProjectBriefInput, string>>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState('');
  const [briefDelivered, setBriefDelivered] = useState(false);

  const [auditUrl, setAuditUrl] = useState('');
  const [auditFocus, setAuditFocus] = useState('Conversion and Mobile UX');
  const [auditError, setAuditError] = useState('');
  const [auditSubmitting, setAuditSubmitting] = useState(false);
  const [auditResult, setAuditResult] = useState<{
    url: string;
    refId: string;
    delivered: boolean;
  } | null>(null);

  const handleBriefSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const check = validateProjectBrief(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'brief',
          ...form,
          companyFax,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        delivered?: boolean;
        error?: string;
        errors?: Partial<Record<keyof ProjectBriefInput, string>>;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setServerError(payload.error ?? 'Could not submit your brief right now. Please try again.');
        return;
      }

      try {
        window.sessionStorage.setItem(
          'tangison_last_brief',
          JSON.stringify({
            ...form,
            referenceId: payload.referenceId,
            preparedAt: new Date().toISOString(),
          })
        );
      } catch {
        // Optional sessionStorage blocked in private browsing
      }

      trackStudioEvent('brief_submit', {
        projectType: form.projectType,
        budget: form.budget,
      });

      setBriefDelivered(Boolean(payload.delivered));
      setSubmittedRefId(payload.referenceId ?? 'BRF-OK');
    } catch {
      setServerError(
        'Network error submitting brief. You can still send your project details directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuditError('');

    const check = validateAuditInput(auditUrl);
    if (!check.valid) {
      setAuditError(check.error ?? 'Enter a valid domain.');
      return;
    }

    setAuditSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'audit',
          auditUrl: check.normalizedUrl,
          focus: auditFocus,
          companyFax,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        normalizedUrl?: string;
        delivered?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setAuditError(payload.error ?? 'Could not queue your audit request right now.');
        return;
      }

      setAuditResult({
        url: payload.normalizedUrl ?? check.normalizedUrl,
        refId: payload.referenceId ?? 'AUD-OK',
        delivered: Boolean(payload.delivered),
      });
      trackStudioEvent('brief_submit', { projectType: 'free-site-audit', focus: auditFocus });
    } catch {
      setAuditError('Network error submitting audit request. Please send your URL via WhatsApp.');
    } finally {
      setAuditSubmitting(false);
    }
  };

  const errorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg));
  const selectedProgramTitle =
    PROGRAMS.find((p) => p.slug === form.projectType)?.title ?? form.projectType;

  return (
    <div className="space-y-12">
      <div className="p-6 sm:p-8 rounded-2xl bg-white border border-border">
        <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-ink">
          Project scoping brief
        </h2>
        <p className="text-sm text-muted mt-2">
          Complete the fields below to validate and prepare your scoping brief, then send it via WhatsApp or email.
        </p>

        {submittedRefId ? (
          <div
            aria-live="polite"
            className="mt-6 p-6 rounded-xl bg-white border border-border space-y-4"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-ink">
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>
                {briefDelivered
                  ? `Delivered to studio desk · Reference ${submittedRefId}`
                  : `Brief prepared · Reference ${submittedRefId}`}
              </span>
            </div>
            <h3 className="font-editorial text-2xl font-normal text-ink">
              Ready to continue, {form.name}.
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {briefDelivered ? 'Sent ' : 'Prepared '}
              <strong className="text-ink">{selectedProgramTitle}</strong> ({form.budget})
              {form.organization.trim() ? ` for ${form.organization.trim()}` : ''}. Click below to send via WhatsApp or email{' '}
              <a
                href={`mailto:${TANGISON_CONTACT.email}?subject=${encodeURIComponent(
                  `Project Brief (${submittedRefId}): ${selectedProgramTitle}`
                )}`}
                onClick={() => trackStudioEvent('mailto_click', { source: 'brief_success' })}
                className="underline text-ink font-medium"
              >
                {TANGISON_CONTACT.email}
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildBriefWhatsAppSummary(form)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackStudioEvent('wa_click', { source: 'brief_success' })}
                className="collins-btn inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-ink text-white text-xs font-medium hover:bg-ink"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send brief via WhatsApp</span>
                <CollinsArrow direction="right" className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setSubmittedRefId('')}
                className="px-4 py-2.5 min-h-[44px] rounded-full border border-border text-xs font-medium text-ink hover:border-ink cursor-pointer"
              >
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <form
            action={`mailto:${TANGISON_CONTACT.email}`}
            method="GET"
            onSubmit={handleBriefSubmit}
            noValidate
            className="mt-6 space-y-5"
          >
            <input
              type="text"
              name="companyFax"
              value={companyFax}
              onChange={(e) => setCompanyFax(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />

            {(errorEntries.length > 0 || serverError) && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-ink space-y-1.5"
              >
                <p className="font-semibold flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{serverError || 'Please review the highlighted fields before continuing:'}</span>
                </p>
                {errorEntries.length > 0 && (
                  <ul className="list-disc pl-5">
                    {errorEntries.map(([field, msg]) => (
                      <li key={field}>{msg}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="brief-name" className="block text-xs font-medium text-ink mb-1.5">
                  Full name *
                </label>
                <input
                  id="brief-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'brief-name-error' : undefined}
                  placeholder="Ndapewa Shikongo"
                  className={`w-full min-h-[44px] rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none ${
                    errors.name ? 'border-ink' : 'border-border focus:border-ink'
                  }`}
                />
                {errors.name && (
                  <p id="brief-name-error" className="text-xs text-ink mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="brief-email" className="block text-xs font-medium text-ink mb-1.5">
                  Work email *
                </label>
                <input
                  id="brief-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'brief-email-error' : undefined}
                  placeholder="name@organization.com"
                  className={`w-full min-h-[44px] rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none ${
                    errors.email ? 'border-ink' : 'border-border focus:border-ink'
                  }`}
                />
                {errors.email && (
                  <p id="brief-email-error" className="text-xs text-ink mt-1">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="brief-org"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Organization or venture
                </label>
                <input
                  id="brief-org"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  placeholder="Optional company or institution"
                  className="w-full min-h-[44px] rounded-xl border border-border bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-ink"
                />
              </div>

              <div>
                <label
                  htmlFor="brief-type"
                  className="block text-xs font-medium text-ink mb-1.5"
                >
                  Primary capability *
                </label>
                <select
                  id="brief-type"
                  name="projectType"
                  required
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="w-full min-h-[44px] rounded-xl border border-border bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-ink"
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.index}. {p.title} ({p.pillar})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="brief-budget"
                className="block text-xs font-medium text-ink mb-1.5"
              >
                Indicative budget bracket *
              </label>
              <select
                id="brief-budget"
                name="budget"
                required
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full min-h-[44px] rounded-xl border border-border bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-ink"
              >
                {BRIEF_BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="brief-message"
                className="block text-xs font-medium text-ink mb-1.5"
              >
                What are we building together? *
              </label>
              <textarea
                id="brief-message"
                name="body"
                rows={4}
                required
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: undefined });
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'brief-message-error' : undefined}
                placeholder="Share what needs launching, current site bottlenecks, or AI goals..."
                className={`w-full rounded-xl border bg-white px-4 py-3 text-sm focus:outline-none ${
                  errors.message ? 'border-ink' : 'border-border focus:border-ink'
                }`}
              />
              {errors.message && (
                <p id="brief-message-error" className="text-xs text-ink mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            <p className="text-xs text-muted leading-relaxed">
              Handled under our{' '}
              <Link href="/privacy" className="underline text-ink font-medium">
                Privacy Policy
              </Link>
              ,{' '}
              <Link href="/terms" className="underline text-ink font-medium">
                Terms
              </Link>
              , and{' '}
              <Link href="/refund-policy" className="underline text-ink font-medium">
                Milestone and Refund Policy
              </Link>
              .
            </p>

            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-ink text-white text-sm font-medium hover:bg-ink disabled:opacity-60 cursor-pointer disabled:cursor-wait"
            >
              <span>{submitting ? 'Preparing brief...' : 'Prepare scoping brief'}</span>
              <CollinsArrow direction="right" className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>

      <div id="audit" className="p-6 sm:p-8 rounded-2xl bg-white border border-border">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-ink">
          Free teardown
        </p>
        <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-ink mt-2">
          Free site and brand audit
        </h2>
        <p className="text-sm text-muted mt-2">
          Validate your public URL below and send it via WhatsApp for a site and brand review.
        </p>

        {auditResult ? (
          <div aria-live="polite" className="mt-5 p-5 rounded-xl bg-white border border-border space-y-3">
            <p className="text-xs font-medium text-ink">
              {auditResult.delivered
                ? `Audit delivered · Reference ${auditResult.refId}`
                : `Audit prepared · Reference ${auditResult.refId}`}
            </p>
            <p className="text-sm font-medium text-ink">
              Prepared for <strong>{auditResult.url}</strong> ({auditFocus}).
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello The Tangison Studio (${auditResult.refId}), please run a Free Audit on ${auditResult.url} focused on ${auditFocus}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackStudioEvent('wa_click', { source: 'audit' })}
                className="collins-btn inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-ink text-white text-xs font-medium hover:bg-ink"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send audit request on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setAuditResult(null);
                  setAuditUrl('');
                }}
                className="px-4 py-2 min-h-[44px] rounded-full border border-border text-xs font-medium text-ink cursor-pointer"
              >
                Audit another URL
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleAuditSubmit} noValidate className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
            <div className="sm:col-span-5">
              <label htmlFor="audit-url" className="block text-xs font-medium text-ink mb-1.5">
                Website URL *
              </label>
              <input
                id="audit-url"
                type="url"
                value={auditUrl}
                onChange={(e) => {
                  setAuditUrl(e.target.value);
                  if (auditError) setAuditError('');
                }}
                aria-invalid={Boolean(auditError)}
                aria-describedby={auditError ? 'audit-url-error' : undefined}
                placeholder="https://company.com.na"
                className={`w-full min-h-[44px] rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none ${
                  auditError ? 'border-ink' : 'border-border focus:border-ink'
                }`}
              />
            </div>

            <div className="sm:col-span-4">
              <label htmlFor="audit-focus" className="block text-xs font-medium text-ink mb-1.5">
                Primary focus
              </label>
              <select
                id="audit-focus"
                value={auditFocus}
                onChange={(e) => setAuditFocus(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-border bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-ink"
              >
                <option>Conversion and Mobile UX</option>
                <option>Brand Clarity and Messaging</option>
                <option>Speed and Technical SEO</option>
                <option>AI Workflow Opportunity</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                disabled={auditSubmitting}
                aria-busy={auditSubmitting}
                className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-ink text-white text-xs font-medium hover:bg-ink transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
              >
                {auditSubmitting ? 'Preparing...' : 'Prepare audit'}
              </button>
            </div>

            {auditError && (
              <p id="audit-url-error" role="alert" className="sm:col-span-12 text-xs text-ink">
                {auditError}
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
