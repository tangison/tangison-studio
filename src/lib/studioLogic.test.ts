import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CASE_STUDIES, LIVE_CLIENT_DOMAINS } from '../content/cases';
import { INSIGHT_STORIES } from '../content/insights';
import { PROGRAMS, PROGRAM_FAQS } from '../content/programs';
import {
  DESIGN_TOKENS,
  JOINT_VENTURE_PARTNERS,
  JV_HOST,
  LEADERSHIP_PROFILES,
  PRICING_SPEC_MATRIX,
  PRICING_TIERS,
  SHOWREEL_CHAPTERS,
  STUDIO_FAQS,
  TANGISON_CONTACT,
  TRUSTED_CLIENTS,
  getSameAsUrls,
} from './site';
import { readWorkManifest } from './workManifest';
import {
  BRIEF_BUDGET_OPTIONS,
  HTTP_ERROR_SPECS,
  buildBriefWhatsAppSummary,
  buildWhatsAppUrl,
  calculateScrollDurationSec,
  clampScrollOffset,
  contrastRatio,
  createCookieConsentRecord,
  evaluateSlidingWindowRateLimit,
  filterCaseStudies,
  filterFaqs,
  filterInsights,
  filterPrograms,
  filterWorkBySector,
  getAdjacentCaseStudy,
  getHttpErrorSpec,
  getLogoSurfaceClasses,
  getNextSlideIndex,
  getRelatedWorkClients,
  getWorkHeroMedia,
  getWorkSectors,
  isHoneypotTriggered,
  isLargeBentoTile,
  paginateItems,
  parseCookieConsentRecord,
  sanitizeContactText,
  sortWorkByVisualStrength,
  validateAuditInput,
  validateProjectBrief,
  validateWhatsAppMessage,
} from './studioLogic';

test('JV_HOST is enabled with studio.oryxinstitute.org across partners and sameAs schema', () => {
  assert.equal(JV_HOST.enabled, true);
  assert.equal(JV_HOST.url, 'https://studio.oryxinstitute.org');
  assert.equal(TANGISON_CONTACT.oryxStudioUrl, 'https://studio.oryxinstitute.org');
  assert.ok(getSameAsUrls().includes('https://studio.oryxinstitute.org'));
  assert.equal(JOINT_VENTURE_PARTNERS.length, 2);
  assert.ok(
    JOINT_VENTURE_PARTNERS.every(
      (p) => p.logoUrl.startsWith('/logos/') && p.logoUrl.endsWith('.svg') && p.logoWidth > 0 && p.logoHeight > 0
    )
  );
});

test('WCAG AA contrast tokens pass 4.5:1 on Warm Paper and white-on-teal', () => {
  assert.equal(DESIGN_TOKENS.studioTeal, '#0f766e');
  assert.equal(DESIGN_TOKENS.mutedInk, '#5e5855');
  assert.ok(contrastRatio(DESIGN_TOKENS.studioTeal, DESIGN_TOKENS.warmPaper) >= 4.5);
  assert.ok(contrastRatio('#ffffff', DESIGN_TOKENS.studioTeal) >= 4.5);
  assert.ok(contrastRatio(DESIGN_TOKENS.mutedInk, DESIGN_TOKENS.warmPaper) >= 4.5);
  assert.ok(contrastRatio(DESIGN_TOKENS.espressoInk, DESIGN_TOKENS.warmPaper) >= 15);
});

test('All pricing brackets use clean From N$ phrasing with zero bare < characters', () => {
  assert.equal(PRICING_TIERS.length, 4);
  assert.deepEqual(
    PRICING_TIERS.map((t) => t.priceLabel),
    ['From N$ 4,500', 'From N$ 10,500', 'From N$ 24,000', 'From N$ 45,000+']
  );
  assert.ok(PRICING_TIERS.every((t) => !t.priceLabel.includes('<') && !t.summary.includes('<')));
  assert.ok(PRICING_TIERS.every((t) => t.deliverablesIncluded.length >= 4 && t.supportSla.length > 0));
  assert.ok(PRICING_SPEC_MATRIX.length >= 6);
  assert.ok(BRIEF_BUDGET_OPTIONS.every((opt) => !opt.includes('<')));
  assert.ok(PROGRAM_FAQS.every((f) => !f.answer.includes('<') && !f.question.includes('<')));
});

