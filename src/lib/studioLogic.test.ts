import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_LIVE_CLIENTS_ROSTER,
  CASE_STUDIES,
  LIVE_CLIENT_DOMAINS,
  buildCaseStudiesCollectionJsonLd,
  buildWorkClientJsonLd,
} from '../content/cases';
import {
  EDITORIAL_PLATES,
  getEditorialPlateForSlug,
  getMasonryAspectClass,
} from './editorialImagery';
import { INSIGHT_STORIES, buildArticleJsonLd, buildInsightsCollectionJsonLd } from '../content/insights';
import {
  PROGRAMS,
  PROGRAM_FAQS,
  buildProgramServiceJsonLd,
  buildProgramsCollectionJsonLd,
} from '../content/programs';
import {
  FLAGSHIP_CAROUSEL_SLIDES,
  LINKEDIN_POSTS,
  SOCIAL_ASSET_OPTIONS,
  TWEET_THREADS,
} from '../content/social';
import { CLIENT_SOCIAL_POSTS } from '../content/clientSocial';
import {
  PUZZLE_ASSETS,
  PUZZLE_MASTER_SPECS,
  PUZZLE_PLATFORM_COPY,
  PUZZLE_QA_CHECKLIST,
  PUZZLE_TILES,
  PUZZLE_TYPE_SCALE,
} from '../content/puzzleGrid';
import { EDITORIAL_WALL_POSTERS, EDITORIAL_WALL_SHEET_SRC } from '../content/editorialWall';
import {
  DESIGN_TOKENS,
  JOINT_VENTURE_PARTNERS,
  JV_HOST,
  LEADERSHIP_PROFILES,
  OPEN_CAREERS,
  HERO_FILM,
  PRICING_SPEC_MATRIX,
  PRICING_TIERS,
  SHOWREEL_CHAPTERS,
  SITE_URL,
  STUDIO_FAQS,
  STUDIO_NAME,
  TRUSTED_CLIENTS,
  buildAboutPageAndPeopleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildJobPostingsJsonLd,
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildPricingCatalogJsonLd,
  buildRootSchemaGraphJsonLd,
  buildSchemaGraphJsonLd,
  buildWebPageJsonLd,
  buildWebsiteJsonLd,
  formatMetaDescription,
  getSameAsUrls,
} from './site';
import { readWorkManifest } from './workManifest';
import {
  BRIEF_BUDGET_OPTIONS,
  HTTP_ERROR_SPECS,
  buildBriefWhatsAppSummary,
  buildContactDispatchPayload,
  buildWhatsAppUrl,
  calculateScrollDurationSec,
  clampScrollOffset,
  contrastRatio,
  createCookieConsentRecord,
  evaluateHeadroomVisibility,
  evaluateHeroExpansion,
  evaluateScrollToTopVisibility,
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
  pruneRateLimitBuckets,
  resolvePricingBudgetOption,
  sanitizeContactText,
  sortWorkByVisualStrength,
  validateAuditInput,
  validateProjectBrief,
  validateWhatsAppMessage,
} from './studioLogic';

test('JV_HOST disables broken studio.oryxinstitute.org across partners, footer, and sameAs schema while retaining partner domains', () => {
  assert.equal(JV_HOST.enabled, false);
  assert.equal(JV_HOST.url, '');
  assert.equal(getSameAsUrls().some((u) => u.includes('studio.oryxinstitute.org')), false);
  assert.ok(getSameAsUrls().includes('https://tangison.com'));
  assert.ok(getSameAsUrls().includes('https://oryxinstitute.org'));
  assert.equal(JOINT_VENTURE_PARTNERS.length, 2);
  assert.ok(
    JOINT_VENTURE_PARTNERS.every(
      (p) =>
        !p.studioMirrorUrl.includes('studio.oryxinstitute.org') &&
        !p.studioMirrorDisplay.includes('studio.oryxinstitute.org') &&
        p.logoUrl.startsWith('/logos/') &&
        p.logoUrl.endsWith('.svg') &&
        p.logoWidth > 0 &&
        p.logoHeight > 0
    )
  );
  const footerSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/Footer.tsx'), 'utf8');
  const aboutSrc = fs.readFileSync(path.join(process.cwd(), 'src/app/about/page.tsx'), 'utf8');
  assert.equal(footerSrc.includes('studio.oryxinstitute.org'), false);
  assert.equal(aboutSrc.includes('studio.oryxinstitute.org'), false);
});

test('WCAG AA contrast tokens pass 4.5:1 on Ink/White monochrome palette and DESIGN.md documents them', () => {
  assert.equal(DESIGN_TOKENS.ink, '#1E2124');
  assert.equal(DESIGN_TOKENS.white, '#FFFFFF');
  assert.equal(DESIGN_TOKENS.surface, '#F3F3F3');
  assert.equal(DESIGN_TOKENS.surfaceSoft, '#F9F9F9');
  assert.equal(DESIGN_TOKENS.border, '#E5E5E5');
  assert.equal(DESIGN_TOKENS.muted, '#636363');
  assert.equal(DESIGN_TOKENS.mutedOnInk, '#9B9B9B');
  assert.ok(contrastRatio(DESIGN_TOKENS.ink, DESIGN_TOKENS.white) >= 15);
  assert.ok(contrastRatio(DESIGN_TOKENS.muted, DESIGN_TOKENS.white) >= 4.5);
  assert.ok(contrastRatio(DESIGN_TOKENS.muted, DESIGN_TOKENS.surface) >= 4.5);
  assert.ok(contrastRatio(DESIGN_TOKENS.mutedOnInk, DESIGN_TOKENS.ink) >= 4.5);

  const designMd = fs.readFileSync(path.join(process.cwd(), 'DESIGN.md'), 'utf8');
  assert.ok(designMd.includes('#1E2124'));
  assert.ok(designMd.includes('cubic-bezier(0.19, 1, 0.22, 1)'));
});

