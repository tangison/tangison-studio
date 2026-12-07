import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CASE_STUDIES,
  JOINT_VENTURE_PARTNERS,
  PROGRAMS,
  SHOWREEL_CHAPTERS,
  TANGISON_CONTACT,
  TRUSTED_CLIENTS,
} from '../data/studioData';
import {
  buildFunnelWhatsAppSummary,
  buildWhatsAppUrl,
  createCookieConsentRecord,
  filterCaseStudies,
  filterPrograms,
  getAdjacentCaseStudy,
  getDocumentMetaForState,
  getNextSlideIndex,
  parseCookieConsentRecord,
  parseUrlState,
  serializePathRoute,
  validateAuditInput,
  validateFunnelStep,
  validateWhatsAppMessage,
} from './studioLogic';

test('hero showcase chapters use fresh WebP collages with descriptive captions for alt text', () => {
  assert.ok(SHOWREEL_CHAPTERS.length >= 4);
  assert.ok(
    SHOWREEL_CHAPTERS.every(
      (chap) =>
        chap.imageUrl.startsWith('/src/assets/images/') &&
        chap.imageUrl.endsWith('.webp') &&
        chap.caption.length > 25
    )
  );
});

test('trusted clients use SVG landscape logos (including Mendozer and Liger Tours), exclude Petrocor, and expose real downloaded assets', () => {
  assert.equal(TRUSTED_CLIENTS.length, 8);
  assert.equal(TRUSTED_CLIENTS.some((c) => c.id === 'petrocor'), false);
  assert.ok(TRUSTED_CLIENTS.some((c) => c.id === 'mendozer'));
  assert.ok(TRUSTED_CLIENTS.some((c) => c.id === 'liger-tours'));
  assert.ok(
    TRUSTED_CLIENTS.every(
      (c) => c.logoUrl.startsWith('/src/assets/logos/') && c.logoUrl.endsWith('.svg')
    )
  );
  assert.equal(CASE_STUDIES.some((c) => c.slug === 'petrocor'), false);
  assert.ok(
    CASE_STUDIES.every(
      (c) => c.imageUrl.startsWith('/src/assets/images/client_') && c.imageUrl.endsWith('.webp')
    )
  );
});

test('joint venture partners expose Tangison Technologies, Oryx Institute, and studio.oryxinstitute.org backlinks', () => {
  assert.equal(JOINT_VENTURE_PARTNERS.length, 2);
  assert.equal(TANGISON_CONTACT.oryxStudioUrl, 'https://studio.oryxinstitute.org');
  assert.ok(JOINT_VENTURE_PARTNERS.some((p) => p.url.startsWith('https://tangison.com') && p.logoUrl.endsWith('tangison-technologies.svg')));
  assert.ok(JOINT_VENTURE_PARTNERS.some((p) => p.url.startsWith('https://oryxinstitute.org') && p.studioMirrorUrl === 'https://studio.oryxinstitute.org' && p.logoUrl.endsWith('oryx-institute.svg')));
});

test('filterCaseStudies returns all 10 ordered Tangison case studies for All and narrows by discipline', () => {
  assert.equal(filterCaseStudies(CASE_STUDIES, 'All').length, 10);
  const platforms = filterCaseStudies(CASE_STUDIES, 'Digital Platform');
  assert.equal(platforms.length, 4);
  assert.ok(platforms.some((c) => c.slug === 'big-brother-guesthouse'));
  assert.ok(platforms.some((c) => c.slug === 'kalinasho'));
  assert.ok(platforms.some((c) => c.slug === 'smarth2o'));
});

test('filterPrograms returns all 11 Tangison capabilities and matches Intelligence keyword', () => {
  assert.equal(filterPrograms(PROGRAMS, '').length, 11);
  const matched = filterPrograms(PROGRAMS, 'intelligence');
  assert.ok(matched.length >= 2);
  assert.ok(matched.some((p) => p.slug === 'add-intelligence'));
  assert.ok(matched.some((p) => p.slug === 'own-the-infrastructure'));
});

test('getNextSlideIndex wraps forward and backward cleanly', () => {
  assert.equal(getNextSlideIndex(0, 4, 'next'), 1);
  assert.equal(getNextSlideIndex(3, 4, 'next'), 0);
  assert.equal(getNextSlideIndex(0, 4, 'prev'), 3);
});

test('getAdjacentCaseStudy wraps around from last study back to first', () => {
  const lastSlug = CASE_STUDIES[CASE_STUDIES.length - 1].slug;
  const result = getAdjacentCaseStudy(lastSlug, CASE_STUDIES);
  assert.equal(result.current?.slug, lastSlug);
  assert.equal(result.next?.slug, CASE_STUDIES[0].slug);
});

test('validateWhatsAppMessage & buildWhatsAppUrl format pre-filled links cleanly', () => {
  assert.equal(validateWhatsAppMessage('').valid, false);
  assert.equal(validateWhatsAppMessage('hi').valid, false);
  assert.equal(validateWhatsAppMessage('Need a website rebuild').valid, true);
  const url = buildWhatsAppUrl('Hello Tangison Studio');
  assert.ok(url.startsWith('https://wa.me/264853411522?text='));
  assert.ok(url.includes(encodeURIComponent('Hello Tangison Studio')));
});