test('Case studies enforce Withheld — reference on file outcomes, null quotes, and exact 960x676 WebP paths', () => {
  assert.equal(CASE_STUDIES.length, 11);
  assert.equal(CASE_STUDIES.some((c) => c.slug === 'petrocor'), false);
  assert.equal(CASE_STUDIES.some((c) => c.slug === 'gods-hope-kitchen'), true);
  for (const study of CASE_STUDIES) {
    assert.ok(study.imageUrl.startsWith('/images/clients/') && study.imageUrl.endsWith('.webp'));
    assert.equal(study.imageWidth, 960);
    assert.equal(study.imageHeight, 676);
    assert.equal(study.quote, null);
    assert.ok(study.outcomes.length >= 2);
    assert.ok(study.outcomes.every((o) => o.value === 'Withheld — reference on file'));
  }
  assert.equal(LIVE_CLIENT_DOMAINS.length, 17);
  const caseHosts = new Set(
    CASE_STUDIES.map((c) => (c.liveUrl ? new URL(c.liveUrl).hostname.replace(/^www\./, '') : ''))
  );
  assert.ok(
    LIVE_CLIENT_DOMAINS.every(
      (d) =>
        d.url.startsWith('https://') &&
        !caseHosts.has(new URL(d.url).hostname.replace(/^www\./, ''))
    )
  );
});

test('Trusted clients, hero showcase, and leadership profiles carry valid dimensions and URLs', () => {
  assert.equal(TRUSTED_CLIENTS.length, 8);
  assert.ok(
    TRUSTED_CLIENTS.every(
      (c) => c.logoUrl.startsWith('/logos/') && c.logoUrl.endsWith('.svg') && c.width > 0 && c.height > 0
    )
  );
  assert.ok(SHOWREEL_CHAPTERS.length >= 4);
  assert.ok(
    SHOWREEL_CHAPTERS.every(
      (s) =>
        s.imageUrl.startsWith('/images/studio/') &&
        s.imageUrl.endsWith('.webp') &&
        s.width > 0 &&
        s.height > 0 &&
        s.caption.length > 25
    )
  );
  assert.equal(INSIGHT_STORIES.length, 4);
  assert.ok(
    INSIGHT_STORIES.every(
      (n) =>
        n.imageUrl.startsWith('/images/studio/') &&
        n.publishedIso.length === 10 &&
        n.updatedAt.length === 10
    )
  );
  assert.equal(LEADERSHIP_PROFILES.length, 3);
  assert.ok(
    LEADERSHIP_PROFILES.every((l) => l.imageUrl.startsWith('https://images.unsplash.com/'))
  );
});

test('filterCaseStudies, filterPrograms, filterInsights, filterFaqs, and paginateItems work accurately', () => {
  assert.equal(filterCaseStudies(CASE_STUDIES, 'All').length, 11);
  assert.equal(filterCaseStudies(CASE_STUDIES, 'Digital Platform').length, 5);
  assert.equal(filterPrograms(PROGRAMS, '').length, 11);
  assert.ok(filterPrograms(PROGRAMS, 'intelligence').some((p) => p.slug === 'own-the-infrastructure'));

  assert.equal(filterInsights(INSIGHT_STORIES, 'All', '').length, 4);
  assert.equal(filterInsights(INSIGHT_STORIES, 'Intelligence', '').length, 1);
  assert.equal(filterInsights(INSIGHT_STORIES, 'Studio Notes', 'oryx').length, 1);

  assert.equal(filterFaqs(STUDIO_FAQS, 'All', '').length, STUDIO_FAQS.length);
  assert.ok(filterFaqs(STUDIO_FAQS, 'Pricing & Billing', '').length >= 2);
  assert.ok(filterFaqs(STUDIO_FAQS, 'All', 'WhatsApp').length >= 1);

  const page1 = paginateItems(INSIGHT_STORIES, 1, 2);
  const page2 = paginateItems(INSIGHT_STORIES, 2, 2);
  assert.equal(page1.totalPages, 2);
  assert.equal(page1.items.length, 2);
  assert.equal(page2.currentPage, 2);
  assert.notEqual(page1.items[0].slug, page2.items[0].slug);
});

test('getNextSlideIndex and getAdjacentCaseStudy wrap cleanly', () => {
  assert.equal(getNextSlideIndex(3, 4, 'next'), 0);
  assert.equal(getNextSlideIndex(0, 4, 'prev'), 3);
  const adj = getAdjacentCaseStudy(CASE_STUDIES[CASE_STUDIES.length - 1].slug, CASE_STUDIES);
  assert.equal(adj.next?.slug, CASE_STUDIES[0].slug);
});