test('Case studies, solutions, and insights each use unique images with zero duplicates', () => {
  const caseUrls = CASE_STUDIES.map((c) => c.imageUrl);
  assert.equal(new Set(caseUrls).size, caseUrls.length);
  const allPaths = [
    ...caseUrls,
    ...PROGRAMS.map((p) => p.imageUrl),
    ...INSIGHT_STORIES.map((s) => s.imageUrl),
  ];
  assert.equal(new Set(allPaths).size, allPaths.length);
});

test('All pricing brackets use clean N$ phrasing with SME Pack starter tier and zero bare < characters', () => {
  assert.equal(PRICING_TIERS.length, 5);
  assert.deepEqual(
    PRICING_TIERS.map((t) => t.priceLabel),
    ['Starting at N$ 2,200', 'From N$ 4,500', 'From N$ 10,500', 'From N$ 24,000', 'From N$ 45,000+']
  );
  const smePack = PRICING_TIERS[0];
  assert.equal(smePack.id, 'sme-pack');
  assert.equal(smePack.name, 'SME Pack');
  assert.equal(smePack.badge, 'Starter Pack');
  assert.equal(smePack.ctaLabel, 'Book SME Pack');
  assert.equal(smePack.deliverablesIncluded.length, 4);
  assert.ok(PRICING_TIERS.every((t) => !t.priceLabel.includes('<') && !t.summary.includes('<')));
  assert.ok(PRICING_TIERS.every((t) => t.deliverablesIncluded.length >= 4 && t.supportSla.length > 0));
  assert.ok(PRICING_SPEC_MATRIX.length >= 6);
  assert.ok(PRICING_SPEC_MATRIX.every((row) => row.smePack.length > 0));
  assert.ok(BRIEF_BUDGET_OPTIONS.every((opt) => !opt.includes('<')));
  assert.ok(PROGRAM_FAQS.every((f) => !f.answer.includes('<') && !f.question.includes('<')));
  assert.equal(resolvePricingBudgetOption('sme-pack'), 'SME Pack: Starting at N$ 2,200');
  assert.equal(resolvePricingBudgetOption('unknown-tier'), undefined);
});

