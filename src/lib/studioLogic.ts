import { CASE_STUDIES, CaseStudyDiscipline, CaseStudyItem } from '@/content/cases';
import { InsightStoryItem } from '@/content/insights';
import { PROGRAMS, ProgramItem } from '@/content/programs';
import { FaqEntry, PRICING_TIERS, STUDIO_FAQS, TANGISON_CONTACT } from '@/lib/site';
import type { WorkCapture, WorkLogo, WorkManifestClient } from '@/lib/workManifest';

export const BRIEF_TIMELINES = [
  'Urgent sprint: 1 to 2 weeks',
  'Standard build: 3 to 5 weeks',
  'Platform rollout: 5 to 8 weeks',
  'Enterprise & AI advisory retainer',
] as const;

export const BRIEF_BUDGET_OPTIONS = [
  ...PRICING_TIERS.map((tier) => `${tier.name}: ${tier.priceLabel}`),
  'Not sure yet: help me scope',
] as const;

export function filterCaseStudies(
  studies: CaseStudyItem[],
  discipline: CaseStudyDiscipline
): CaseStudyItem[] {
  if (discipline === 'All') {
    return studies;
  }
  return studies.filter((item) => item.discipline === discipline);
}

export function filterPrograms(programs: ProgramItem[], query: string): ProgramItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return programs;
  }
  return programs.filter(
    (p) =>
      p.title.toLowerCase().includes(normalized) ||
      p.tagline.toLowerCase().includes(normalized) ||
      p.summary.toLowerCase().includes(normalized) ||
      p.pillar.toLowerCase().includes(normalized)
  );
}

export function filterInsights(
  stories: InsightStoryItem[],
  category: string,
  query: string
): InsightStoryItem[] {
  const q = query.trim().toLowerCase();
  return stories.filter((story) => {
    const matchesCategory = category === 'All' || story.kicker === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      story.title.toLowerCase().includes(q) ||
      story.subtitle.toLowerCase().includes(q) ||
      story.excerpt.toLowerCase().includes(q) ||
      story.kicker.toLowerCase().includes(q)
    );
  });
}

export function filterFaqs(
  faqs: FaqEntry[],
  category: string,
  query: string
): FaqEntry[] {
  const q = query.trim().toLowerCase();
  return faqs.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });
}

export function paginateItems<T>(
  items: T[],
  page: number,
  perPage: number
): { items: T[]; totalPages: number; currentPage: number } {
  const safePerPage = Math.max(1, perPage);
  const totalPages = Math.max(1, Math.ceil(items.length / safePerPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * safePerPage;
  return {
    items: items.slice(start, start + safePerPage),
    totalPages,
    currentPage,
  };
}

export function getNextSlideIndex(current: number, total: number, direction: 'next' | 'prev'): number {
  if (total <= 0) return 0;
  if (direction === 'next') {
    return (current + 1) % total;
  }
  return (current - 1 + total) % total;
}

export function getAdjacentCaseStudy(
  slug: string,
  studies: CaseStudyItem[] = CASE_STUDIES
): { current: CaseStudyItem | undefined; next: CaseStudyItem | undefined } {
  const index = studies.findIndex((s) => s.slug === slug);
  if (index === -1) {
    return { current: undefined, next: studies[0] };
  }
  return {
    current: studies[index],
    next: studies[(index + 1) % studies.length],
  };
}

export function getProgramBySlug(
  slug: string,
  programs: ProgramItem[] = PROGRAMS
): ProgramItem | undefined {
  return programs.find((p) => p.slug === slug);
}

export function validateWhatsAppMessage(message: string): { valid: boolean; error?: string } {
  const trimmed = message.trim();
  if (!trimmed || trimmed.length < 4) {
    return {
      valid: false,
      error: 'Add at least 4 characters before opening WhatsApp.',
    };
  }
  return { valid: true };
}

export function buildWhatsAppUrl(
  message: string,
  phone: string = TANGISON_CONTACT.whatsappNumber
): string {
  const cleanMsg =
    message.trim() || 'Hello The Tangison Studio, I would like to discuss a project.';
  return `https://wa.me/${phone}?text=${encodeURIComponent(cleanMsg)}`;
}

export function validateAuditInput(rawUrl: string): { valid: boolean; normalizedUrl: string; error?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalizedUrl: '',
      error: 'Enter your website domain or URL, such as company.com.',
    };
  }
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (!parsed.hostname.includes('.') || parsed.hostname.length < 4) {
      return {
        valid: false,
        normalizedUrl: trimmed,
        error: 'Enter a valid domain name such as studio.tangison.com.',
      };
    }
    return { valid: true, normalizedUrl: parsed.href };
  } catch {
    return {
      valid: false,
      normalizedUrl: trimmed,
      error: 'Enter a valid website URL such as https://company.com.',
    };
  }
}