test('validateFunnelStep validates multi-step project conversion inputs and formats summary URL', () => {
  const base = {
    pillar: 'Studio + Intelligence' as const,
    programSlug: 'find-your-position',
    timeline: 'Standard build: 4 to 8 weeks',
    budget: 'N$ 35k to N$ 80k',
    name: '',
    email: 'invalid-email',
    company: '',
    brief: 'too short',
  };

  assert.equal(validateFunnelStep(1, base).valid, true);
  assert.equal(validateFunnelStep(2, base).valid, true);

  const step3Fail = validateFunnelStep(3, base);
  assert.equal(step3Fail.valid, false);
  assert.ok(step3Fail.errors.name);
  assert.ok(step3Fail.errors.email);
  assert.ok(step3Fail.errors.company);
  assert.ok(step3Fail.errors.brief);

  const validFull = {
    ...base,
    name: 'Ndapewa Shikongo',
    email: 'ndapewa@oryxinstitute.org',
    company: 'Oryx Institute',
    brief: 'We are rebuilding our admissions platform and adding an applied student assistant.',
  };
  assert.equal(validateFunnelStep(3, validFull).valid, true);

  const waUrl = buildFunnelWhatsAppSummary(validFull);
  assert.ok(waUrl.startsWith('https://wa.me/264853411522?text='));
  assert.ok(waUrl.includes('Oryx%20Institute'));
});

test('parseUrlState resolves compliance routes, aliases, and unknown paths to not-found', () => {
  assert.deepEqual(parseUrlState(['privacy']), { route: { page: 'legal', slug: 'privacy' }, modal: null });
  assert.deepEqual(parseUrlState(['privacy-policy']), { route: { page: 'legal', slug: 'privacy' }, modal: null });
  assert.deepEqual(parseUrlState(['terms-of-service']), { route: { page: 'legal', slug: 'terms' }, modal: null });
  assert.deepEqual(parseUrlState(['cookies']), { route: { page: 'legal', slug: 'cookies' }, modal: null });
  assert.deepEqual(parseUrlState(['cookie-policy']), { route: { page: 'legal', slug: 'cookies' }, modal: null });
  assert.deepEqual(parseUrlState(['refund-policy']), { route: { page: 'legal', slug: 'refund-policy' }, modal: null });
  assert.deepEqual(parseUrlState(['policy']), { route: { page: 'legal', slug: 'refund-policy' }, modal: null });

  assert.deepEqual(parseUrlState(['brand']), { route: { page: 'home' }, modal: 'brand' });
  assert.deepEqual(parseUrlState(['about']), { route: { page: 'home' }, modal: 'careers' });
  assert.deepEqual(parseUrlState(['careers']), { route: { page: 'home' }, modal: 'careers' });

  assert.deepEqual(parseUrlState(['case-studies', 'big-brother-guesthouse']), {
    route: { page: 'case-studies', slug: 'big-brother-guesthouse' },
    modal: null,
  });
  assert.deepEqual(parseUrlState(['case-studies', 'unknown-slug']), {
    route: { page: 'not-found', attemptedPath: '/case-studies/unknown-slug' },
    modal: null,
  });
  assert.deepEqual(parseUrlState(['programs', 'unknown-program']), {
    route: { page: 'not-found', attemptedPath: '/programs/unknown-program' },
    modal: null,
  });
  assert.deepEqual(parseUrlState(['nonexistent-page']), {
    route: { page: 'not-found', attemptedPath: '/nonexistent-page' },
    modal: null,
  });

  assert.equal(serializePathRoute({ page: 'legal', slug: 'refund-policy' }), '/refund-policy');
  assert.equal(serializePathRoute({ page: 'not-found', attemptedPath: '/missing' }), '/missing');
});

test('getDocumentMetaForState updates canonical path and title across compliance and 404 states', () => {
  const cookiesMeta = getDocumentMetaForState({ page: 'legal', slug: 'cookies' }, null);
  assert.equal(cookiesMeta.canonicalPath, '/cookies');
  assert.ok(cookiesMeta.title.includes('Cookie Policy'));

  const notFoundMeta = getDocumentMetaForState({ page: 'not-found', attemptedPath: '/missing' }, null);
  assert.ok(notFoundMeta.title.includes('404'));
});

test('validateAuditInput normalizes domains cleanly and rejects malformed inputs', () => {
  assert.equal(validateAuditInput('').valid, false);
  assert.equal(validateAuditInput('localhost').valid, false);
  const okBare = validateAuditInput('studio.tangison.com');
  assert.equal(okBare.valid, true);
  assert.equal(okBare.normalizedUrl, 'https://studio.tangison.com/');
  const okHttps = validateAuditInput('https://oryxinstitute.org/programs');
  assert.equal(okHttps.valid, true);
});

test('cookie consent record creation and parsing round-trips securely', () => {
  const raw = createCookieConsentRecord('accepted', '2026-12-06T12:00:00.000Z');
  const parsed = parseCookieConsentRecord(raw);
  assert.deepEqual(parsed, { decision: 'accepted', updatedAt: '2026-12-06T12:00:00.000Z' });
  assert.equal(parseCookieConsentRecord('not-json'), null);
  assert.equal(parseCookieConsentRecord('{"decision":"unknown"}'), null);
});