test('validateProjectBrief, sanitizeContactText, honeypot, and sliding-window rate limiter behave safely', () => {
  assert.equal(sanitizeContactText('  hello\u0000\nworld  ', 20), 'hello world');
  assert.equal(sanitizeContactText(12345), '');
  assert.equal(isHoneypotTriggered(''), false);
  assert.equal(isHoneypotTriggered('   '), false);
  assert.equal(isHoneypotTriggered('spam-bot-value'), true);

  const buckets = new Map<string, number[]>();
  const now = 1_700_000_000_000;
  for (let i = 0; i < 3; i++) {
    const res = evaluateSlidingWindowRateLimit(buckets, '127.0.0.1', now + i * 100, 3, 60_000);
    assert.equal(res.allowed, true);
  }
  const blocked = evaluateSlidingWindowRateLimit(buckets, '127.0.0.1', now + 500, 3, 60_000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 1);

  const unblockedLater = evaluateSlidingWindowRateLimit(buckets, '127.0.0.1', now + 61_000, 3, 60_000);
  assert.equal(unblockedLater.allowed, true);

  const invalid = validateProjectBrief({
    name: '',
    email: 'bad',
    organization: '',
    projectType: '',
    budget: '',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.projectType);
  assert.ok(invalid.errors.budget);
  assert.ok(invalid.errors.message);

  const valid = {
    name: 'Ndapewa Shikongo',
    email: 'ndapewa@oryxinstitute.org',
    organization: 'Oryx Institute',
    projectType: 'launch-the-platform',
    budget: 'Growth / Full Build: From N$ 10,500',
    message: 'We need a clean admissions website with WhatsApp routing.',
  };
  assert.equal(validateProjectBrief(valid).valid, true);
  const waUrl = buildBriefWhatsAppSummary(valid);
  assert.ok(waUrl.startsWith('https://wa.me/264853411522?text='));
  assert.ok(waUrl.includes(encodeURIComponent('From N$ 10,500')));
});

test('HTTP_ERROR_SPECS defines all 12 standard error codes with action hints', () => {
  const expectedCodes = [400, 401, 403, 404, 405, 408, 429, 500, 501, 502, 503, 504];
  for (const code of expectedCodes) {
    assert.ok(HTTP_ERROR_SPECS[code], `Missing HTTP_ERROR_SPECS entry for ${code}`);
    assert.equal(getHttpErrorSpec(code).code, code);
    assert.ok(HTTP_ERROR_SPECS[code].heading.length > 10);
  }
  assert.equal(getHttpErrorSpec(999).code, 500);
});

test('validateWhatsAppMessage, validateAuditInput, and cookie consent helpers work cleanly', () => {
  assert.equal(validateWhatsAppMessage('hi').valid, false);
  assert.equal(validateWhatsAppMessage('Project inquiry').valid, true);
  assert.ok(buildWhatsAppUrl('Hello').startsWith('https://wa.me/264853411522?text='));

  assert.equal(validateAuditInput('').valid, false);
  assert.equal(validateAuditInput('studio.tangison.com').normalizedUrl, 'https://studio.tangison.com/');

  const raw = createCookieConsentRecord('accepted', '2026-12-07T12:00:00.000Z');
  assert.deepEqual(parseCookieConsentRecord(raw), {
    decision: 'accepted',
    updatedAt: '2026-12-07T12:00:00.000Z',
  });
});

test('site ships Inter only across source, docs, and compiled Next.js CSS', () => {
  const root = process.cwd();
  const fontsSource = fs.readFileSync(path.join(root, 'src/app/fonts.ts'), 'utf8');
  const globalsCss = fs.readFileSync(path.join(root, 'src/app/globals.css'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8');
  const agentsMd = fs.readFileSync(path.join(root, 'public/AGENTS.md'), 'utf8');
  const brandPage = fs.readFileSync(path.join(root, 'src/app/brand/page.tsx'), 'utf8');

  assert.match(fontsSource, /Inter\s*\(/);
  assert.match(globalsCss, /--font-inter/);
  assert.match(llmsTxt, /Inter/);
  assert.match(agentsMd, /Inter/);
  assert.match(brandPage, /Inter/);

  for (const content of [fontsSource, globalsCss, llmsTxt, agentsMd, brandPage]) {
    assert.equal(/grotesk|dm[- ]?sans/i.test(content), false);
  }

  assert.equal(fs.existsSync(path.join(root, 'dist')), false);
  assert.equal(fs.existsSync(path.join(root, 'src/app/fonts')), false);

  const chunksDir = path.join(root, '.next/static/chunks');
  if (fs.existsSync(chunksDir)) {
    const cssFiles = fs.readdirSync(chunksDir).filter((f) => f.endsWith('.css'));
    assert.ok(cssFiles.length > 0, 'Expected compiled CSS chunk in .next/static/chunks');
    const combinedCss = cssFiles
      .map((f) => fs.readFileSync(path.join(chunksDir, f), 'utf8'))
      .join('\n');
    assert.equal(/grotesk|dm[- ]?sans/i.test(combinedCss), false);
    assert.match(combinedCss, /font-family:\s*['"]?Inter/i);
  }
});

test('public/work/manifest.json contains all 28 live clients with valid local assets and captures on disk', () => {
  const root = process.cwd();
  const manifest = readWorkManifest();
  assert.equal(manifest.totalClients, 28);
  assert.equal(manifest.clients.length, 28);

  const featuredCount = manifest.clients.filter((c) => c.featured).length;
  assert.equal(featuredCount, 11);

  for (const client of manifest.clients) {
    assert.match(client.accentHex, /^#[0-9a-fA-F]{6}$/);
    if (client.logo.path) {
      const absLogo = path.join(root, 'public', client.logo.path);
      assert.ok(fs.existsSync(absLogo), `Missing logo file for ${client.slug}: ${client.logo.path}`);
      assert.ok(client.logo.width > 0 && client.logo.height > 0);
    }
    assert.ok(client.captures.fold && client.captures.full && client.captures.mobileFull);
    for (const cap of [client.captures.fold, client.captures.full, client.captures.mobileFull]) {
      const absCap = path.join(root, 'public', cap.path);
      assert.ok(fs.existsSync(absCap), `Missing capture for ${client.slug}: ${cap.path}`);
      assert.ok(cap.width > 0 && cap.height > 0);
    }
    for (const asset of client.assets) {
      const absAsset = path.join(root, 'public', asset.path);
      assert.ok(fs.existsSync(absAsset), `Missing hero asset for ${client.slug}: ${asset.path}`);
      assert.ok(asset.width > 0 && asset.height > 0);
    }
    assert.ok(getWorkHeroMedia(client)?.path.startsWith('/work/'));
  }
});

test('Visual gallery sorting, sector filtering, luminance surfaces, and BrowserFrame scroll math behave predictably', () => {
  const manifest = readWorkManifest();
  const sorted = sortWorkByVisualStrength(manifest.clients);
  assert.equal(sorted.length, 28);
  assert.notEqual(
    sorted.map((c) => c.slug).join(','),
    [...manifest.clients].sort((a, b) => a.name.localeCompare(b.name)).map((c) => c.slug).join(',')
  );
  assert.equal(isLargeBentoTile(0, 'All'), true);
  assert.equal(isLargeBentoTile(2, 'All'), true);
  assert.equal(isLargeBentoTile(3, 'All'), false);
  assert.equal(isLargeBentoTile(0, 'Hospitality & Dining'), false);

  const sectors = getWorkSectors(sorted);
  assert.equal(sectors[0], 'All');
  assert.ok(sectors.length <= 8);
  assert.ok(sectors.includes('Hospitality & Dining'));
  assert.ok(filterWorkBySector(sorted, 'Hospitality & Dining').length >= 2);
  assert.equal(filterWorkBySector(sorted, 'Nonexistent Sector').length, 0);

  assert.equal(calculateScrollDurationSec(600, 600), 8);
  assert.equal(calculateScrollDurationSec(12000, 600), 14);
  const mid = calculateScrollDurationSec(3000, 600);
  assert.ok(mid >= 8 && mid <= 14);

  assert.equal(clampScrollOffset(-50, 900), 0);
  assert.equal(clampScrollOffset(1200, 900), 900);
  assert.equal(clampScrollOffset(320, 900), 320);

  const lightLogo = getLogoSurfaceClasses({
    path: '/work/c4-restaurant/logo.svg',
    type: 'svg',
    width: 300,
    height: 93,
    luminance: 'light',
    variantRecommendation: 'dark-on-light',
    found: true,
  });
  assert.ok(lightLogo.surfaceClass.includes('bg-[#140700]'));

  const related = getRelatedWorkClients('big-brother-guesthouse', sorted, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((r) => r.slug !== 'big-brother-guesthouse'));
});