export interface ProjectBriefInput {
  name: string;
  email: string;
  organization: string;
  projectType: string;
  budget: string;
  message: string;
  companyFax?: string;
}

export interface BriefValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ProjectBriefInput, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeContactText(raw: unknown, maxLength: number = 1000): string {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function isHoneypotTriggered(honeypotValue: unknown): boolean {
  return typeof honeypotValue === 'string' && honeypotValue.trim().length > 0;
}

export function validateProjectBrief(input: ProjectBriefInput): BriefValidationResult {
  const errors: Partial<Record<keyof ProjectBriefInput, string>> = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your full name.';
  }
  if (!input.email.trim()) {
    errors.email = 'Please enter your work email.';
  } else if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.projectType.trim()) {
    errors.projectType = 'Please select a primary capability or scope.';
  }
  if (!input.budget.trim()) {
    errors.budget = 'Please choose an investment tier or select Not sure yet.';
  }
  if (!input.message.trim() || input.message.trim().length < 15) {
    errors.message = 'Share at least 15 characters describing what you are building.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildBriefWhatsAppSummary(input: ProjectBriefInput): string {
  const program = getProgramBySlug(input.projectType);
  const lines = [
    'Hello The Tangison Studio, new project brief:',
    `Scope: ${program ? program.title : input.projectType}`,
    `Investment Tier: ${input.budget}`,
    `Name: ${input.name}${input.organization.trim() ? ` (${input.organization.trim()})` : ''}`,
    `Email: ${input.email}`,
    `Brief: ${input.message.trim()}`,
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function evaluateSlidingWindowRateLimit(
  buckets: Map<string, number[]>,
  key: string,
  nowMs: number,
  maxRequests: number = 8,
  windowMs: number = 60_000
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const cutoff = nowMs - windowMs;
  const recent = (buckets.get(key) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? nowMs;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - nowMs) / 1000));
    buckets.set(key, recent);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }
  recent.push(nowMs);
  buckets.set(key, recent);
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - recent.length),
    retryAfterSeconds: 0,
  };
}

export interface HttpErrorSpec {
  code: number;
  title: string;
  heading: string;
  summary: string;
  actionHint: string;
  allowRetry: boolean;
}

