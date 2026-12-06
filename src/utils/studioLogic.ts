import {
  CASE_STUDIES,
  CaseStudyDiscipline,
  CaseStudyItem,
  PROGRAMS,
  ProgramItem,
  TANGISON_CONTACT,
} from '../data/studioData';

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
      error: 'Add a short note (4+ characters) so we can start your WhatsApp chat ready.',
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
      errors.budget = 'Select an estimated investment tier.';
    }
  } else if (step === 3) {
    if (!input.name.trim()) {
      errors.name = 'Your name is required.';
    }
    if (!input.email.trim()) {
      errors.email = 'A work or contact email is required.';
    } else if (!EMAIL_REGEX.test(input.email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    if (!input.company.trim()) {
      errors.company = 'Organization or project name is required.';
    }
    if (!input.brief.trim() || input.brief.trim().length < 15) {
      errors.brief = 'Share at least a short sentence (15+ characters) about what you want to build.';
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
    `Hello The Tangison Studio — new project inquiry:`,
    `Track: ${input.pillar}`,
    `Capability: ${program ? program.title : input.programSlug}`,
    `Timeline: ${input.timeline} | Budget: ${input.budget}`,
    `From: ${input.name} (${input.company}, ${input.email})`,
    `Brief: ${input.brief}`,
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}
