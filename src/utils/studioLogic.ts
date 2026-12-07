import {
  CASE_STUDIES,
  CaseStudyDiscipline,
  CaseStudyItem,
  INSIGHT_STORIES,
  PROGRAMS,
  ProgramItem,
  TANGISON_CONTACT,
} from '../data/studioData';
import type { AppRoute, LegalPolicySlug } from '../components/Header';
import type { StudioModalType } from '../components/MenuOverlay';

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

export interface FunnelInput {
  pillar: 'Studio' | 'Intelligence' | 'Studio + Intelligence';
  programSlug: string;
  timeline: string;
  budget: string;
  name: string;
  email: string;
  company: string;
  brief: string;
}

export interface FunnelValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof FunnelInput, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateFunnelStep(step: 1 | 2 | 3, input: FunnelInput): FunnelValidationResult {
  const errors: Partial<Record<keyof FunnelInput, string>> = {};

  if (step === 1) {
    if (!input.pillar) {
      errors.pillar = 'Select a studio track.';
    }
    if (!input.programSlug) {
      errors.programSlug = 'Choose a capability to focus on.';
    }
  } else if (step === 2) {
    if (!input.timeline.trim()) {
      errors.timeline = 'Select a target timeline.';
    }
    if (!input.budget.trim()) {
      errors.budget = 'Select an investment tier.';
    }
  } else if (step === 3) {
    if (!input.name.trim()) {
      errors.name = 'Your name is required.';
    }
    if (!input.email.trim()) {
      errors.email = 'A work email is required.';
    } else if (!EMAIL_REGEX.test(input.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    if (!input.company.trim()) {
      errors.company = 'Organization name is required.';
    }
    if (!input.brief.trim() || input.brief.trim().length < 15) {
      errors.brief = 'Write at least 15 characters on what you want to build.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildFunnelWhatsAppSummary(input: FunnelInput): string {
  const program = getProgramBySlug(input.programSlug);
  const lines = [
    `Hello The Tangison Studio, new project inquiry:`,
    `Track: ${input.pillar}`,
    `Capability: ${program ? program.title : input.programSlug}`,
    `Timeline: ${input.timeline} | Budget: ${input.budget}`,
    `From: ${input.name} (${input.company}, ${input.email})`,
    `Brief: ${input.brief}`,
  ];
  return buildWhatsAppUrl(lines.join('\n'));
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

export function parseUrlState(segments: string[]): {
  route: AppRoute;
  modal: StudioModalType;
} {
  if (segments.length === 0) {
    return { route: { page: 'home' }, modal: null };
  }

  const [first, second] = segments;

  if (first === 'brand') {
    return { route: { page: 'home' }, modal: 'brand' };
  }
  if (first === 'about' || first === 'careers') {
    return { route: { page: 'home' }, modal: 'careers' };
  }
  if (first === 'audit') {
    return { route: { page: 'home' }, modal: 'audit' };
  }
  if (first === 'contact' || first === 'inquiry') {
    return { route: { page: 'home' }, modal: 'inquiry' };
  }

  if (first === 'privacy' || first === 'privacy-policy') {
    return { route: { page: 'legal', slug: 'privacy' }, modal: null };
  }
  if (first === 'terms' || first === 'terms-of-service') {
    return { route: { page: 'legal', slug: 'terms' }, modal: null };
  }
  if (first === 'cookies' || first === 'cookie-policy') {
    return { route: { page: 'legal', slug: 'cookies' }, modal: null };
  }
  if (first === 'refund-policy' || first === 'policy') {
    return { route: { page: 'legal', slug: 'refund-policy' }, modal: null };
  }

  if (first === 'programs' || first === 'capabilities') {
    if (second && !PROGRAMS.some((p) => p.slug === second)) {
      return {
        route: { page: 'not-found', attemptedPath: `/${segments.join('/')}` },
        modal: null,
      };
    }
    return { route: { page: 'programs', slug: second }, modal: null };
  }
  if (first === 'case-studies' || first === 'cases') {
    if (second && !CASE_STUDIES.some((c) => c.slug === second)) {
      return {
        route: { page: 'not-found', attemptedPath: `/${segments.join('/')}` },
        modal: null,
      };
    }
    return { route: { page: 'case-studies', slug: second }, modal: null };
  }
  if (first === 'arts-culture' || first === 'story' || first === 'insights') {
    if (second && !INSIGHT_STORIES.some((s) => s.slug === second)) {
      return {
        route: { page: 'not-found', attemptedPath: `/${segments.join('/')}` },
        modal: null,
      };
    }
    return { route: { page: 'arts-culture', slug: second }, modal: null };
  }

  return {
    route: { page: 'not-found', attemptedPath: `/${segments.join('/')}` },
    modal: null,
  };
}

export function serializePathRoute(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '/';
    case 'programs':
      return route.slug ? `/programs/${route.slug}` : '/programs';
    case 'case-studies':
      return route.slug ? `/case-studies/${route.slug}` : '/case-studies';
    case 'arts-culture':
      return route.slug ? `/story/${route.slug}` : '/arts-culture';
    case 'legal':
      return `/${route.slug}`;
    case 'not-found':
      return route.attemptedPath ?? '/404';
  }
}

const LEGAL_META: Record<LegalPolicySlug, { title: string; description: string }> = {
  privacy: {
    title: 'Privacy Policy | The Tangison Studio',
    description:
      'Privacy commitments by Oryx Institute and Tangison Technologies covering studio.tangison.com and studio.oryxinstitute.org.',
  },
  terms: {
    title: 'Terms & Conditions | The Tangison Studio',
    description:
      'Service terms, scoping estimates, client duties, and governing law for The Tangison Studio joint venture.',
  },
  cookies: {
    title: 'Cookie Policy | The Tangison Studio',
    description:
      'Plain breakdown of essential storage, preference controls, and consent on The Tangison Studio.',
  },
  'refund-policy': {
    title: 'Refund & Cancellation Policy | The Tangison Studio',
    description:
      'Milestone billing, cancellation notice rules, scope changes, and refund timelines for The Tangison Studio.',
  },
};

export function getDocumentMetaForState(
  route: AppRoute,
  modal: StudioModalType
): { title: string; description: string; canonicalPath: string } {
  if (modal === 'brand') {
    return {
      title: 'Brand System & Joint Venture | The Tangison Studio',
      description:
        'Design tokens, Space Grotesk & DM Sans typography, and joint venture partners Tangison Technologies and Oryx Institute.',
      canonicalPath: '/brand',
    };
  }
  if (modal === 'careers') {
    return {
      title: 'About & Careers | The Tangison Studio',
      description:
        'Join The Tangison Studio in Windhoek West, a joint venture of Tangison Technologies and Oryx Institute.',
      canonicalPath: '/about',
    };
  }
  if (modal === 'inquiry' || modal === 'audit') {
    return {
      title: 'Contact & Start a Project | The Tangison Studio',
      description:
        'Scope a brand rebuild, software platform, AI workflow, or free site audit with The Tangison Studio.',
      canonicalPath: modal === 'audit' ? '/audit' : '/contact',
    };
  }

  switch (route.page) {
    case 'case-studies': {
      if (route.slug) {
        const matched = CASE_STUDIES.find((c) => c.slug === route.slug);
        if (matched) {
          return {
            title: `${matched.title} Case Study | The Tangison Studio`,
            description: matched.summary.slice(0, 158),
            canonicalPath: `/case-studies/${matched.slug}`,
          };
        }
      }
      return {
        title: 'Our Work & Case Studies | The Tangison Studio',
        description:
          'Brand systems, flagship websites, and AI software shipped across Namibia and Southern Africa.',
        canonicalPath: '/case-studies',
      };
    }
    case 'programs': {
      if (route.slug) {
        const matched = PROGRAMS.find((p) => p.slug === route.slug);
        if (matched) {
          return {
            title: `${matched.title} | Capabilities | The Tangison Studio`,
            description: matched.summary.slice(0, 158),
            canonicalPath: `/programs/${matched.slug}`,
          };
        }
      }
      return {
        title: 'Capabilities | The Tangison Studio',
        description:
          'Eleven ways The Tangison Studio helps teams sharpen positioning, ship software, and run private AI.',
        canonicalPath: '/programs',
      };
    }
    case 'arts-culture': {
      if (route.slug) {
        const matched = INSIGHT_STORIES.find((s) => s.slug === route.slug);
        if (matched) {
          return {
            title: `${matched.title} | Insights | The Tangison Studio`,
            description: matched.excerpt.slice(0, 158),
            canonicalPath: `/story/${matched.slug}`,
          };
        }
      }
      return {
        title: 'Notes & Insights | The Tangison Studio',
        description:
          'Field notes on polytechnic cohorts with Oryx Institute, private AI retrieval, naming, and domain strategy.',
        canonicalPath: '/arts-culture',
      };
    }
    case 'legal': {
      const meta = LEGAL_META[route.slug];
      return {
        ...meta,
        canonicalPath: `/${route.slug}`,
      };
    }
    case 'not-found':
      return {
        title: '404 Page Not Found | The Tangison Studio',
        description:
          'Page not found on The Tangison Studio. Return to flagship work, capabilities, insights, or direct contact.',
        canonicalPath: '/',
      };
    case 'home':
    default:
      return {
        title: 'The Tangison Studio: Brand Systems, Platforms & Intelligence',
        description:
          'Brand systems, fast platforms, and private AI in Windhoek. Joint venture of Tangison Technologies and Oryx Institute.',
        canonicalPath: '/',
      };
  }
}