export const HTTP_ERROR_SPECS: Record<number, HttpErrorSpec> = {
  400: {
    code: 400,
    title: '400 Bad Request',
    heading: 'The request could not be processed.',
    summary: 'A malformed query parameter or invalid form payload reached this route.',
    actionHint: 'Check the web address or start from one of our main sections below.',
    allowRetry: false,
  },
  401: {
    code: 401,
    title: '401 Unauthorized',
    heading: 'Authentication is required for this section.',
    summary: 'Sign in with authorized partner credentials before opening this studio resource.',
    actionHint: 'Contact the Windhoek desk if you need client portal credentials.',
    allowRetry: false,
  },
  403: {
    code: 403,
    title: '403 Forbidden',
    heading: 'Access to this address is restricted.',
    summary: 'Your current session does not hold permission to view this path.',
    actionHint: 'Return to public pages or contact support to verify access.',
    allowRetry: false,
  },
  404: {
    code: 404,
    title: '404 Page Not Found',
    heading: 'That route does not exist on this studio address.',
    summary: 'The page may have moved during our site restructuring.',
    actionHint: 'Search our pages below or go directly to our case studies and contact desk.',
    allowRetry: false,
  },
  405: {
    code: 405,
    title: '405 Method Not Allowed',
    heading: 'This HTTP method is not accepted here.',
    summary: 'The requested endpoint only handles supported web page or form submission methods.',
    actionHint: 'Use the standard contact form or return to the studio home page.',
    allowRetry: false,
  },
  408: {
    code: 408,
    title: '408 Request Timeout',
    heading: 'The connection timed out before finishing.',
    summary: 'A slow network link interrupted the request before the server replied.',
    actionHint: 'Check your connection and retry the request.',
    allowRetry: true,
  },
  429: {
    code: 429,
    title: '429 Too Many Requests',
    heading: 'Please pause before sending another submission.',
    summary: 'Rate limits protect our brief forms and endpoints from automated traffic spikes.',
    actionHint: 'Wait 60 seconds before trying again, or message us directly on WhatsApp.',
    allowRetry: true,
  },
  500: {
    code: 500,
    title: '500 Internal Server Error',
    heading: 'Something interrupted this page.',
    summary: 'An unexpected server or interface error stopped this route from rendering.',
    actionHint: 'Retry rendering the view or message studio support directly.',
    allowRetry: true,
  },
  501: {
    code: 501,
    title: '501 Not Implemented',
    heading: 'This endpoint capability is not enabled.',
    summary: 'The requested action is not supported on this public studio deployment.',
    actionHint: 'Choose a published route below or contact our engineering desk.',
    allowRetry: false,
  },
  502: {
    code: 502,
    title: '502 Bad Gateway',
    heading: 'An upstream gateway failed to answer.',
    summary: 'A downstream edge service returned an invalid response.',
    actionHint: 'Retry in a few moments or use our direct WhatsApp contact line.',
    allowRetry: true,
  },
  503: {
    code: 503,
    title: '503 Service Unavailable',
    heading: 'This service is temporarily offline.',
    summary: 'Scheduled maintenance or temporary capacity limits are active right now.',
    actionHint: 'Retry shortly or reach the Windhoek team on WhatsApp.',
    allowRetry: true,
  },
  504: {
    code: 504,
    title: '504 Gateway Timeout',
    heading: 'Upstream services took too long to respond.',
    summary: 'The request timed out while waiting on an upstream network dependency.',
    actionHint: 'Retry loading this page or send a brief through WhatsApp.',
    allowRetry: true,
  },
};

export function getHttpErrorSpec(code: number): HttpErrorSpec {
  return HTTP_ERROR_SPECS[code] ?? HTTP_ERROR_SPECS[500];
}

export const COOKIE_CONSENT_STORAGE_KEY = 'tangison_cookie_consent_v1';

export type CookieConsentDecision = 'accepted' | 'declined';

export interface CookieConsentRecord {
  decision: CookieConsentDecision;
  updatedAt: string;
}

