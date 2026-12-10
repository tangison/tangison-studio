import { NextRequest, NextResponse } from 'next/server';
import {
  evaluateSlidingWindowRateLimit,
  isHoneypotTriggered,
  sanitizeContactText,
  validateAuditInput,
  validateProjectBrief,
} from '@/lib/studioLogic';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_BUCKETS = new Map<string, number[]>();

function resolveClientKey(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  return realIp || 'local-client';
}

function isAllowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) {
    return true;
  }
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  if (!host) {
    return false;
  }
  try {
    const parsedOrigin = new URL(origin);
    if (parsedOrigin.host === host) {
      return true;
    }
    const localHosts = new Set(['localhost', '127.0.0.1']);
    if (localHosts.has(parsedOrigin.hostname) && localHosts.has(host.split(':')[0])) {
      return parsedOrigin.port === (host.split(':')[1] ?? '');
    }
    return false;
  } catch {
    return false;
  }
}

function generateReferenceId(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${stamp}-${rand}`;
}

export async function POST(req: NextRequest) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json(
      { ok: false, error: 'Cross-origin submission rejected.' },
      { status: 403 }
    );
  }

  if (RATE_LIMIT_BUCKETS.size > 500) {
    RATE_LIMIT_BUCKETS.clear();
  }

  const clientKey = resolveClientKey(req);
  const limit = evaluateSlidingWindowRateLimit(RATE_LIMIT_BUCKETS, clientKey, Date.now(), 8, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit reached. Wait ${limit.retryAfterSeconds} seconds before sending another submission.`,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(limit.retryAfterSeconds),
        },
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, error: 'Invalid JSON request object.' }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Malformed JSON payload.' }, { status: 400 });
  }

  if (isHoneypotTriggered(body.companyFax)) {
    return NextResponse.json({
      ok: true,
      referenceId: 'TS-FILTERED',
      submittedAt: new Date().toISOString(),
    });
  }

  const mode = sanitizeContactText(body.mode, 24) || 'brief';
  const submittedAt = new Date().toISOString();

  if (mode === 'audit') {
    const auditUrl = sanitizeContactText(body.auditUrl, 300);
    const focus = sanitizeContactText(body.focus, 120) || 'Conversion and Mobile UX';
    const check = validateAuditInput(auditUrl);
    if (!check.valid) {
      return NextResponse.json(
        { ok: false, error: check.error ?? 'Enter a valid domain or website URL.' },
        { status: 400 }
      );
    }
    return NextResponse.json({
      ok: true,
      mode: 'audit',
      referenceId: generateReferenceId('AUD'),
      normalizedUrl: check.normalizedUrl,
      focus,
      submittedAt,
    });
  }

  if (mode === 'career') {
    const name = sanitizeContactText(body.name, 120);
    const email = sanitizeContactText(body.email, 160);
    const role = sanitizeContactText(body.role, 120) || 'Open application';
    const portfolioUrl = sanitizeContactText(body.portfolioUrl, 300);
    const note = sanitizeContactText(body.note, 2000);

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = 'Enter your full name.';
    if (!EMAIL_REGEX.test(email)) errors.email = 'Enter a valid email address.';
    const urlCheck = validateAuditInput(portfolioUrl);
    if (!urlCheck.valid) errors.portfolioUrl = 'Enter a valid portfolio, GitHub, or LinkedIn URL.';
    if (note.length < 15) errors.note = 'Add at least 15 characters describing your shipped work.';

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ ok: false, errors, error: 'Review the highlighted fields.' }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      mode: 'career',
      referenceId: generateReferenceId('CAR'),
      role,
      submittedAt,
    });
  }

  const briefInput = {
    name: sanitizeContactText(body.name, 120),
    email: sanitizeContactText(body.email, 160),
    organization: sanitizeContactText(body.organization, 160),
    projectType: sanitizeContactText(body.projectType, 80),
    budget: sanitizeContactText(body.budget, 120),
    message: sanitizeContactText(body.message, 2500),
  };

  const check = validateProjectBrief(briefInput);
  if (!check.valid) {
    return NextResponse.json(
      { ok: false, errors: check.errors, error: 'Review the highlighted brief fields.' },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    mode: 'brief',
    referenceId: generateReferenceId('BRF'),
    submittedAt,
  });
}

function methodNotAllowed() {
  return NextResponse.json(
    { ok: false, error: 'Method not allowed. Use POST to submit contact inquiries.' },
    {
      status: 405,
      headers: {
        Allow: 'POST',
      },
    }
  );
}

export function GET() {
  return methodNotAllowed();
}

export function PUT() {
  return methodNotAllowed();
}

export function PATCH() {
  return methodNotAllowed();
}

export function DELETE() {
  return methodNotAllowed();
}