test('Case studies enforce Withheld — reference on file outcomes, null quotes, Truly Tours first, and styled studio plates', () => {
  const root = process.cwd();
  assert.equal(CASE_STUDIES.length, 12);
  assert.equal(CASE_STUDIES[0].slug, 'truly-tours-namibia');
  assert.equal(CASE_STUDIES[0].heightVariant, 'tall');
  assert.equal(CASE_STUDIES.some((c) => c.slug === 'petrocor'), false);
  assert.equal(CASE_STUDIES.some((c) => c.slug === 'gods-hope-kitchen'), true);
  assert.equal(CASE_STUDIES.some((c) => c.slug === 'truly-tours-namibia'), true);
  for (const study of CASE_STUDIES) {
    assert.ok(
      (study.imageUrl.startsWith('/images/clients-retouched/') ||
        study.imageUrl.startsWith('/images/studio/')) &&
        study.imageUrl.endsWith('.webp'),
      `Expected retouched client plate for ${study.slug}, got ${study.imageUrl}`
    );
    assert.ok(fs.existsSync(path.join(root, 'public', study.imageUrl)), `Missing ${study.imageUrl}`);
    assert.equal(study.imageUrl.includes('times_studio_tourism_magazine'), false);
    assert.ok(
      Math.max(study.imageWidth, study.imageHeight) >= 960 &&
        Math.min(study.imageWidth, study.imageHeight) >= 480
    );
    assert.equal(study.quote, null);
    assert.ok(study.outcomes.length >= 2);
    assert.ok(study.outcomes.every((o) => o.value === 'Withheld — reference on file'));
  }
  assert.equal(LIVE_CLIENT_DOMAINS.length, 19);
  assert.equal(ALL_LIVE_CLIENTS_ROSTER.length, 31);
  assert.equal(
    ALL_LIVE_CLIENTS_ROSTER.some((d) => d.domain === 'visyearts.com'),
    false
  );
  assert.equal(
    ALL_LIVE_CLIENTS_ROSTER.some((d) => d.domain === 'dr-hange.com'),
    true
  );
  assert.equal(
    ALL_LIVE_CLIENTS_ROSTER.some((d) => d.domain === 'emeraldspacc.com'),
    true
  );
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

test('Trusted clients, optimized hero film, editorial plates, and leadership profiles carry valid dimensions and files', () => {
  const root = process.cwd();
  assert.equal(TRUSTED_CLIENTS.length, 10);
  assert.equal(
    TRUSTED_CLIENTS.some((c) => c.id === 'truly-tours-namibia'),
    true
  );
  assert.ok(
    TRUSTED_CLIENTS.every(
      (c) =>
        (c.logoUrl.endsWith('.svg') || c.logoUrl.endsWith('.png')) &&
        fs.existsSync(path.join(root, 'public', c.logoUrl)) &&
        c.width > 0 &&
        c.height > 0
    )
  );

  const webmStat = fs.statSync(path.join(root, 'public', HERO_FILM.webmUrl));
  const mp4Stat = fs.statSync(path.join(root, 'public', HERO_FILM.mp4Url));
  const posterStat = fs.statSync(path.join(root, 'public', HERO_FILM.posterUrl));
  assert.ok(webmStat.size > 100_000 && webmStat.size < 700_000, `Expected compact WebM, got ${webmStat.size}`);
  assert.ok(mp4Stat.size > 100_000 && mp4Stat.size < 950_000, `Expected compact MP4, got ${mp4Stat.size}`);
  assert.ok(posterStat.size > 10_000 && posterStat.size < 120_000, `Expected compact poster, got ${posterStat.size}`);

  const detailSrc = fs.readFileSync(path.join(root, 'src/app/case-studies/[slug]/page.tsx'), 'utf8');
  assert.equal(detailSrc.includes('BrowserFrame'), false);

  assert.equal(getMasonryAspectClass('truly-tours-namibia', 4), 'aspect-[4/5]');
  for (const plate of Object.values(EDITORIAL_PLATES)) {
    assert.ok(fs.existsSync(path.join(root, 'public', plate.src)), `Missing plate ${plate.src}`);
  }
  const manifest = readWorkManifest();
  for (const client of manifest.clients) {
    const plate = getEditorialPlateForSlug(client.slug, client.sector);
    assert.ok(
      plate.src.startsWith('/images/clients-retouched/'),
      `Expected retouched OG plate for ${client.slug}, got ${plate.src}`
    );
    assert.ok(fs.existsSync(path.join(root, 'public', plate.src)), `Missing ${plate.src}`);
  }

  assert.ok(SHOWREEL_CHAPTERS.length >= 4);
  assert.equal(INSIGHT_STORIES.length, 5);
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
    LEADERSHIP_PROFILES.every(
      (l) =>
        l.imageUrl.startsWith('/images/studio/staff-') &&
        l.imageUrl.endsWith('.webp') &&
        fs.existsSync(path.join(process.cwd(), 'public', l.imageUrl))
    )
  );
});

test('filterCaseStudies, filterPrograms, filterInsights, filterFaqs, and paginateItems work accurately', () => {
  assert.equal(filterCaseStudies(CASE_STUDIES, 'All').length, 12);
  assert.equal(filterCaseStudies(CASE_STUDIES, 'Digital Platform').length, 6);
  assert.equal(filterPrograms(PROGRAMS, '').length, 11);
  assert.ok(filterPrograms(PROGRAMS, 'intelligence').some((p) => p.slug === 'own-the-infrastructure'));

  assert.equal(filterInsights(INSIGHT_STORIES, 'All', '').length, 5);
  assert.equal(filterInsights(INSIGHT_STORIES, 'Intelligence', '').length, 1);
  assert.equal(filterInsights(INSIGHT_STORIES, 'Studio Notes', 'oryx').length, 1);

  assert.equal(filterFaqs(STUDIO_FAQS, 'All', '').length, STUDIO_FAQS.length);
  assert.ok(filterFaqs(STUDIO_FAQS, 'Pricing & Billing', '').length >= 2);
  assert.ok(filterFaqs(STUDIO_FAQS, 'All', 'WhatsApp').length >= 1);

  const page1 = paginateItems(INSIGHT_STORIES, 1, 2);
  const page2 = paginateItems(INSIGHT_STORIES, 2, 2);
  assert.equal(page1.totalPages, 3);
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

test('site ships Radley display serif, Plus Jakarta Sans light body, and JetBrains Mono across source, docs, and config', () => {
  const root = process.cwd();
  const fontsSource = fs.readFileSync(path.join(root, 'src/app/fonts.ts'), 'utf8');
  const globalsCss = fs.readFileSync(path.join(root, 'src/app/globals.css'), 'utf8');
  const llmsTxt = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8');
  const agentsMd = fs.readFileSync(path.join(root, 'public/AGENTS.md'), 'utf8');
  const brandPage = fs.readFileSync(path.join(root, 'src/app/brand/page.tsx'), 'utf8');
  const nextConfig = fs.readFileSync(path.join(root, 'next.config.ts'), 'utf8');
  const cookieCtx = fs.readFileSync(path.join(root, 'src/components/CookieContext.tsx'), 'utf8');

  assert.match(fontsSource, /Radley\s*\(/);
  assert.match(fontsSource, /Plus_Jakarta_Sans\s*\(/);
  assert.match(fontsSource, /JetBrains_Mono\s*\(/);
  assert.match(globalsCss, /--font-radley/);
  assert.match(globalsCss, /--font-jakarta/);
  assert.match(globalsCss, /--weight-regular:\s*400/);
  assert.match(llmsTxt, /Radley/);
  assert.match(agentsMd, /Radley/);
  assert.match(brandPage, /Radley/);
  assert.match(nextConfig, /unoptimized:\s*true/);
  assert.equal(cookieCtx.includes("bannerOverride === 'open'"), true);

  for (const content of [fontsSource, globalsCss, llmsTxt, agentsMd, brandPage]) {
    assert.equal(/\bInter\b|grotesk|dm[- ]?sans/i.test(content), false);
  }

  assert.equal(fs.existsSync(path.join(root, 'dist')), false);
  assert.equal(fs.existsSync(path.join(root, 'src/app/fonts')), false);
});

test('public/work/manifest.json contains all 29 live clients with valid local assets and captures on disk', () => {
  const root = process.cwd();
  const manifest = readWorkManifest();
  assert.equal(manifest.totalClients, 29);
  assert.equal(manifest.clients.length, 29);

  const featuredCount = manifest.clients.filter((c) => c.featured).length;
  assert.equal(featuredCount, 12);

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
  assert.equal(sorted.length, 29);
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
  assert.ok(lightLogo.surfaceClass.includes('bg-ink'));

  for (const slug of ['hola-credit', 'wildpath-adventures']) {
    const client = manifest.clients.find((c) => c.slug === slug)!;
    assert.ok(
      getLogoSurfaceClasses(client.logo).surfaceClass.includes('bg-white'),
      `Expected light backing tile for opaque white icon ${slug}`
    );
  }

  const related = getRelatedWorkClients('big-brother-guesthouse', sorted, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((r) => r.slug !== 'big-brother-guesthouse'));
});

test('Favicon files use Tangison calligraphic mark instead of placeholder T icon', () => {
  const root = process.cwd();
  const iconSvg = fs.readFileSync(path.join(root, 'src/app/icon.svg'), 'utf8');
  assert.match(iconSvg, /tangison-mark/);
  assert.match(iconSvg, /M175\.5 1\.8/);
  assert.equal(iconSvg.includes('M16 18H48'), false);

  for (const rel of [
    'public/favicon.ico',
    'public/favicon.png',
    'src/app/icon.png',
    'src/app/apple-icon.png',
    'public/icon-192.png',
    'public/icon-512.png',
  ]) {
    const stat = fs.statSync(path.join(root, rel));
    assert.ok(stat.size > 500, `Expected non-empty icon asset at ${rel}`);
  }
});

test('Schema.org JSON-LD builders emit valid, accurate entities without deprecated SearchAction', () => {
  const website = buildWebsiteJsonLd() as Record<string, unknown>;
  assert.equal(website['@type'], 'WebSite');
  assert.equal('potentialAction' in website, false);

  const rootGraph = buildRootSchemaGraphJsonLd();
  assert.equal(rootGraph['@graph'].length, 2);

  const org = buildOrganizationJsonLd();
  assert.equal(org.logo['@type'], 'ImageObject');
  assert.equal(org.logo.width, 512);
  assert.equal(org.address.addressRegion, 'Khomas');

  const localBiz = buildLocalBusinessJsonLd();
  assert.equal(localBiz.geo.latitude, -22.5609);
  assert.equal(localBiz.geo.longitude, 17.0658);

  const aboutGraph = buildAboutPageAndPeopleJsonLd();
  assert.equal(aboutGraph['@graph'].length, 1 + LEADERSHIP_PROFILES.length);

  const pricing = buildPricingCatalogJsonLd();
  assert.equal(pricing.itemListElement.length, PRICING_TIERS.length);
  assert.equal(pricing.itemListElement[0].priceSpecification.priceCurrency, 'NAD');
  assert.equal(pricing.itemListElement[0].priceSpecification.minPrice, 2200);
  assert.equal(pricing.itemListElement[1].priceSpecification.minPrice, 4500);

  const manifest = readWorkManifest();
  const workCollection = buildCaseStudiesCollectionJsonLd(manifest.clients);
  assert.equal(workCollection.mainEntity.numberOfItems, 29);
  for (const client of manifest.clients) {
    const editorial = CASE_STUDIES.find((c) => c.slug === client.slug);
    const workSchema = buildWorkClientJsonLd(client, editorial);
    assert.equal(workSchema['@type'], 'CreativeWork');
    assert.equal(workSchema.image['@type'], 'ImageObject');
    assert.ok(workSchema.image.url.startsWith(SITE_URL));
    assert.equal(workSchema.image.url.endsWith('.svg'), false);
  }

  const progColl = buildProgramsCollectionJsonLd(SITE_URL, STUDIO_NAME);
  assert.equal(progColl.mainEntity.numberOfItems, PROGRAMS.length);
  const serviceSchema = buildProgramServiceJsonLd(PROGRAMS[0], SITE_URL, STUDIO_NAME);
  assert.equal(serviceSchema.offers.priceSpecification.minPrice, 4500);

  const blog = buildInsightsCollectionJsonLd();
  assert.equal(blog.blogPost.length, INSIGHT_STORIES.length);
  const articleSchema = buildArticleJsonLd(INSIGHT_STORIES[0]) as Record<string, unknown>;
  assert.equal((articleSchema.image as Record<string, unknown>)['@type'], 'ImageObject');
  assert.ok((articleSchema.wordCount as number) > 20);
  const mentions = articleSchema.mentions as Array<{ name: string }>;
  assert.ok(mentions.some((m) => m.name === 'Times Studio Namibia'));
  assert.ok(mentions.some((m) => m.name === 'Oryx Institute'));
  assert.ok(mentions.some((m) => m.name === 'Truly Tours Namibia'));
});

test('formatMetaDescription produces clean 120-160 character SEO descriptions across routes', () => {
  const manifest = readWorkManifest();
  for (const client of manifest.clients) {
    const study = CASE_STUDIES.find((c) => c.slug === client.slug);
    const desc = formatMetaDescription(
      study?.summary ??
        `${client.name} (${client.sector}) live website build in ${client.location} by The Tangison Studio.`,
      study
        ? `Built in Windhoek by The Tangison Studio for ${client.location} (${client.sector}).`
        : `Designed, engineered, and deployed in Namibia with mobile performance and direct inquiry flows.`
    );
    assert.ok(
      desc.length >= 115 && desc.length <= 160,
      `Out-of-range meta description for ${client.slug} (${desc.length}): ${desc}`
    );
  }
  for (const p of PROGRAMS) {
    const desc = formatMetaDescription(p.summary, `${p.tagline} Scoped in Windhoek from N$ 4,500.`);
    assert.ok(desc.length >= 115 && desc.length <= 160, `Program ${p.slug} desc length ${desc.length}`);
  }
  for (const s of INSIGHT_STORIES) {
    const desc = formatMetaDescription(s.excerpt, s.subtitle);
    assert.ok(desc.length >= 115 && desc.length <= 160, `Insight ${s.slug} desc length ${desc.length}`);
  }
});

test('Headroom navbar visibility and Scroll-to-Top visibility rules behave deterministically', () => {
  // Top of page: always visible
  assert.equal(
    evaluateHeadroomVisibility({ scrollY: 30, previousScrollY: 80, currentlyVisible: false }),
    true
  );
  // Downward scroll past hide threshold (90px) hides navbar
  assert.equal(
    evaluateHeadroomVisibility({ scrollY: 160, previousScrollY: 120, currentlyVisible: true }),
    false
  );
  // Slight downward jitter <= 6px preserves current visibility
  assert.equal(
    evaluateHeadroomVisibility({ scrollY: 163, previousScrollY: 160, currentlyVisible: true }),
    true
  );
  // Upward scroll reveals navbar immediately
  assert.equal(
    evaluateHeadroomVisibility({ scrollY: 140, previousScrollY: 160, currentlyVisible: false }),
    true
  );
  // Open menu or search dialog locks navbar visible
  assert.equal(
    evaluateHeadroomVisibility({
      scrollY: 320,
      previousScrollY: 100,
      currentlyVisible: false,
      menuOpen: true,
    }),
    true
  );

  // Scroll-to-Top hidden in hero (< 600px)
  assert.equal(
    evaluateScrollToTopVisibility({
      scrollY: 450,
      viewportHeight: 900,
      scrollHeight: 4000,
      scrollingUp: true,
      isIdlePaused: true,
    }),
    false
  );
  // Scroll-to-Top visible mid-page on idle pause or upward scroll
  assert.equal(
    evaluateScrollToTopVisibility({
      scrollY: 1100,
      viewportHeight: 900,
      scrollHeight: 4000,
      scrollingUp: false,
      isIdlePaused: true,
    }),
    true
  );
  assert.equal(
    evaluateScrollToTopVisibility({
      scrollY: 1100,
      viewportHeight: 900,
      scrollHeight: 4000,
      scrollingUp: true,
      isIdlePaused: false,
    }),
    true
  );
  // Scroll-to-Top hidden while actively scrolling downward
  assert.equal(
    evaluateScrollToTopVisibility({
      scrollY: 1100,
      viewportHeight: 900,
      scrollHeight: 4000,
      scrollingUp: false,
      isIdlePaused: false,
    }),
    false
  );
  // Scroll-to-Top hides near footer clearance
  assert.equal(
    evaluateScrollToTopVisibility({
      scrollY: 3000,
      viewportHeight: 900,
      scrollHeight: 4000,
      scrollingUp: true,
      isIdlePaused: true,
    }),
    false
  );
});

test('evaluateHeroExpansion interpolates scale from inset 0.80 to full-bleed 1.0 and flattens corner radius', () => {
  assert.deepEqual(evaluateHeroExpansion(0), { scale: 0.8, borderRadiusPx: 20 });
  assert.deepEqual(evaluateHeroExpansion(-0.5), { scale: 0.8, borderRadiusPx: 20 });

  const mid = evaluateHeroExpansion(0.2);
  assert.equal(mid.scale, 0.9);
  assert.equal(mid.borderRadiusPx, 20);

  const flattening = evaluateHeroExpansion(0.32);
  assert.equal(flattening.scale, 0.96);
  assert.equal(flattening.borderRadiusPx, 10);

  assert.deepEqual(evaluateHeroExpansion(0.4), { scale: 1, borderRadiusPx: 0 });
  assert.deepEqual(evaluateHeroExpansion(1), { scale: 1, borderRadiusPx: 0 });
});

test('pruneRateLimitBuckets removes stale buckets and buildContactDispatchPayload formats all modes', () => {
  const buckets = new Map<string, number[]>([
    ['stale-ip', [1000, 2000]],
    ['mixed-ip', [1000, 95_000]],
  ]);
  const removed = pruneRateLimitBuckets(buckets, 100_000, 60_000);
  assert.equal(removed, 1);
  assert.equal(buckets.has('stale-ip'), false);
  assert.deepEqual(buckets.get('mixed-ip'), [95_000]);

  const briefPayload = buildContactDispatchPayload({
    mode: 'brief',
    referenceId: 'BRF-123',
    submittedAt: '2026-12-12T08:00:00.000Z',
    brief: {
      name: 'Kagiso',
      email: 'kagiso@example.com',
      organization: 'Oryx Labs',
      projectType: 'launch-the-platform',
      budget: 'Growth / Full Build: From N$ 10,500',
      message: 'Need a multi-page launch with WhatsApp intake.',
    },
  });
  assert.match(briefPayload.subject, /\[Project Brief BRF-123\] Launch the Platform/);
  assert.match(briefPayload.textBody, /Oryx Labs/);

  const auditPayload = buildContactDispatchPayload({
    mode: 'audit',
    referenceId: 'AUD-456',
    submittedAt: '2026-12-12T08:00:00.000Z',
    auditUrl: 'https://studio.tangison.com/',
    focus: 'Speed and Technical SEO',
  });
  assert.match(auditPayload.subject, /\[Free Audit AUD-456\]/);

  const careerPayload = buildContactDispatchPayload({
    mode: 'career',
    referenceId: 'CAR-789',
    submittedAt: '2026-12-12T08:00:00.000Z',
    name: 'Tangi',
    email: 'tangi@example.com',
    role: 'Frontend Engineer',
    portfolioUrl: 'https://github.com/tangison',
    note: 'Shipped multi-page studio web systems.',
  });
  assert.match(careerPayload.subject, /\[Career CAR-789\] Frontend Engineer — Tangi/);
});

test('Pricing page is hidden from header, footer, search, and XML sitemap while listed on /sitemap', () => {
  const headerSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/Header.tsx'), 'utf8');
  const footerSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/Footer.tsx'), 'utf8');
  const searchSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/SearchDialog.tsx'), 'utf8');
  const xmlSitemapSrc = fs.readFileSync(path.join(process.cwd(), 'src/app/sitemap.ts'), 'utf8');
  const htmlSitemapSrc = fs.readFileSync(path.join(process.cwd(), 'src/app/sitemap/page.tsx'), 'utf8');
  const pricingPageSrc = fs.readFileSync(path.join(process.cwd(), 'src/app/pricing/page.tsx'), 'utf8');

  assert.equal(headerSrc.includes('/pricing'), false);
  assert.equal(footerSrc.includes('/pricing'), false);
  assert.equal(searchSrc.includes('/pricing'), false);
  assert.equal(xmlSitemapSrc.includes('/pricing'), false);
  assert.equal(htmlSitemapSrc.includes('href="/pricing"'), true);
  assert.equal(pricingPageSrc.includes('noindex: true'), true);
});

test('Unified @graph, HowTo, JobPosting, and enriched Rich Result schema builders match page content', () => {
  const aboutMerged = buildSchemaGraphJsonLd([
    buildAboutPageAndPeopleJsonLd(),
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ]),
  ]);
  assert.equal(aboutMerged['@context'], 'https://schema.org');
  assert.equal(aboutMerged['@graph'].length, 2 + LEADERSHIP_PROFILES.length);
  for (const node of aboutMerged['@graph']) {
    assert.equal('@context' in node, false);
  }
  const personNode = aboutMerged['@graph'].find((n) => n['@type'] === 'Person') as Record<
    string,
    unknown
  >;
  assert.equal((personNode.image as Record<string, unknown>)['@type'], 'ImageObject');
  assert.ok(((personNode.worksFor as Record<string, unknown>).url as string).startsWith('https://'));

  const howTo = buildHowToJsonLd({
    path: '/',
    name: 'How The Tangison Studio delivers brand systems and web software',
    description: 'Three stages from fixed-fee scoping to handoff.',
    steps: [
      { name: 'Scope under fixed fees', text: 'Agree deliverables in writing.' },
      { name: 'Build in weekly sprints', text: 'Ship weekly builds directly.' },
      { name: 'Transfer full source ownership', text: 'Hand off all tokens and repos.' },
    ],
  });
  assert.equal(howTo['@type'], 'HowTo');
  assert.equal(howTo.step.length, 3);
  assert.equal(howTo.step[0].position, 1);
  assert.equal(howTo.step[2].url, `${SITE_URL}/#delivery-step-3`);

  const jobs = buildJobPostingsJsonLd();
  assert.equal(jobs.length, OPEN_CAREERS.length);
  for (const job of jobs) {
    assert.equal(job['@type'], 'JobPosting');
    assert.match(job.datePosted, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(job.validThrough, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(job.hiringOrganization.name, STUDIO_NAME);
  }
  const remoteJobs = jobs.filter((j) => 'jobLocationType' in j);
  const onsiteJobs = jobs.filter((j) => 'jobLocation' in j);
  assert.ok(remoteJobs.length >= 1 && onsiteJobs.length >= 1);

  const localBiz = buildLocalBusinessJsonLd();
  assert.equal(localBiz.priceRange, 'N$ 2,200 - N$ 45,000+');
  assert.equal(localBiz.currenciesAccepted, 'NAD');

  const serviceSchema = buildProgramServiceJsonLd(PROGRAMS[0], SITE_URL, STUDIO_NAME);
  assert.equal(serviceSchema.hasOfferCatalog['@type'], 'OfferCatalog');
  assert.ok(serviceSchema.hasOfferCatalog.itemListElement.length >= 3);

  const faqHome = buildFaqJsonLd(STUDIO_FAQS.slice(0, 4), '/');
  assert.equal(faqHome['@id'], `${SITE_URL}/#faq`);
  assert.equal(faqHome.url, `${SITE_URL}/`);

  const webPage = buildWebPageJsonLd({
    path: '/contact',
    type: 'ContactPage',
    name: 'Contact',
    description: 'Contact The Tangison Studio',
    includeBreadcrumb: true,
    mainEntity: { '@id': `${SITE_URL}/contact#localbusiness` },
  });
  assert.deepEqual(webPage.breadcrumb, { '@id': `${SITE_URL}/contact#breadcrumb` });

  const blog = buildInsightsCollectionJsonLd();
  for (const post of blog.blogPost) {
    assert.ok(post.author.name);
    assert.notEqual(
      (post.author as Record<string, unknown>)['@id'],
      (post.publisher as Record<string, unknown>)['@id']
    );
    assert.equal(post.image['@type'], 'ImageObject');
    assert.ok(post.image.width > 0);
  }

  const singleArticle = buildArticleJsonLd(INSIGHT_STORIES[0]) as Record<string, unknown>;
  assert.notEqual(
    (singleArticle.author as Record<string, unknown>)['@id'],
    (singleArticle.publisher as Record<string, unknown>)['@id']
  );

  for (const job of jobs) {
    assert.equal('@id' in job.hiringOrganization, false);
    assert.equal((job.hiringOrganization.logo as Record<string, unknown>)['@type'], 'ImageObject');
  }

  const manifest = readWorkManifest();
  const findClient = (slug: string) => manifest.clients.find((c) => c.slug === slug)!;
  const guesthouseSchema = buildWorkClientJsonLd(findClient('big-brother-guesthouse'));
  const staySchema = buildWorkClientJsonLd(findClient('c4-student-stay'));
  const tourSchema = buildWorkClientJsonLd(findClient('truly-tours-namibia'));
  const restaurantSchema = buildWorkClientJsonLd(findClient('c4-restaurant'));
  const eduSchema = buildWorkClientJsonLd(findClient('oryx-institute'));

  assert.equal((guesthouseSchema.about as Record<string, unknown>)['@type'], 'LodgingBusiness');
  assert.equal((staySchema.about as Record<string, unknown>)['@type'], 'LodgingBusiness');
  assert.equal((tourSchema.about as Record<string, unknown>)['@type'], 'TravelAgency');
  assert.equal((restaurantSchema.about as Record<string, unknown>)['@type'], 'Restaurant');
  assert.equal((eduSchema.about as Record<string, unknown>)['@type'], 'EducationalOrganization');

  const homeWebPage = buildWebPageJsonLd({
    path: '/',
    name: 'The Tangison Studio',
    description: 'Home page',
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  });
  assert.deepEqual(homeWebPage.mainEntity, { '@id': `${SITE_URL}/#organization` });
});

test('Footer exposes two accessible popup triggers without bottom-row clutter', () => {
  const footerSrc = fs.readFileSync(path.join(process.cwd(), 'src/components/Footer.tsx'), 'utf8');
  assert.equal(footerSrc.includes('footer-policies-trigger'), true);
  assert.equal(footerSrc.includes('footer-studio-trigger'), true);
  assert.equal(footerSrc.includes('aria-haspopup="dialog"'), true);
  assert.equal(footerSrc.includes('openPreferences'), true);
  assert.equal(footerSrc.includes('studio.oryxinstitute.org'), false);
  assert.equal(footerSrc.includes('/pricing'), false);
});

test('Social campaign copy has zero emojis, uses real studio brand plates, and ships valid PNG assets', () => {
  const root = process.cwd();
  const emojiRegex = /\p{Extended_Pictographic}/u;
  const slopRegex = /revolutionary|game-changer|unlock|supercharge|compound quietly|quiet craft|loud templates/i;
  const isPng = (filePath: string) => {
    const buf = fs.readFileSync(filePath);
    return (
      buf.length > 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    );
  };

  assert.equal(LINKEDIN_POSTS.length, 3);
  for (const post of LINKEDIN_POSTS) {
    assert.ok(post.body.length <= 1300, `${post.slug} LinkedIn post exceeds 1300 chars (${post.body.length})`);
    assert.equal(emojiRegex.test(post.body), false, `${post.slug} LinkedIn post contains emoji`);
    assert.equal(slopRegex.test(post.body), false, `${post.slug} LinkedIn post contains banned filler`);
    assert.ok(post.imageSrc.startsWith('/images/studio/'), `${post.slug} must use real studio brand image`);
    assert.ok(fs.existsSync(path.join(root, post.markdownPath)), `Missing ${post.markdownPath}`);
    const md = fs.readFileSync(path.join(root, post.markdownPath), 'utf8');
    assert.equal(emojiRegex.test(md), false, `${post.markdownPath} contains emoji`);
    assert.ok(fs.existsSync(path.join(root, post.pngPath)), `Missing ${post.pngPath}`);
    assert.equal(isPng(path.join(root, post.pngPath)), true, `${post.pngPath} must be a valid PNG`);
    assert.ok(fs.existsSync(path.join(root, 'public', post.imageSrc)), `Missing public asset ${post.imageSrc}`);
  }

  assert.equal(TWEET_THREADS.length, 3);
  for (const thread of TWEET_THREADS) {
    assert.ok(thread.tweets.length >= 4);
    for (const [idx, tweet] of thread.tweets.entries()) {
      assert.ok(tweet.length <= 280, `${thread.slug} tweet #${idx + 1} exceeds 280 chars (${tweet.length})`);
      assert.equal(emojiRegex.test(tweet), false, `${thread.slug} tweet #${idx + 1} contains emoji`);
      assert.equal(slopRegex.test(tweet), false, `${thread.slug} tweet #${idx + 1} contains banned filler`);
    }
    assert.ok(thread.imageSrc.startsWith('/images/studio/'), `${thread.slug} must use real studio brand image`);
    assert.ok(fs.existsSync(path.join(root, thread.markdownPath)), `Missing ${thread.markdownPath}`);
    const md = fs.readFileSync(path.join(root, thread.markdownPath), 'utf8');
    assert.equal(emojiRegex.test(md), false, `${thread.markdownPath} contains emoji`);
    assert.ok(fs.existsSync(path.join(root, thread.pngPath)), `Missing ${thread.pngPath}`);
    assert.equal(isPng(path.join(root, thread.pngPath)), true, `${thread.pngPath} must be a valid PNG`);
    assert.ok(fs.existsSync(path.join(root, 'public', thread.imageSrc)), `Missing public asset ${thread.imageSrc}`);
  }

  assert.equal(FLAGSHIP_CAROUSEL_SLIDES.length, 5);
  for (const slide of FLAGSHIP_CAROUSEL_SLIDES) {
    assert.equal(emojiRegex.test(slide.headline + slide.body), false, `${slide.id} contains emoji`);
    assert.equal(slopRegex.test(slide.headline + slide.body), false, `${slide.id} contains banned filler`);
  }
  for (const asset of SOCIAL_ASSET_OPTIONS) {
    if (asset.src) {
      assert.ok(asset.src.startsWith('/images/studio/'), `Unexpected non-brand asset ${asset.src}`);
      assert.ok(
        fs.existsSync(path.join(root, 'public', asset.src)),
        `Missing social template asset public${asset.src}`
      );
    }
  }
});

test('All client social case study cards, thumbnails, logos, and captions are valid and on disk', () => {
  const root = process.cwd();
  const manifest = readWorkManifest();
  const emojiRegex = /\p{Extended_Pictographic}/u;
  const slopRegex = /revolutionary|game-changer|unlock|supercharge|official joint venture|Oryx Polytechnic/i;
  const isJpeg = (filePath: string) => {
    const buf = fs.readFileSync(filePath);
    return buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  };

  assert.equal(CLIENT_SOCIAL_POSTS.length, manifest.clients.length);
  for (const post of CLIENT_SOCIAL_POSTS) {
    assert.equal(emojiRegex.test(post.caption + post.xPost + post.summary), false, `${post.slug} contains emoji`);
    assert.equal(slopRegex.test(post.caption + post.xPost + post.summary), false, `${post.slug} contains banned text`);
    assert.ok(post.xPost.length <= 280, `${post.slug} X post exceeds 280 chars (${post.xPost.length})`);
    const cardPath = path.join(root, 'public', post.cardSrc);
    assert.ok(fs.existsSync(cardPath), `Missing card ${post.cardSrc}`);
    assert.equal(isJpeg(cardPath), true, `${post.cardSrc} must be a valid JPEG`);
    assert.ok(fs.existsSync(path.join(root, 'public', post.plateSrc)), `Missing plate ${post.plateSrc}`);
    assert.ok(fs.existsSync(path.join(root, 'public', post.thumbnailSrc)), `Missing thumbnail ${post.thumbnailSrc}`);
    assert.ok(fs.existsSync(path.join(root, 'public', post.logo.path)), `Missing logo ${post.logo.path}`);
  }
  assert.ok(fs.existsSync(path.join(root, 'social/clients/captions.md')), 'Missing social/clients/captions.md');
});

test('Seamless 6-tile puzzle grid assets, LinkedIn 6-page PDF, upload order, and copy hygiene pass validation', () => {
  const root = process.cwd();
  const emojiRegex = /\p{Extended_Pictographic}/u;
  const bannedRegex =
    /revolutionary|game-changer|unlock|supercharge|official joint venture|Oryx Polytechnic|94\.2%|29 live|31 live/i;
  const isJpeg = (filePath: string) => {
    const buf = fs.readFileSync(filePath);
    return buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  };

  assert.equal(PUZZLE_MASTER_SPECS.length, 5);
  assert.equal(PUZZLE_TYPE_SCALE.length, 4);
  assert.equal(PUZZLE_TILES.length, 6);
  assert.equal(PUZZLE_QA_CHECKLIST.length, 6);

  assert.deepEqual(
    PUZZLE_TILES.map((t) => t.tileNumber),
    [1, 2, 3, 4, 5, 6]
  );
  assert.deepEqual(
    PUZZLE_TILES.map((t) => t.uploadOrder),
    [6, 5, 4, 3, 2, 1]
  );

  for (const rel of [
    PUZZLE_ASSETS.igMaster,
    PUZZLE_ASSETS.linkedinBanner,
    PUZZLE_ASSETS.fbCover,
    PUZZLE_ASSETS.gbpHero,
  ]) {
    const abs = path.join(root, 'public', rel);
    assert.ok(fs.existsSync(abs), `Missing puzzle asset ${rel}`);
    assert.equal(isJpeg(abs), true, `${rel} must be a valid JPEG`);
  }

  const pdfAbs = path.join(root, 'public', PUZZLE_ASSETS.linkedinPdf);
  assert.ok(fs.existsSync(pdfAbs), `Missing LinkedIn PDF ${PUZZLE_ASSETS.linkedinPdf}`);
  const pdfBuf = fs.readFileSync(pdfAbs);
  const pdfText = pdfBuf.toString('latin1');
  assert.equal(pdfText.slice(0, 5), '%PDF-', 'LinkedIn PDF must start with %PDF- header');
  const pageCount = (pdfText.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  assert.equal(pageCount, 6, `Expected 6 PDF pages, got ${pageCount}`);

  for (const tile of PUZZLE_TILES) {
    const igAbs = path.join(root, 'public', tile.igTileSrc);
    const liAbs = path.join(root, 'public', tile.linkedinSlideSrc);
    assert.ok(fs.existsSync(igAbs), `Missing ${tile.igTileSrc}`);
    assert.equal(isJpeg(igAbs), true, `${tile.igTileSrc} must be a valid JPEG`);
    assert.ok(fs.existsSync(liAbs), `Missing ${tile.linkedinSlideSrc}`);
    assert.equal(isJpeg(liAbs), true, `${tile.linkedinSlideSrc} must be a valid JPEG`);

    const combined = `${tile.headline} ${tile.subcopy} ${tile.microCaption} ${tile.altText}`;
    assert.equal(emojiRegex.test(combined), false, `${tile.id} contains emoji`);
    assert.equal(bannedRegex.test(combined), false, `${tile.id} contains banned copy`);
  }

  const platformText = [
    PUZZLE_PLATFORM_COPY.instagram.schedule,
    PUZZLE_PLATFORM_COPY.instagram.gridProtection,
    PUZZLE_PLATFORM_COPY.linkedin.hook,
    PUZZLE_PLATFORM_COPY.linkedin.caption,
    PUZZLE_PLATFORM_COPY.facebook.instructions,
    PUZZLE_PLATFORM_COPY.facebook.caption,
    PUZZLE_PLATFORM_COPY.gbp.updateText,
  ].join('\n');
  assert.equal(emojiRegex.test(platformText), false, 'Platform copy contains emoji');
  assert.equal(bannedRegex.test(platformText), false, 'Platform copy contains banned text');

  const blueprintAbs = path.join(root, PUZZLE_ASSETS.blueprintMd);
  assert.ok(fs.existsSync(blueprintAbs), `Missing ${PUZZLE_ASSETS.blueprintMd}`);
  assert.equal(
    bannedRegex.test(fs.readFileSync(blueprintAbs, 'utf8')),
    false,
    'blueprint.md contains banned text'
  );
});

test('Editorial wall posters and gallery sheet exist as valid JPEGs with clean copy', () => {
  const root = process.cwd();
  const emojiRegex = /\p{Extended_Pictographic}/u;
  const bannedRegex = /revolutionary|game-changer|unlock|supercharge|official joint venture|Oryx Polytechnic/i;
  const isJpeg = (filePath: string) => {
    const buf = fs.readFileSync(filePath);
    return buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  };

  assert.equal(EDITORIAL_WALL_POSTERS.length, 12);
  const sheetAbs = path.join(root, 'public', EDITORIAL_WALL_SHEET_SRC);
  assert.ok(fs.existsSync(sheetAbs), `Missing ${EDITORIAL_WALL_SHEET_SRC}`);
  assert.equal(isJpeg(sheetAbs), true, `${EDITORIAL_WALL_SHEET_SRC} must be a valid JPEG`);

  for (const poster of EDITORIAL_WALL_POSTERS) {
    const abs = path.join(root, 'public', poster.src);
    assert.ok(fs.existsSync(abs), `Missing ${poster.src}`);
    assert.equal(isJpeg(abs), true, `${poster.src} must be a valid JPEG`);
    const combined = `${poster.title} ${poster.caption} ${poster.alt}`;
    assert.equal(emojiRegex.test(combined), false, `${poster.id} contains emoji`);
    assert.equal(bannedRegex.test(combined), false, `${poster.id} contains banned text`);
  }
});