export function parseCookieConsentRecord(raw: string | null): CookieConsentRecord | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentRecord>;
    if (parsed.decision === 'accepted' || parsed.decision === 'declined') {
      return {
        decision: parsed.decision,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function createCookieConsentRecord(
  decision: CookieConsentDecision,
  timestampIso: string = new Date().toISOString()
): string {
  return JSON.stringify({
    decision,
    updatedAt: timestampIso,
  } satisfies CookieConsentRecord);
}

export function hexLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const nums = [0, 2, 4].map((offset) => {
    const channel = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * nums[0] + 0.7152 * nums[1] + 0.0722 * nums[2];
}

export function contrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = hexLuminance(foregroundHex);
  const l2 = hexLuminance(backgroundHex);
  const bright = Math.max(l1, l2);
  const dark = Math.min(l1, l2);
  return Number(((bright + 0.05) / (dark + 0.05)).toFixed(2));
}

export function computeWorkVisualScore(client: WorkManifestClient): number {
  if (typeof client.visualStrength === 'number' && Number.isFinite(client.visualStrength)) {
    return client.visualStrength;
  }
  const hero = client.assets[0];
  let score = client.featured ? 100 : 0;
  if (hero) {
    score += hero.width >= 1200 ? 40 : 20;
    score += hero.width >= hero.height ? 20 : 0;
    score += Math.min(30, Math.floor((hero.width * hero.height) / 100_000));
  }
  if (client.logo.found && client.logo.type === 'svg') {
    score += 10;
  }
  return score;
}

export function sortWorkByVisualStrength(clients: WorkManifestClient[]): WorkManifestClient[] {
  return [...clients].sort((a, b) => computeWorkVisualScore(b) - computeWorkVisualScore(a));
}

export function mapWorkSectorCategory(sector: string): string {
  const s = sector.toLowerCase();
  if (/hospitality|property|housing|dining/.test(s)) return 'Hospitality & Dining';
  if (/engineering|construction|trades|logistics|freight|enterprise|fleet|automotive/.test(s)) {
    return 'Engineering & Trades';
  }
  if (/travel|safari/.test(s)) return 'Travel & Safaris';
  if (/fintech|water|mobility/.test(s)) return 'Fintech & Systems';
  if (/education|non-profit|research/.test(s)) return 'Education & Non-Profit';
  return 'Retail & Creative';
}

export function getWorkSectors(clients: WorkManifestClient[]): string[] {
  const preferredOrder = [
    'Hospitality & Dining',
    'Engineering & Trades',
    'Travel & Safaris',
    'Fintech & Systems',
    'Education & Non-Profit',
    'Retail & Creative',
  ];
  const present = new Set(clients.map((c) => mapWorkSectorCategory(c.sector)));
  return ['All', ...preferredOrder.filter((cat) => present.has(cat))];
}

export function filterWorkBySector(
  clients: WorkManifestClient[],
  sector: string
): WorkManifestClient[] {
  if (!sector || sector === 'All') {
    return clients;
  }
  return clients.filter((c) => mapWorkSectorCategory(c.sector) === sector || c.sector === sector);
}

export function getWorkHeroMedia(client: WorkManifestClient): WorkCapture | null {
  if (client.assets.length > 0) {
    const primary = client.assets[0];
    return { path: primary.path, width: primary.width, height: primary.height };
  }
  return client.captures.fold ?? null;
}

export function isLargeBentoTile(index: number, activeSector: string): boolean {
  return activeSector === 'All' && index < 3;
}

export function getLogoSurfaceClasses(logo: WorkLogo): {
  surfaceClass: string;
  invertClass: string;
} {
  if (logo.luminance === 'light') {
    return {
      surfaceClass: 'bg-[#140700]/90 border-white/15',
      invertClass: '',
    };
  }
  return {
    surfaceClass: 'bg-[#f8f8f7] border-[#d0d0c8]',
    invertClass: '',
  };
}

export function calculateScrollDurationSec(
  renderedImageHeightPx: number,
  containerHeightPx: number
): number {
  const scrollDistance = Math.max(0, renderedImageHeightPx - containerHeightPx);
  if (scrollDistance <= 0) {
    return 8;
  }
  const scaled = 8 + (scrollDistance / 4200) * 6;
  return Number(Math.min(14, Math.max(8, scaled)).toFixed(2));
}

export function clampScrollOffset(offsetPx: number, maxOffsetPx: number): number {
  const safeMax = Math.max(0, maxOffsetPx);
  return Math.min(safeMax, Math.max(0, offsetPx));
}

export function getRelatedWorkClients(
  currentSlug: string,
  clients: WorkManifestClient[],
  limit: number = 3
): WorkManifestClient[] {
  const current = clients.find((c) => c.slug === currentSlug);
  const candidates = clients.filter((c) => c.slug !== currentSlug);
  return [...candidates]
    .sort((a, b) => {
      const aSameSector = current && a.sector === current.sector ? 50 : 0;
      const bSameSector = current && b.sector === current.sector ? 50 : 0;
      return (
        computeWorkVisualScore(b) +
        bSameSector -
        (computeWorkVisualScore(a) + aSameSector)
      );
    })
    .slice(0, limit);
}

export function resolvePricingBudgetOption(tierId?: string): string | undefined {
  if (!tierId) return undefined;
  const normalized = tierId.trim().toLowerCase();
  const tier = PRICING_TIERS.find((item) => item.id.toLowerCase() === normalized);
  if (!tier) return undefined;
  return `${tier.name}: ${tier.priceLabel}`;
}

export interface HeadroomInput {
  scrollY: number;
  previousScrollY: number;
  currentlyVisible: boolean;
  menuOpen?: boolean;
  searchOpen?: boolean;
  topThresholdPx?: number;
  hideThresholdPx?: number;
  deltaThresholdPx?: number;
}

export function evaluateHeadroomVisibility({
  scrollY,
  previousScrollY,
  currentlyVisible,
  menuOpen = false,
  searchOpen = false,
  topThresholdPx = 50,
  hideThresholdPx = 90,
  deltaThresholdPx = 6,
}: HeadroomInput): boolean {
  if (menuOpen || searchOpen) {
    return true;
  }
  if (scrollY < topThresholdPx) {
    return true;
  }
  const delta = scrollY - previousScrollY;
  if (scrollY >= hideThresholdPx && delta > deltaThresholdPx) {
    return false;
  }
  if (delta < -deltaThresholdPx) {
    return true;
  }
  return currentlyVisible;
}

export interface ScrollToTopInput {
  scrollY: number;
  viewportHeight: number;
  scrollHeight: number;
  scrollingUp: boolean;
  isIdlePaused: boolean;
  minScrollPx?: number;
  footerClearancePx?: number;
}

export function evaluateScrollToTopVisibility({
  scrollY,
  viewportHeight,
  scrollHeight,
  scrollingUp,
  isIdlePaused,
  minScrollPx = 600,
  footerClearancePx = 220,
}: ScrollToTopInput): boolean {
  if (scrollY < minScrollPx) {
    return false;
  }
  const distanceFromBottom = scrollHeight - (scrollY + viewportHeight);
  if (distanceFromBottom <= footerClearancePx) {
    return false;
  }
  return scrollingUp || isIdlePaused;
}

export interface HeroExpansionMetrics {
  scale: number;
  borderRadiusPx: number;
}

export function evaluateHeroExpansion(
  progress: number,
  options?: {
    startScale?: number;
    endScale?: number;
    startRadiusPx?: number;
    expandEndProgress?: number;
    radiusFlattenStart?: number;
  }
): HeroExpansionMetrics {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  const startScale = options?.startScale ?? 0.8;
  const endScale = options?.endScale ?? 1;
  const startRadiusPx = options?.startRadiusPx ?? 20;
  const expandEndProgress = options?.expandEndProgress ?? 0.4;
  const radiusFlattenStart = options?.radiusFlattenStart ?? 0.24;

  const scaleT = Math.min(1, Math.max(0, clamped / Math.max(0.01, expandEndProgress)));
  const scale = Number((startScale + (endScale - startScale) * scaleT).toFixed(4));

  const radiusSpan = Math.max(0.01, expandEndProgress - radiusFlattenStart);
  const radiusT = Math.min(1, Math.max(0, (clamped - radiusFlattenStart) / radiusSpan));
  const borderRadiusPx = Number((startRadiusPx * (1 - radiusT)).toFixed(2));

  return { scale, borderRadiusPx };
}

export function pruneRateLimitBuckets(
  buckets: Map<string, number[]>,
  nowMs: number,
  windowMs: number = 60_000
): number {
  const cutoff = nowMs - windowMs;
  let removed = 0;
  for (const [key, timestamps] of buckets.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      buckets.delete(key);
      removed++;
    } else if (active.length !== timestamps.length) {
      buckets.set(key, active);
    }
  }
  return removed;
}

export type ContactDispatchPayload =
  | {
      mode: 'brief';
      referenceId: string;
      submittedAt: string;
      name: string;
      email: string;
      organization: string;
      projectType: string;
      budget: string;
      message: string;
      subject: string;
      textBody: string;
    }
  | {
      mode: 'audit';
      referenceId: string;
      submittedAt: string;
      auditUrl: string;
      focus: string;
      subject: string;
      textBody: string;
    }
  | {
      mode: 'career';
      referenceId: string;
      submittedAt: string;
      name: string;
      email: string;
      role: string;
      portfolioUrl: string;
      note: string;
      subject: string;
      textBody: string;
    };

export function buildContactDispatchPayload(
  input:
    | {
        mode: 'brief';
        referenceId: string;
        submittedAt: string;
        brief: ProjectBriefInput;
      }
    | {
        mode: 'audit';
        referenceId: string;
        submittedAt: string;
        auditUrl: string;
        focus: string;
      }
    | {
        mode: 'career';
        referenceId: string;
        submittedAt: string;
        name: string;
        email: string;
        role: string;
        portfolioUrl: string;
        note: string;
      }
): ContactDispatchPayload {
  if (input.mode === 'audit') {
    const subject = `[Free Audit ${input.referenceId}] ${input.auditUrl}`;
    const textBody = [
      `Reference: ${input.referenceId}`,
      `Mode: Free Site Audit`,
      `URL: ${input.auditUrl}`,
      `Primary Focus: ${input.focus}`,
      `Submitted At: ${input.submittedAt}`,
    ].join('\n');
    return {
      mode: 'audit',
      referenceId: input.referenceId,
      submittedAt: input.submittedAt,
      auditUrl: input.auditUrl,
      focus: input.focus,
      subject,
      textBody,
    };
  }

  if (input.mode === 'career') {
    const subject = `[Career ${input.referenceId}] ${input.role} — ${input.name}`;
    const textBody = [
      `Reference: ${input.referenceId}`,
      `Mode: Open Application`,
      `Role: ${input.role}`,
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Portfolio URL: ${input.portfolioUrl}`,
      `Shipped Work Note: ${input.note}`,
      `Submitted At: ${input.submittedAt}`,
    ].join('\n');
    return {
      mode: 'career',
      referenceId: input.referenceId,
      submittedAt: input.submittedAt,
      name: input.name,
      email: input.email,
      role: input.role,
      portfolioUrl: input.portfolioUrl,
      note: input.note,
      subject,
      textBody,
    };
  }

  const program = getProgramBySlug(input.brief.projectType);
  const programLabel = program ? program.title : input.brief.projectType;
  const subject = `[Project Brief ${input.referenceId}] ${programLabel} (${input.brief.budget})`;
  const textBody = [
    `Reference: ${input.referenceId}`,
    `Mode: Project Scoping Brief`,
    `Capability: ${programLabel}`,
    `Budget: ${input.brief.budget}`,
    `Name: ${input.brief.name}`,
    `Email: ${input.brief.email}`,
    `Organization: ${input.brief.organization || 'Not provided'}`,
    `Message: ${input.brief.message}`,
    `Submitted At: ${input.submittedAt}`,
  ].join('\n');
  return {
    mode: 'brief',
    referenceId: input.referenceId,
    submittedAt: input.submittedAt,
    name: input.brief.name,
    email: input.brief.email,
    organization: input.brief.organization,
    projectType: programLabel,
    budget: input.brief.budget,
    message: input.brief.message,
    subject,
    textBody,
  };
}

export { STUDIO_FAQS };
