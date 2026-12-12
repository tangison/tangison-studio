'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Check } from 'lucide-react';
import { OPEN_CAREERS, TANGISON_CONTACT } from '@/lib/site';
import { CollinsArrow } from './CollinsArrow';

export const OpenApplicationForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<string>(OPEN_CAREERS[0]?.title ?? 'Open application');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [note, setNote] = useState('');
  const [companyFax, setCompanyFax] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [delivered, setDelivered] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    setErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'career',
          name,
          email,
          role,
          portfolioUrl,
          note,
          companyFax,
        }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        delivered?: boolean;
        errors?: Record<string, string>;
        error?: string;
      };

      if (!res.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setServerError(payload.error ?? 'Review your application details before sending.');
        return;
      }

      setDelivered(Boolean(payload.delivered));
      setReferenceId(payload.referenceId ?? 'CAR-OK');
    } catch {
      setServerError(
        `Could not submit over the network. Send your portfolio directly to ${TANGISON_CONTACT.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#e3e3dc]">
      <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#140700]">
        Open application
      </h2>
      <p className="text-sm text-[#5e5855] mt-2">
        Send shipped links, live repositories, or a short portfolio note even if you fit outside listed titles.
      </p>

      {referenceId ? (
        <div
          aria-live="polite"
          className="mt-6 p-6 rounded-xl bg-[#f8f8f7] border border-[#d0d0c8] space-y-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#0f766e]">
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>
              {delivered
                ? `Application delivered · Reference ${referenceId}`
                : `Application prepared · Reference ${referenceId}`}
            </span>
          </div>
          <p className="text-sm text-[#5e5855] leading-relaxed">
            {delivered ? 'Sent your note for ' : 'Prepared your note for '}
            <strong className="text-[#140700]">{role}</strong>, {name}.{' '}
            {delivered ? 'You can also follow up directly at ' : 'Click to send via email to '}
            <a
              href={`mailto:${TANGISON_CONTACT.email}?subject=${encodeURIComponent(
                `Application (${referenceId}): ${role}`
              )}&body=${encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\nPortfolio: ${portfolioUrl}\n\n${note}`
              )}`}
              className="underline text-[#0f766e] font-medium"
            >
              {TANGISON_CONTACT.email}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setReferenceId('');
              setNote('');
            }}
            className="px-4 py-2 min-h-[44px] rounded-full border border-[#d0d0c8] text-xs font-medium text-[#140700] cursor-pointer"
          >
            Submit another application
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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

          {serverError && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-[#991b1b] flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="career-name" className="block text-xs font-medium text-[#140700] mb-1.5">
                Full name *
              </label>
              <input
                id="career-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'career-name-error' : undefined}
                placeholder="Your full name"
                className="w-full min-h-[44px] rounded-xl border border-[#d0d0c8] bg-[#f8f8f7] px-4 py-2.5 text-sm focus:outline-none focus:border-[#140700]"
              />
              {errors.name && <p id="career-name-error" className="text-xs text-[#991b1b] mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="career-email" className="block text-xs font-medium text-[#140700] mb-1.5">
                Email address *
              </label>
              <input
                id="career-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'career-email-error' : undefined}
                placeholder="you@domain.com"
                className="w-full min-h-[44px] rounded-xl border border-[#d0d0c8] bg-[#f8f8f7] px-4 py-2.5 text-sm focus:outline-none focus:border-[#140700]"
              />
              {errors.email && <p id="career-email-error" className="text-xs text-[#991b1b] mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="career-role" className="block text-xs font-medium text-[#140700] mb-1.5">
                Role or focus
              </label>
              <select
                id="career-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#d0d0c8] bg-[#f8f8f7] px-4 py-2.5 text-sm focus:outline-none focus:border-[#140700]"
              >
                {OPEN_CAREERS.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title} ({item.studio})
                  </option>
                ))}
                <option value="General Studio Application">General studio application</option>
              </select>
            </div>

            <div>
              <label htmlFor="career-url" className="block text-xs font-medium text-[#140700] mb-1.5">
                Portfolio, GitHub, or live project URL *
              </label>
              <input
                id="career-url"
                type="url"
                required
                value={portfolioUrl}
                onChange={(e) => {
                  setPortfolioUrl(e.target.value);
                  if (errors.portfolioUrl) setErrors({ ...errors, portfolioUrl: '' });
                }}
                aria-invalid={Boolean(errors.portfolioUrl)}
                aria-describedby={errors.portfolioUrl ? 'career-url-error' : undefined}
                placeholder="https://github.com/username"
                className="w-full min-h-[44px] rounded-xl border border-[#d0d0c8] bg-[#f8f8f7] px-4 py-2.5 text-sm focus:outline-none focus:border-[#140700]"
              />
              {errors.portfolioUrl && (
                <p id="career-url-error" className="text-xs text-[#991b1b] mt-1">{errors.portfolioUrl}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="career-note" className="block text-xs font-medium text-[#140700] mb-1.5">
              Recent shipped work *
            </label>
            <textarea
              id="career-note"
              rows={3}
              required
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                if (errors.note) setErrors({ ...errors, note: '' });
              }}
              aria-invalid={Boolean(errors.note)}
              aria-describedby={errors.note ? 'career-note-error' : undefined}
              placeholder="Share two live URLs or codebases you built and what you owned..."
              className="w-full rounded-xl border border-[#d0d0c8] bg-[#f8f8f7] px-4 py-3 text-sm focus:outline-none focus:border-[#140700]"
            />
            {errors.note && <p id="career-note-error" className="text-xs text-[#991b1b] mt-1">{errors.note}</p>}
          </div>

          <p className="text-xs text-[#5e5855]">
            Handled under our{' '}
            <Link href="/privacy" className="underline text-[#0f766e] font-medium">
              Privacy Policy
            </Link>
            .
          </p>

          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="collins-btn inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#0f766e] text-white text-xs font-medium hover:bg-[#115e59] disabled:opacity-60 cursor-pointer"
          >
            <span>{submitting ? 'Submitting application...' : 'Submit application'}</span>
            <CollinsArrow direction="right" className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
};
