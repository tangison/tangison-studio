'use client';

import React, { useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Image as ImageIcon,
  Search,
} from 'lucide-react';
import {
  FLAGSHIP_CAROUSEL_SLIDES,
  LINKEDIN_POSTS,
  SOCIAL_ASSET_OPTIONS,
  SOCIAL_DIMENSIONS,
  SOCIAL_THEME_STYLES,
  SocialAspect,
  SocialTheme,
  TWEET_THREADS,
} from '@/content/social';
import { CLIENT_SOCIAL_POSTS, CLIENT_SOCIAL_SECTORS } from '@/content/clientSocial';
import {
  PUZZLE_ASSETS,
  PUZZLE_MASTER_SPECS,
  PUZZLE_PLATFORM_COPY,
  PUZZLE_QA_CHECKLIST,
  PUZZLE_TILES,
  PUZZLE_TYPE_SCALE,
} from '@/content/puzzleGrid';
import { EDITORIAL_WALL_POSTERS, EDITORIAL_WALL_SHEET_SRC } from '@/content/editorialWall';
import { ORYX_EDITORIAL_POSTERS, ORYX_EDITORIAL_SHEET_SRC } from '@/content/oryxSocial';

type StudioTab = 'wall' | 'clients' | 'puzzle' | 'carousel' | 'linkedin' | 'threads';
type ClientAssetView = 'card' | 'plate' | 'thumbnail' | 'logo';

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push('');
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  zoom = 1
) {
  const srcRatio = img.naturalWidth / img.naturalHeight;
  const dstRatio = dw / dh;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  let sx = 0;
  let sy = 0;

  if (srcRatio > dstRatio) {
    sw = img.naturalHeight * dstRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / dstRatio;
    sy = (img.naturalHeight - sh) / 2;
  }

  if (zoom > 1) {
    const zw = sw / zoom;
    const zh = sh / zoom;
    sx += (sw - zw) / 2;
    sy += (sh - zh) / 2;
    sw = zw;
    sh = zh;
  }

  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function resolveFontFamily(cssVar: string, fallback: string): string {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  return raw ? `${raw}, ${fallback}` : fallback;
}

export const SocialTemplateStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<StudioTab>('wall');
  const [showSafeZone, setShowSafeZone] = useState<boolean>(false);
  const [showUploadOrder, setShowUploadOrder] = useState<boolean>(true);
  const [checkedQaIds, setCheckedQaIds] = useState<Record<string, boolean>>({});
  const [clientSector, setClientSector] = useState<string>('All');
  const [clientQuery, setClientQuery] = useState<string>('');
  const [assetView, setAssetView] = useState<ClientAssetView>('card');

  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedLinkedInSlug, setSelectedLinkedInSlug] = useState(LINKEDIN_POSTS[0].slug);
  const [selectedThreadSlug, setSelectedThreadSlug] = useState(TWEET_THREADS[0].slug);

  const initialSlide = FLAGSHIP_CAROUSEL_SLIDES[0];
  const [aspect, setAspect] = useState<SocialAspect>('4:5');
  const [theme, setTheme] = useState<SocialTheme>(initialSlide.theme);
  const [assetId, setAssetId] = useState<string>(initialSlide.assetId ?? 'none');
  const [kicker, setKicker] = useState(initialSlide.kicker);
  const [headline, setHeadline] = useState(initialSlide.headline);
  const [body, setBody] = useState(initialSlide.body);
  const [footnote, setFootnote] = useState(initialSlide.footnote);
  const [indexLabel, setIndexLabel] = useState(initialSlide.indexLabel);
  const [fileSlug, setFileSlug] = useState('tangison-carousel-01');

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const themeTokens = SOCIAL_THEME_STYLES[theme];
  const dim = SOCIAL_DIMENSIONS[aspect];
  const selectedAsset = useMemo(
    () => SOCIAL_ASSET_OPTIONS.find((item) => item.id === assetId) ?? SOCIAL_ASSET_OPTIONS[0],
    [assetId]
  );

  const filteredClients = useMemo(() => {
    const q = clientQuery.trim().toLowerCase();
    return CLIENT_SOCIAL_POSTS.filter((item) => {
      const matchesSector = clientSector === 'All' || item.sector === clientSector;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.sector.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q);
      return matchesSector && matchesQuery;
    });
  }, [clientSector, clientQuery]);

  const applyCarouselSlide = (nextIdx: number) => {
    const safeIdx = (nextIdx + FLAGSHIP_CAROUSEL_SLIDES.length) % FLAGSHIP_CAROUSEL_SLIDES.length;
    const slide = FLAGSHIP_CAROUSEL_SLIDES[safeIdx];
    setSlideIndex(safeIdx);
    setTheme(slide.theme);
    setKicker(slide.kicker);
    setHeadline(slide.headline);
    setBody(slide.body);
    setFootnote(slide.footnote);
    setIndexLabel(slide.indexLabel);
    setAssetId(slide.assetId ?? 'none');
    setFileSlug(`tangison-carousel-0${safeIdx + 1}`);
    setExportError(null);
  };

  const applyLinkedInPreset = (slug: string) => {
    const item = LINKEDIN_POSTS.find((p) => p.slug === slug) ?? LINKEDIN_POSTS[0];
    setSelectedLinkedInSlug(item.slug);
    setAspect(item.aspect);
    setTheme(item.theme);
    setKicker(item.kicker);
    setHeadline(item.headline);
    setBody(item.excerpt);
    setFootnote('Windhoek, Namibia');
    setIndexLabel('LinkedIn');
    setAssetId(item.assetId);
    setFileSlug(`tangison-linkedin-${item.slug}`);
    setExportError(null);
  };

  const applyThreadPreset = (slug: string) => {
    const item = TWEET_THREADS.find((t) => t.slug === slug) ?? TWEET_THREADS[0];
    setSelectedThreadSlug(item.slug);
    setAspect(item.aspect);
    setTheme(item.theme);
    setKicker(item.kicker);
    setHeadline(item.headline);
    setBody(item.excerpt);
    setFootnote('Thread · 5 notes');
    setIndexLabel('X Thread');
    setAssetId(item.assetId);
    setFileSlug(`tangison-x-${item.slug}`);
    setExportError(null);
  };

  const handleTabChange = (tab: StudioTab) => {
    setActiveTab(tab);
    if (tab === 'carousel') {
      setAspect('4:5');
      applyCarouselSlide(slideIndex);
    } else if (tab === 'linkedin') {
      applyLinkedInPreset(selectedLinkedInSlug);
    } else if (tab === 'threads') {
      applyThreadPreset(selectedThreadSlug);
    }
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleCopyAllCaptions = () => {
    const joined = filteredClients
      .map((post) => `--- ${post.name} (${post.domain}) ---\n${post.caption}\n\nX: ${post.xPost}`)
      .join('\n\n');
    void handleCopy('all-clients', joined);
  };

  const handleDownloadPng = async () => {
    setExporting(true);
    setExportError(null);
    try {
      await document.fonts.ready;

      const canvas = document.createElement('canvas');
      canvas.width = dim.width;
      canvas.height = dim.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable');

      const radley = resolveFontFamily('--font-radley', 'Georgia, serif');
      const jakarta = resolveFontFamily('--font-jakarta', 'system-ui, sans-serif');
      const mono = resolveFontFamily('--font-mono-code', 'monospace');

      const w = dim.width;
      const h = dim.height;
      const pad = Math.round(Math.min(w, h) * 0.08);
      const isWide = aspect === '16:9';
      const hasImage = Boolean(selectedAsset.src);

      ctx.fillStyle = themeTokens.bg;
      ctx.fillRect(0, 0, w, h);

      const topY = pad + 18;
      ctx.fillStyle = themeTokens.muted;
      ctx.font = `400 ${isWide ? 18 : 22}px ${mono}`;
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';
      ctx.fillText(kicker.trim() || 'The Tangison Studio', pad, topY);

      ctx.textAlign = 'right';
      ctx.fillText(indexLabel.trim(), w - pad, topY);

      ctx.strokeStyle = themeTokens.rule;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad, topY + 20);
      ctx.lineTo(w - pad, topY + 20);
      ctx.stroke();

      const contentTop = topY + 52;
      const footerH = 68;
      const footerRuleY = h - pad - footerH;

      let loadedImg: HTMLImageElement | null = null;
      if (hasImage) {
        loadedImg = await new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error('Could not load selected artwork for export.'));
          img.src = selectedAsset.src;
        });
      }

      if (isWide && loadedImg) {
        const availH = footerRuleY - contentTop - 28;
        const imgW = Math.round((w - pad * 2) * 0.44);
        const textW = w - pad * 2 - imgW - 48;

        ctx.textAlign = 'left';
        ctx.fillStyle = themeTokens.fg;
        ctx.font = `400 62px ${radley}`;
        const hLines = wrapCanvasLines(ctx, headline.trim(), textW).slice(0, 4);
        let cursorY = contentTop + 68;
        for (const line of hLines) {
          ctx.fillText(line, pad, cursorY);
          cursorY += 68;
        }

        cursorY += 18;
        ctx.fillStyle = themeTokens.muted;
        ctx.font = `300 24px ${jakarta}`;
        const bLines = wrapCanvasLines(ctx, body.trim(), textW).slice(0, 5);
        for (const line of bLines) {
          ctx.fillText(line, pad, cursorY);
          cursorY += 36;
        }

        const imgX = w - pad - imgW;
        const imgY = contentTop + 6;
        ctx.save();
        drawRoundedRectPath(ctx, imgX, imgY, imgW, availH, 0);
        ctx.clip();
        drawImageCover(ctx, loadedImg, imgX, imgY, imgW, availH, selectedAsset.cropZoom ?? 1);
        ctx.restore();
      } else {
        const textW = w - pad * 2;
        ctx.textAlign = 'left';

        const headlineSize = isWide ? 66 : aspect === '4:5' ? 84 : 74;
        const headlineLead = Math.round(headlineSize * 1.04);
        ctx.fillStyle = themeTokens.fg;
        ctx.font = `400 ${headlineSize}px ${radley}`;
        const hLines = wrapCanvasLines(ctx, headline.trim(), textW).slice(0, 3);
        let cursorY = contentTop + headlineSize;
        for (const line of hLines) {
          ctx.fillText(line, pad, cursorY);
          cursorY += headlineLead;
        }

        cursorY += 14;
        const bodySize = aspect === '4:5' ? 30 : 27;
        const bodyLead = Math.round(bodySize * 1.42);
        ctx.fillStyle = themeTokens.muted;
        ctx.font = `300 ${bodySize}px ${jakarta}`;
        const bLines = wrapCanvasLines(ctx, body.trim(), textW * 0.94).slice(0, hasImage ? 4 : 7);
        for (const line of bLines) {
          ctx.fillText(line, pad, cursorY);
          cursorY += bodyLead;
        }

        if (loadedImg) {
          const imgTop = Math.max(
            cursorY + 20,
            contentTop + Math.round((footerRuleY - contentTop) * 0.42)
          );
          const imgH = footerRuleY - imgTop - 28;
          if (imgH > 120) {
            ctx.save();
            drawRoundedRectPath(ctx, pad, imgTop, textW, imgH, 0);
            ctx.clip();
            drawImageCover(ctx, loadedImg, pad, imgTop, textW, imgH, selectedAsset.cropZoom ?? 1);
            ctx.restore();
          }
        }
      }

      ctx.strokeStyle = themeTokens.rule;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad, footerRuleY);
      ctx.lineTo(w - pad, footerRuleY);
      ctx.stroke();

      const footerTextY = footerRuleY + 42;
      ctx.fillStyle = themeTokens.fg;
      ctx.font = `400 ${isWide ? 20 : 22}px ${jakarta}`;
      ctx.textAlign = 'left';
      ctx.fillText('The Tangison Studio', pad, footerTextY);

      ctx.fillStyle = themeTokens.accent;
      ctx.font = `400 ${isWide ? 18 : 20}px ${mono}`;
      ctx.textAlign = 'right';
      ctx.fillText(
        footnote.trim() && footnote.trim() !== 'studio.tangison.com'
          ? `${footnote.trim()}  |  studio.tangison.com`
          : 'studio.tangison.com',
        w - pad,
        footerTextY
      );

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png', 1)
      );
      if (!blob) throw new Error('PNG encoding failed');

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${fileSlug}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Unable to export PNG.');
    } finally {
      setExporting(false);
    }
  };

  const aspectClass =
    aspect === '1:1'
      ? 'aspect-square'
      : aspect === '4:5'
        ? 'aspect-[4/5]'
        : 'aspect-[16/9]';

  const isWidePreview = aspect === '16:9';

  return (
    <div className="space-y-14">
      {/* Mode switcher */}
      <div className="border-b border-border flex flex-wrap items-center justify-between gap-4 pb-4">
        <div
          role="tablist"
          aria-label="Social campaign formats"
          className="flex flex-wrap items-center gap-2"
        >
          {(
            [
              { id: 'wall', label: 'Editorial wall' },
              { id: 'clients', label: 'Client case studies' },
              { id: 'puzzle', label: 'Seamless grid' },
              { id: 'carousel', label: 'Carousel deck' },
              { id: 'linkedin', label: 'LinkedIn posts' },
              { id: 'threads', label: 'X threads' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                data-testid={`social-tab-${tab.id}`}
                onClick={() => handleTabChange(tab.id)}
                className={`min-h-[44px] px-4 rounded-full text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-ink text-white font-normal'
                    : 'bg-transparent text-muted border border-border hover:border-ink hover:text-ink font-light'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-mono text-muted tabular-nums">
          {activeTab === 'wall'
            ? '12 posters · 1080 × 1350 px'
            : activeTab === 'clients'
              ? '1080 × 1350 px · 4:5'
              : activeTab === 'puzzle'
                ? '3240 × 2700 px · 6-tile system'
                : `${dim.width} × ${dim.height} px`}
        </p>
      </div>

      {/* PENTAGRAM-BAR EDITORIAL WALL */}
      {activeTab === 'wall' && (
        <div className="space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-mono text-muted">3 by 4 Instagram gallery wall with 12 distinct layouts</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-ink">
                Twelve full-bleed posters
              </h2>
            </div>

            <a
              href={EDITORIAL_WALL_SHEET_SRC}
              download="tangison-editorial-wall-sheet.jpg"
              className="min-h-[44px] px-5 rounded-full bg-ink text-white hover:opacity-88 text-xs font-normal inline-flex items-center justify-center gap-2 transition-opacity shrink-0"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download wall sheet</span>
            </a>
          </div>

          {/* Flush 3-column Instagram grid preview */}
          <div
            data-testid="editorial-wall-grid"
            className="grid grid-cols-3 gap-[2px] bg-white border border-border"
          >
            {EDITORIAL_WALL_POSTERS.map((poster) => (
              <div key={poster.id} className="aspect-[4/5] bg-surface-soft overflow-hidden">
                <img
                  src={poster.src}
                  alt={poster.alt}
                  className="w-full h-full object-cover block"
                />
              </div>
            ))}
          </div>

          {/* Individual poster downloads & captions */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pt-6 border-t border-border">
            {EDITORIAL_WALL_POSTERS.map((poster) => {
              const copyKey = `wall-${poster.id}`;
              const copied = copiedKey === copyKey;
              return (
                <article key={`card-${poster.id}`} className="border border-border bg-white flex flex-col">
                  <div className="aspect-[4/5] w-full overflow-hidden border-b border-border bg-surface-soft">
                    <img
                      src={poster.src}
                      alt={poster.alt}
                      loading="lazy"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2 text-[11px] font-mono text-muted">
                        <span>{poster.index} / 12</span>
                        <span className="truncate">{poster.style}</span>
                      </div>
                      <h3 className="font-editorial text-2xl font-normal text-ink leading-tight">
                        {poster.title}
                      </h3>
                      <p className="text-[11px] font-mono text-muted">{poster.palette}</p>
                      <p className="text-xs font-light text-muted leading-relaxed whitespace-pre-line pt-2 border-t border-border">
                        {poster.caption}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-3 border-t border-border">
                      <a
                        href={poster.src}
                        download={`tangison-${poster.id}.jpg`}
                        className="flex-1 min-h-[44px] px-3 rounded-full bg-ink text-white hover:opacity-88 text-xs font-normal inline-flex items-center justify-center gap-1.5"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Download</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(copyKey, poster.caption)}
                        className="min-h-[44px] px-4 rounded-full border border-border hover:border-ink text-xs text-ink inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        
          {/* Featured client editorial system: Oryx Institute */}
          <section aria-labelledby="oryx-series-heading" className="space-y-8 pt-10 border-t border-border">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-mono text-muted">Featured client series</p>
                <h2 id="oryx-series-heading" className="font-editorial text-3xl sm:text-4xl font-normal text-ink">
                  Oryx Institute posters
                </h2>
              </div>
              <a
                href={ORYX_EDITORIAL_SHEET_SRC}
                download="oryx-institute-posters-grid.jpg"
                className="min-h-[44px] px-5 rounded-full bg-ink text-white hover:opacity-88 text-xs font-normal inline-flex items-center justify-center gap-2 transition-opacity shrink-0"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Oryx sheet</span>
              </a>
            </div>
            <div
              data-testid="oryx-editorial-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {ORYX_EDITORIAL_POSTERS.map((poster) => {
                const copyKey = `oryx-${poster.id}`;
                const copied = copiedKey === copyKey;
                return (
                  <article key={poster.id} className="border border-border bg-white flex flex-col">
                    <div className="aspect-[4/5] w-full overflow-hidden border-b border-border bg-surface-soft">
                      <img
                        src={poster.src}
                        alt={poster.alt}
                        loading="lazy"
                        className="w-full h-full object-cover block"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between gap-2 text-[11px] font-mono text-muted">
                          <span>{poster.index} / 06</span>
                          <span className="truncate">{poster.style}</span>
                        </div>
                        <h3 className="font-editorial text-2xl font-normal text-ink leading-tight">
                          {poster.title}
                        </h3>
                        <p className="text-[11px] font-mono text-muted">{poster.palette}</p>
                        <p className="text-xs font-light text-muted leading-relaxed whitespace-pre-line pt-2 border-t border-border">
                          {poster.caption}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-3 border-t border-border">
                        <a
                          href={poster.src}
                          download={`${poster.id}.jpg`}
                          className="flex-1 min-h-[44px] px-3 rounded-full bg-ink text-white hover:opacity-88 text-xs font-normal inline-flex items-center justify-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Download</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(copyKey, poster.caption)}
                          className="min-h-[44px] px-4 rounded-full border border-border hover:border-ink text-xs text-ink inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {copied ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      )}

            {/* CLIENT CASE STUDIES PACK */}
      {activeTab === 'clients' && (
        <div className="space-y-6">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full xl:max-w-[460px]">
              <div className="relative flex-1 min-w-0">
                <Search
                  className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={clientQuery}
                  onChange={(e) => setClientQuery(e.target.value)}
                  placeholder="Search client or domain"
                  aria-label="Search client social posts"
                  className="w-full min-h-[44px] pl-10 pr-4 bg-surface-soft border border-border text-sm text-ink placeholder:text-muted rounded-md focus:outline-none focus:border-ink"
                />
              </div>

              <select
                value={clientSector}
                onChange={(e) => setClientSector(e.target.value)}
                aria-label="Filter by sector"
                className="min-h-[44px] px-3 bg-surface-soft border border-border text-sm text-ink rounded-md focus:outline-none focus:border-ink sm:w-[175px] shrink-0"
              >
                {CLIENT_SOCIAL_SECTORS.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector === 'All' ? 'All sectors' : sector}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap xl:flex-nowrap items-center gap-2 shrink-0">
              <div
                role="group"
                aria-label="Asset preview mode"
                className="inline-flex items-center border border-border bg-white p-0.5 rounded-full"
              >
                {(
                  [
                    { id: 'card', label: 'Social card' },
                    { id: 'plate', label: 'Plate' },
                    { id: 'thumbnail', label: 'Thumbnail' },
                    { id: 'logo', label: 'Logo' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setAssetView(mode.id)}
                    className={`min-h-[38px] px-3 rounded-full text-xs transition-colors cursor-pointer ${
                      assetView === mode.id
                        ? 'bg-ink text-white font-normal'
                        : 'text-muted hover:text-ink font-light'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              <a
                href="/social/clients-contact-sheet.jpg"
                download="tangison-clients-contact-sheet.jpg"
                className="min-h-[44px] px-4 rounded-full border border-border bg-white text-ink text-xs font-normal inline-flex items-center gap-1.5 hover:border-ink transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Contact sheet</span>
              </a>

              <button
                type="button"
                onClick={handleCopyAllCaptions}
                className="min-h-[44px] px-4 rounded-full bg-ink text-white text-xs font-normal inline-flex items-center gap-1.5 cursor-pointer hover:opacity-88 transition-opacity"
              >
                {copiedKey === 'all-clients' ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {copiedKey === 'all-clients' ? 'Copied all captions' : 'Copy all captions'}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredClients.map((client) => {
              const isLightLogo = client.logo.luminance === 'light';
              const copyCapKey = `cap-${client.slug}`;
              const copyXKey = `x-${client.slug}`;
              const activeSrc =
                assetView === 'card'
                  ? client.cardSrc
                  : assetView === 'plate'
                    ? client.plateSrc
                    : assetView === 'thumbnail'
                      ? client.thumbnailSrc
                      : client.logo.path;

              return (
                <article
                  key={client.slug}
                  className="flex flex-col border border-border bg-white"
                >
                  {/* Visual frame without text overlays */}
                  <div
                    className={`w-full overflow-hidden border-b border-border ${
                      assetView === 'card'
                        ? 'aspect-[4/5] bg-surface-soft p-2.5'
                        : assetView === 'logo'
                          ? `aspect-[4/3] flex items-center justify-center p-10 ${
                              isLightLogo ? 'bg-ink' : 'bg-surface-soft'
                            }`
                          : 'aspect-[4/3] bg-surface-soft'
                    }`}
                  >
                    <img
                      src={activeSrc}
                      alt={
                        assetView === 'card'
                          ? `${client.name} branded 4:5 social card`
                          : assetView === 'logo'
                            ? `${client.name} logo`
                            : `${client.name} ${assetView}`
                      }
                      loading="lazy"
                      className={
                        assetView === 'logo'
                          ? 'max-h-full max-w-full w-auto h-auto object-contain'
                          : 'w-full h-full object-cover'
                      }
                    />
                  </div>

                  {/* Metadata & actions strictly below imagery */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center justify-center h-9 px-2.5 border ${
                            isLightLogo
                              ? 'bg-ink border-ink'
                              : 'bg-white border-border'
                          }`}
                        >
                          <img
                            src={client.logo.path}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            className="h-5 w-auto max-w-[110px] object-contain"
                          />
                        </span>
                        <span className="text-[11px] font-mono text-muted truncate">
                          {client.sector}
                        </span>
                      </div>

                      <div>
                        <h2 className="font-editorial text-2xl font-normal leading-tight text-ink">
                          {client.name}
                        </h2>
                        <p className="text-xs font-mono text-muted mt-1">
                          {client.domain} · {client.location}
                        </p>
                      </div>

                      <p className="text-xs font-light text-muted leading-relaxed whitespace-pre-line line-clamp-4">
                        {client.caption}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-border">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(copyCapKey, client.caption)}
                          className="flex-1 min-h-[44px] px-3 rounded-full bg-ink text-white text-xs font-normal inline-flex items-center justify-center gap-1.5 cursor-pointer hover:opacity-88 transition-opacity"
                        >
                          {copiedKey === copyCapKey ? (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{copiedKey === copyCapKey ? 'Copied' : 'Copy caption'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopy(copyXKey, client.xPost)}
                          className="min-h-[44px] px-3.5 rounded-full border border-border hover:border-ink text-xs text-ink inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>{copiedKey === copyXKey ? 'Copied X' : 'X copy'}</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5">
                        <a
                          href={client.cardSrc}
                          download={`${client.slug}-social-card.jpg`}
                          className="min-h-[40px] px-2 border border-border bg-surface-soft hover:border-ink text-[11px] font-mono text-ink inline-flex items-center justify-center gap-1"
                        >
                          <Download className="w-3 h-3" aria-hidden="true" />
                          <span>Card</span>
                        </a>
                        <a
                          href={client.thumbnailSrc}
                          download={`${client.slug}-thumbnail.webp`}
                          className="min-h-[40px] px-2 border border-border bg-surface-soft hover:border-ink text-[11px] font-mono text-ink inline-flex items-center justify-center gap-1"
                        >
                          <Download className="w-3 h-3" aria-hidden="true" />
                          <span>Thumb</span>
                        </a>
                        <a
                          href={client.logo.path}
                          download={`${client.slug}-logo.${client.logo.type}`}
                          className="min-h-[40px] px-2 border border-border bg-surface-soft hover:border-ink text-[11px] font-mono text-ink inline-flex items-center justify-center gap-1"
                        >
                          <Download className="w-3 h-3" aria-hidden="true" />
                          <span>Logo</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* SEAMLESS 6-TILE PUZZLE GRID SYSTEM */}
      {activeTab === 'puzzle' && (
        <div className="space-y-16">
          {/* Controls & Master Downloads */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-pressed={showSafeZone}
                data-testid="puzzle-toggle-safe-zone"
                onClick={() => setShowSafeZone((prev) => !prev)}
                className={`min-h-[44px] px-4 rounded-full border text-xs transition-colors cursor-pointer ${
                  showSafeZone
                    ? 'bg-ink border-ink text-white font-normal'
                    : 'bg-white border-border text-ink hover:border-ink font-light'
                }`}
              >
                {showSafeZone ? 'Safe zone on, 90 px' : 'Safe zone off, 90 px'}
              </button>
              <button
                type="button"
                aria-pressed={showUploadOrder}
                data-testid="puzzle-toggle-upload-order"
                onClick={() => setShowUploadOrder((prev) => !prev)}
                className={`min-h-[44px] px-4 rounded-full border text-xs transition-colors cursor-pointer ${
                  showUploadOrder
                    ? 'bg-ink border-ink text-white font-normal'
                    : 'bg-white border-border text-ink hover:border-ink font-light'
                }`}
              >
                {showUploadOrder ? 'Upload order on, 6 to 1' : 'Upload order off, 6 to 1'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={PUZZLE_ASSETS.igMaster}
                download="tangison-ig-master-3240x2700.jpg"
                className="min-h-[44px] px-4 rounded-full border border-border bg-white text-ink hover:border-ink text-xs font-normal inline-flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>IG master (3240×2700)</span>
              </a>
              <a
                href={PUZZLE_ASSETS.linkedinPdf}
                download="tangison-linkedin-carousel.pdf"
                className="min-h-[44px] px-4 rounded-full bg-ink text-white hover:opacity-88 text-xs font-normal inline-flex items-center gap-1.5 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn PDF (6 slides)</span>
              </a>
            </div>
          </div>

          {/* 1. Instagram 3x2 Seamless Grid Preview */}
          <section aria-labelledby="puzzle-ig-heading" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs font-mono text-muted">Instagram · 3×2 seamless poster grid</p>
                <h2
                  id="puzzle-ig-heading"
                  className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1"
                >
                  Six-tile master preview
                </h2>
              </div>
              <p className="text-xs font-mono text-muted tabular-nums">
                Reverse queue: 6, 5, 4, 3, 2, 1
              </p>
            </div>

            <div
              data-testid="puzzle-ig-grid"
              className="grid grid-cols-3 gap-0 border border-border bg-white overflow-hidden"
            >
              {PUZZLE_TILES.map((tile) => (
                <div
                  key={tile.id}
                  className="relative aspect-[4/5] bg-white overflow-hidden"
                >
                  <img
                    src={tile.igTileSrc}
                    alt={tile.altText}
                    className="w-full h-full object-cover block"
                  />
                  {showSafeZone && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[6.67%_8.33%] border border-dashed border-ink/70"
                    />
                  )}
                  {showUploadOrder && (
                    <span
                      aria-label={`Post number ${tile.uploadOrder} in upload sequence`}
                      className="absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-ink text-white font-mono text-[10px] sm:text-[11px] leading-none tabular-nums"
                    >
                      Post {tile.uploadOrder}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {PUZZLE_TILES.map((tile) => (
                <a
                  key={`dl-${tile.id}`}
                  href={tile.igTileSrc}
                  download={`tangison-ig-tile-0${tile.tileNumber}.jpg`}
                  className="min-h-[44px] px-3 border border-border bg-surface-soft hover:border-ink text-xs font-mono text-ink inline-flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="tabular-nums">Tile 0{tile.tileNumber}</span>
                  <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          {/* 2. LinkedIn 6-Slide Seamless Horizontal Carousel */}
          <section
            aria-labelledby="puzzle-li-heading"
            className="space-y-5 pt-8 border-t border-border"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-muted">
                  LinkedIn · 6480 × 1350 px continuous PDF document
                </p>
                <h2
                  id="puzzle-li-heading"
                  className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1"
                >
                  Horizontal seamless carousel
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={PUZZLE_ASSETS.linkedinBanner}
                  download="tangison-linkedin-banner-6480x1350.jpg"
                  className="min-h-[44px] px-4 rounded-full border border-border bg-white text-ink hover:border-ink text-xs font-normal inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Full banner</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('puzzle-li-caption', PUZZLE_PLATFORM_COPY.linkedin.caption)}
                  className="min-h-[44px] px-4 rounded-full border border-border bg-white text-ink hover:border-ink text-xs font-normal inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedKey === 'puzzle-li-caption' ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedKey === 'puzzle-li-caption' ? 'Copied caption' : 'Copy caption'}</span>
                </button>
              </div>
            </div>

            <div className="border border-border bg-surface-soft overflow-x-auto">
              <div className="flex w-max">
                {PUZZLE_TILES.map((tile) => (
                  <div
                    key={`li-${tile.id}`}
                    className="w-[260px] sm:w-[300px] md:w-[340px] shrink-0 aspect-[4/5] bg-white"
                  >
                    <img
                      src={tile.linkedinSlideSrc}
                      alt={`LinkedIn slide ${tile.tileNumber}: ${tile.headline}`}
                      className="w-full h-full object-cover block"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border border-border bg-white p-5 sm:p-6">
              <div className="lg:col-span-5 space-y-1.5">
                <p className="text-xs font-mono text-muted">Post hook</p>
                <p className="text-sm text-ink font-normal leading-relaxed">
                  {PUZZLE_PLATFORM_COPY.linkedin.hook}
                </p>
              </div>
              <div className="lg:col-span-7 space-y-1.5 lg:border-l lg:border-border lg:pl-6">
                <p className="text-xs font-mono text-muted">Document post caption</p>
                <p className="text-xs text-muted font-light leading-relaxed whitespace-pre-line">
                  {PUZZLE_PLATFORM_COPY.linkedin.caption}
                </p>
              </div>
            </div>
          </section>

          {/* 3. Facebook 1+5 Album & Google Business Profile Hero */}
          <section
            aria-labelledby="puzzle-fb-gbp-heading"
            className="space-y-5 pt-8 border-t border-border"
          >
            <div>
              <p className="text-xs font-mono text-muted">Facebook &amp; Google Business Profile</p>
              <h2
                id="puzzle-fb-gbp-heading"
                className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1"
              >
                Un-sliced standalone adaptations
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Facebook 1+5 Cover */}
              <article className="border border-border bg-white flex flex-col">
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-border bg-surface-soft">
                  <img
                    src={PUZZLE_ASSETS.fbCover}
                    alt="Facebook 1+5 album cover with The Tangison Studio lockup and three client plates"
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2 text-xs font-mono text-muted">
                      <span>Facebook 1+5 Album Cover</span>
                      <span className="tabular-nums">1920 × 1080 px</span>
                    </div>
                    <p className="text-xs text-muted font-light leading-relaxed">
                      {PUZZLE_PLATFORM_COPY.facebook.instructions}
                    </p>
                    <p className="text-xs text-ink font-light leading-relaxed whitespace-pre-line pt-2 border-t border-border">
                      {PUZZLE_PLATFORM_COPY.facebook.caption}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border">
                    <a
                      href={PUZZLE_ASSETS.fbCover}
                      download="tangison-fb-album-cover-1920x1080.jpg"
                      className="flex-1 min-h-[44px] px-4 rounded-full bg-ink text-white hover:opacity-88 text-xs font-normal inline-flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download cover</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('puzzle-fb-caption', PUZZLE_PLATFORM_COPY.facebook.caption)}
                      className="min-h-[44px] px-4 rounded-full border border-border hover:border-ink text-xs text-ink inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedKey === 'puzzle-fb-caption' ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedKey === 'puzzle-fb-caption' ? 'Copied' : 'Copy caption'}</span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Google Business Profile Hero */}
              <article className="border border-border bg-white flex flex-col">
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-border bg-surface-soft">
                  <img
                    src={PUZZLE_ASSETS.gbpHero}
                    alt="Google Business Profile 4:3 update hero for The Tangison Studio"
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2 text-xs font-mono text-muted">
                      <span>Google Business Profile Hero</span>
                      <span className="tabular-nums">1200 × 900 px</span>
                    </div>
                    <p className="text-xs font-mono text-ink">
                      Button: {PUZZLE_PLATFORM_COPY.gbp.buttonType}
                    </p>
                    <p className="text-xs text-muted font-light leading-relaxed pt-2 border-t border-border">
                      {PUZZLE_PLATFORM_COPY.gbp.updateText}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border">
                    <a
                      href={PUZZLE_ASSETS.gbpHero}
                      download="tangison-gbp-hero-1200x900.jpg"
                      className="flex-1 min-h-[44px] px-4 rounded-full bg-ink text-white hover:opacity-88 text-xs font-normal inline-flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download hero</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('puzzle-gbp-copy', PUZZLE_PLATFORM_COPY.gbp.updateText)}
                      className="min-h-[44px] px-4 rounded-full border border-border hover:border-ink text-xs text-ink inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedKey === 'puzzle-gbp-copy' ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedKey === 'puzzle-gbp-copy' ? 'Copied' : 'Copy update'}</span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* 4. Deliverable 1: Master Canvas & Typography Specs */}
          <section
            aria-labelledby="puzzle-specs-heading"
            className="space-y-6 pt-8 border-t border-border"
          >
            <div>
              <p className="text-xs font-mono text-muted">Deliverable 1 · Master specifications</p>
              <h2
                id="puzzle-specs-heading"
                className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1"
              >
                Canvas dimensions &amp; type scale
              </h2>
            </div>

            <div className="overflow-x-auto border-t border-b border-border">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-[11px] font-mono uppercase tracking-[0.08em] text-muted">
                    <th className="py-3 pr-4 font-normal">Platform</th>
                    <th className="py-3 px-4 font-normal">Format</th>
                    <th className="py-3 px-4 font-normal">Dimensions</th>
                    <th className="py-3 px-4 font-normal">Safe zone</th>
                    <th className="py-3 pl-4 font-normal">Seam rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-xs">
                  {PUZZLE_MASTER_SPECS.map((row) => (
                    <tr key={row.platform}>
                      <td className="py-3.5 pr-4 text-ink font-normal whitespace-nowrap">
                        {row.platform}
                      </td>
                      <td className="py-3.5 px-4 text-muted font-light">{row.format}</td>
                      <td className="py-3.5 px-4 font-mono text-ink whitespace-nowrap">
                        {row.dimensions}
                      </td>
                      <td className="py-3.5 px-4 text-muted font-light">{row.safeZone}</td>
                      <td className="py-3.5 pl-4 text-muted font-light">{row.seamRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overflow-x-auto border-t border-b border-border">
              <table className="w-full min-w-[600px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-border text-[11px] font-mono uppercase tracking-[0.08em] text-muted">
                    <th className="py-3 pr-4 font-normal">Role</th>
                    <th className="py-3 px-4 font-normal">Typeface</th>
                    <th className="py-3 px-4 font-normal">Feed px</th>
                    <th className="py-3 pl-4 font-normal">Thumbnail readability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-xs">
                  {PUZZLE_TYPE_SCALE.map((row) => (
                    <tr key={row.role}>
                      <td className="py-3.5 pr-4 text-ink font-normal">{row.role}</td>
                      <td className="py-3.5 px-4 font-mono text-ink whitespace-nowrap">{row.font}</td>
                      <td className="py-3.5 px-4 font-mono text-ink whitespace-nowrap">{row.feedPx}</td>
                      <td className="py-3.5 pl-4 text-muted font-light">{row.thumbReadability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 5. Deliverable 2: Tile-by-Tile Wireframe Blueprint */}
          <section
            aria-labelledby="puzzle-blueprint-heading"
            className="space-y-6 pt-8 border-t border-border"
          >
            <div>
              <p className="text-xs font-mono text-muted">Deliverable 2 · Tile-by-tile blueprint</p>
              <h2
                id="puzzle-blueprint-heading"
                className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1"
              >
                Tile specs, micro-captions &amp; alt text
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PUZZLE_TILES.map((tile) => {
                const capKey = `pz-cap-${tile.id}`;
                const altKey = `pz-alt-${tile.id}`;
                return (
                  <article key={`bp-${tile.id}`} className="border border-border bg-white p-5 space-y-4">
                    <div className="flex items-start gap-4">
                      <img
                        src={tile.igTileSrc}
                        alt=""
                        aria-hidden="true"
                        className="w-20 aspect-[4/5] object-cover border border-border shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-muted">
                          <span>{tile.indexLabel}</span>
                          <span className="text-ink tabular-nums">
                            R{tile.row}·C{tile.col} · Upload #{tile.uploadOrder}
                          </span>
                        </div>
                        <h3 className="font-editorial text-2xl font-normal text-ink leading-tight">
                          {tile.headline}
                        </h3>
                        <p className="text-xs text-muted font-light leading-relaxed">
                          {tile.subcopy}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-border text-xs">
                      <p className="text-muted font-light leading-relaxed">
                        <span className="font-mono text-ink">Focus: </span>
                        {tile.visualFocus}
                      </p>
                      <p className="text-muted font-light leading-relaxed">
                        <span className="font-mono text-ink">Bridge: </span>
                        {tile.bridgeElements}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border">
                      <button
                        type="button"
                        onClick={() => handleCopy(capKey, tile.microCaption)}
                        className="flex-1 min-h-[44px] px-3 rounded-full bg-ink text-white hover:opacity-88 text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        {copiedKey === capKey ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{copiedKey === capKey ? 'Copied caption' : 'Copy caption'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(altKey, tile.altText)}
                        className="min-h-[44px] px-3.5 rounded-full border border-border hover:border-ink text-xs text-ink inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>{copiedKey === altKey ? 'Copied alt' : 'Alt text'}</span>
                      </button>
                      <a
                        href={tile.igTileSrc}
                        download={`tangison-ig-tile-0${tile.tileNumber}.jpg`}
                        className="min-h-[44px] px-3.5 rounded-full border border-border hover:border-ink text-xs text-ink inline-flex items-center justify-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Tile</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 6. Deliverables 3 & 4: Rollout Rule & Pre-Publish Mobile QA Checklist */}
          <section
            aria-labelledby="puzzle-qa-heading"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-border"
          >
            <div className="lg:col-span-5 space-y-4">
              <div>
                <p className="text-xs font-mono text-muted">Deliverable 3 · Rollout plan</p>
                <h2 className="font-editorial text-3xl font-normal text-ink mt-1">
                  Publishing order
                </h2>
              </div>
              <div className="divide-y divide-border border-t border-b border-border text-xs leading-relaxed">
                <div className="py-4 space-y-1">
                  <p className="font-mono text-ink uppercase tracking-[0.06em]">Instagram 3×2</p>
                  <p className="text-muted font-light">{PUZZLE_PLATFORM_COPY.instagram.schedule}</p>
                </div>
                <div className="py-4 space-y-1">
                  <p className="font-mono text-ink uppercase tracking-[0.06em]">Grid protection</p>
                  <p className="text-muted font-light">
                    {PUZZLE_PLATFORM_COPY.instagram.gridProtection}
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <p className="font-mono text-ink uppercase tracking-[0.06em]">LinkedIn PDF</p>
                  <p className="text-muted font-light">
                    Upload <span className="font-mono text-ink">tangison-linkedin-carousel.pdf</span>{' '}
                    as a single Document post. Do not slice it into 6 separate updates.
                  </p>
                </div>
                <div className="py-4 space-y-1">
                  <p className="font-mono text-ink uppercase tracking-[0.06em]">Source blueprint</p>
                  <p className="text-muted font-light font-mono">{PUZZLE_ASSETS.blueprintMd}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-muted">Deliverable 4 · Mobile QA</p>
                  <h2
                    id="puzzle-qa-heading"
                    className="font-editorial text-3xl font-normal text-ink mt-1"
                  >
                    Pre-publish checklist
                  </h2>
                </div>
                <span className="text-xs font-mono text-muted tabular-nums">
                  {Object.values(checkedQaIds).filter(Boolean).length} / {PUZZLE_QA_CHECKLIST.length}
                </span>
              </div>

              <div className="divide-y divide-border border-t border-b border-border">
                {PUZZLE_QA_CHECKLIST.map((item) => {
                  const checked = Boolean(checkedQaIds[item.id]);
                  return (
                    <label
                      key={item.id}
                      className="flex items-start gap-3 py-3.5 min-h-[44px] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setCheckedQaIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                        className="mt-1 h-4 w-4 accent-[#1E2124] shrink-0"
                      />
                      <span className="space-y-0.5 text-xs">
                        <span className="block text-ink font-normal">
                          {item.area}. {item.check}
                        </span>
                        <span className="block text-muted font-light">{item.passCriteria}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* INTERACTIVE TEMPLATE BUILDER (for Carousel, LinkedIn, X Threads) */}
      {activeTab !== 'wall' && activeTab !== 'clients' && activeTab !== 'puzzle' && (
        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="w-full max-w-[600px] mx-auto lg:mx-0">
                <div
                  data-testid="social-preview-canvas"
                  className={`w-full ${aspectClass} overflow-hidden border border-border flex flex-col justify-between p-[7.5%] transition-colors duration-200`}
                  style={{
                    backgroundColor: themeTokens.bg,
                    color: themeTokens.fg,
                  }}
                >
                  <div
                    className="flex items-center justify-between gap-4 pb-3 border-b text-[11px] sm:text-xs font-mono"
                    style={{ borderColor: themeTokens.rule, color: themeTokens.muted }}
                  >
                    <span className="truncate">{kicker || 'The Tangison Studio'}</span>
                    <span className="shrink-0 tabular-nums">{indexLabel}</span>
                  </div>

                  {isWidePreview && selectedAsset.src ? (
                    <div className="flex-1 grid grid-cols-12 gap-5 items-center py-4 min-h-0">
                      <div className="col-span-7 flex flex-col justify-center gap-2.5 min-w-0">
                        <h2 className="font-editorial text-[clamp(22px,3vw,34px)] leading-[1.04] tracking-[-0.02em] font-normal">
                          {headline}
                        </h2>
                        <p
                          className="text-xs sm:text-[13px] font-light leading-relaxed line-clamp-4"
                          style={{ color: themeTokens.muted }}
                        >
                          {body}
                        </p>
                      </div>
                      <div className="col-span-5 h-full max-h-[210px] overflow-hidden relative">
                        <img
                          src={selectedAsset.src}
                          alt={selectedAsset.alt}
                          className="w-full h-full object-cover"
                          style={
                            selectedAsset.cropZoom
                              ? { transform: `scale(${selectedAsset.cropZoom})` }
                              : undefined
                          }
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col justify-between gap-4 py-4 sm:py-5 min-h-0">
                      <div className="space-y-2.5 sm:space-y-3">
                        <h2 className="font-editorial text-[clamp(26px,4vw,44px)] leading-[1.02] tracking-[-0.02em] font-normal">
                          {headline}
                        </h2>
                        <p
                          className="text-xs sm:text-sm font-light leading-relaxed max-w-[92%]"
                          style={{ color: themeTokens.muted }}
                        >
                          {body}
                        </p>
                      </div>

                      {selectedAsset.src && (
                        <div className="flex-1 min-h-[120px] overflow-hidden relative">
                          <img
                            src={selectedAsset.src}
                            alt={selectedAsset.alt}
                            className="w-full h-full object-cover"
                            style={
                              selectedAsset.cropZoom
                                ? { transform: `scale(${selectedAsset.cropZoom})` }
                                : undefined
                            }
                          />
                        </div>
                      )}
                    </div>
                  )}

                  <div
                    className="flex items-baseline justify-between gap-3 pt-3 border-t"
                    style={{ borderColor: themeTokens.rule }}
                  >
                    <span className="text-xs sm:text-[13px] font-normal truncate">
                      The Tangison Studio
                    </span>
                    <span
                      className="text-[10px] sm:text-[11px] font-mono truncate text-right"
                      style={{ color: themeTokens.accent }}
                    >
                      {footnote && footnote !== 'studio.tangison.com'
                        ? `${footnote} | studio.tangison.com`
                        : 'studio.tangison.com'}
                    </span>
                  </div>
                </div>

                {activeTab === 'carousel' && (
                  <div className="flex items-center justify-between gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => applyCarouselSlide(slideIndex - 1)}
                      aria-label="Previous carousel slide"
                      className="min-h-[44px] px-4 rounded-full border border-border bg-white text-ink hover:border-ink inline-flex items-center gap-1.5 text-sm font-light cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      <span>Prev</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      {FLAGSHIP_CAROUSEL_SLIDES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => applyCarouselSlide(idx)}
                          aria-label={`Select slide ${idx + 1}`}
                          className={`min-h-[36px] min-w-[36px] rounded-full text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                            idx === slideIndex
                              ? 'bg-ink text-white'
                              : 'text-muted hover:text-ink border border-transparent hover:border-border'
                          }`}
                        >
                          0{idx + 1}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => applyCarouselSlide(slideIndex + 1)}
                      aria-label="Next carousel slide"
                      className="min-h-[44px] px-4 rounded-full border border-border bg-white text-ink hover:border-ink inline-flex items-center gap-1.5 text-sm font-light cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {activeTab === 'linkedin' && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {LINKEDIN_POSTS.map((post) => (
                      <button
                        key={post.slug}
                        type="button"
                        onClick={() => applyLinkedInPreset(post.slug)}
                        className={`min-h-[40px] px-3.5 rounded-full text-xs border transition-colors cursor-pointer ${
                          selectedLinkedInSlug === post.slug
                            ? 'border-ink bg-ink text-white'
                            : 'border-border bg-white text-ink hover:border-ink'
                        }`}
                      >
                        {post.title}
                      </button>
                    ))}
                  </div>
                )}

                {activeTab === 'threads' && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {TWEET_THREADS.map((thread) => (
                      <button
                        key={thread.slug}
                        type="button"
                        onClick={() => applyThreadPreset(thread.slug)}
                        className={`min-h-[40px] px-3.5 rounded-full text-xs border transition-colors cursor-pointer ${
                          selectedThreadSlug === thread.slug
                            ? 'border-ink bg-ink text-white'
                            : 'border-border bg-white text-ink hover:border-ink'
                        }`}
                      >
                        {thread.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 border border-border bg-white p-5 sm:p-6 space-y-6">
              <div className="space-y-2">
                <label className="block text-xs font-medium text-muted">Export format</label>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(SOCIAL_DIMENSIONS) as SocialAspect[]).map((key) => {
                    const active = aspect === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setAspect(key)}
                        className={`min-h-[44px] px-2 rounded-md border text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-ink bg-ink text-white'
                            : 'border-border bg-white text-ink hover:border-ink'
                        }`}
                      >
                        {SOCIAL_DIMENSIONS[key].label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-muted font-light">{dim.hint}</p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium text-muted">Background colour</label>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(SOCIAL_THEME_STYLES) as SocialTheme[]).map((key) => {
                    const t = SOCIAL_THEME_STYLES[key];
                    const active = theme === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setTheme(key)}
                        className={`min-h-[44px] px-2.5 rounded-md border text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'border-ink ring-1 ring-ink font-medium text-ink'
                            : 'border-border text-muted hover:border-ink'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-border shrink-0"
                          style={{ backgroundColor: t.bg }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{t.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="social-asset-select"
                  className="flex items-center gap-1.5 text-xs font-medium text-muted"
                >
                  <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Visual asset</span>
                </label>
                <select
                  id="social-asset-select"
                  value={assetId}
                  onChange={(e) => setAssetId(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-md border border-border bg-white text-sm text-ink focus:outline-none focus:border-ink"
                >
                  {SOCIAL_ASSET_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3 pt-1 border-t border-border">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="social-kicker"
                      className="block text-xs font-medium text-muted mb-1"
                    >
                      Kicker
                    </label>
                    <input
                      id="social-kicker"
                      type="text"
                      value={kicker}
                      onChange={(e) => setKicker(e.target.value)}
                      className="w-full min-h-[40px] px-3 rounded-md border border-border bg-white text-xs text-ink focus:outline-none focus:border-ink"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="social-index"
                      className="block text-xs font-medium text-muted mb-1"
                    >
                      Marker
                    </label>
                    <input
                      id="social-index"
                      type="text"
                      value={indexLabel}
                      onChange={(e) => setIndexLabel(e.target.value)}
                      className="w-full min-h-[40px] px-3 rounded-md border border-border bg-white text-xs font-mono text-ink focus:outline-none focus:border-ink"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="social-headline"
                    className="block text-xs font-medium text-muted mb-1"
                  >
                    Headline (Radley 400)
                  </label>
                  <input
                    id="social-headline"
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-md border border-border bg-white text-sm text-ink focus:outline-none focus:border-ink"
                  />
                </div>

                <div>
                  <label
                    htmlFor="social-body"
                    className="block text-xs font-medium text-muted mb-1"
                  >
                    Supporting note (Plus Jakarta Sans)
                  </label>
                  <textarea
                    id="social-body"
                    rows={3}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    className="w-full px-3 py-2 rounded-md border border-border bg-white text-sm text-ink focus:outline-none focus:border-ink resize-y"
                  />
                </div>

                <div>
                  <label
                    htmlFor="social-footnote"
                    className="block text-xs font-medium text-muted mb-1"
                  >
                    Footer note
                  </label>
                  <input
                    id="social-footnote"
                    type="text"
                    value={footnote}
                    onChange={(e) => setFootnote(e.target.value)}
                    className="w-full min-h-[40px] px-3 rounded-md border border-border bg-white text-xs font-mono text-ink focus:outline-none focus:border-ink"
                  />
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={exporting}
                  data-testid="social-download-png"
                  className="w-full min-h-[48px] px-5 rounded-full bg-ink text-white hover:opacity-88 disabled:opacity-60 text-sm font-normal inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {exporting ? 'Rendering PNG…' : `Download PNG (${dim.width}×${dim.height})`}
                  </span>
                </button>
                {exportError && (
                  <p className="text-xs text-ink" role="alert">
                    {exportError}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Campaign Copy Library */}
          <section
            aria-labelledby="linkedin-library-heading"
            className="space-y-6 pt-6 border-t border-border"
          >
            <div>
              <p className="text-xs font-mono text-muted">linkedin/</p>
              <h2
                id="linkedin-library-heading"
                className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1"
              >
                LinkedIn campaign posts
              </h2>
              <p className="text-sm font-light text-muted mt-1.5 max-w-2xl">
                Plain, factual posts with archival studio collage plates. No emojis and no filler.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LINKEDIN_POSTS.map((post) => {
                const copyKey = `li-${post.slug}`;
                const copied = copiedKey === copyKey;
                return (
                  <article
                    key={post.slug}
                    className="flex flex-col border border-border bg-white overflow-hidden"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-border bg-white">
                      <img
                        src={post.imageSrc}
                        alt={`${post.title} brand plate`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="flex items-baseline justify-between gap-2 text-xs text-muted">
                          <span>{post.kicker}</span>
                          <span className="font-mono tabular-nums">{post.body.length} chars</span>
                        </div>
                        <h3 className="font-editorial text-2xl font-normal leading-tight text-ink">
                          {post.title}
                        </h3>
                        <p className="text-xs font-light text-muted leading-relaxed whitespace-pre-line line-clamp-6">
                          {post.body}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-border">
                        <button
                          type="button"
                          onClick={() => handleCopy(copyKey, post.body)}
                          className="flex-1 min-h-[44px] px-3 rounded-full border border-border hover:border-ink text-xs text-ink inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {copied ? (
                            <Check className="w-3.5 h-3.5 text-ink" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copied ? 'Copied' : 'Copy post'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('linkedin');
                            applyLinkedInPreset(post.slug);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="min-h-[44px] px-3.5 rounded-full bg-ink text-white hover:opacity-88 text-xs cursor-pointer"
                        >
                          Load
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section
            aria-labelledby="threads-library-heading"
            className="space-y-6 pt-6 border-t border-border"
          >
            <div>
              <p className="text-xs font-mono text-muted">tweets/</p>
              <h2
                id="threads-library-heading"
                className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1"
              >
                X / Twitter threads
              </h2>
              <p className="text-sm font-light text-muted mt-1.5 max-w-2xl">
                Five-post threads under 280 characters per tweet, written without emojis or hashtags.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TWEET_THREADS.map((thread) => {
                const copyKey = `tw-${thread.slug}`;
                const copied = copiedKey === copyKey;
                const joined = thread.tweets.join('\n\n---\n\n');
                return (
                  <article
                    key={thread.slug}
                    className="flex flex-col border border-border bg-white overflow-hidden"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border-b border-border bg-white">
                      <img
                        src={thread.imageSrc}
                        alt={`${thread.title} thread artwork`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-baseline justify-between gap-2 text-xs text-muted">
                          <span>{thread.kicker}</span>
                          <span className="font-mono tabular-nums">
                            {thread.tweets.length} tweets
                          </span>
                        </div>
                        <h3 className="font-editorial text-2xl font-normal leading-tight text-ink">
                          {thread.title}
                        </h3>
                        <ol className="space-y-2.5 divide-y divide-border">
                          {thread.tweets.slice(0, 3).map((tweet, idx) => (
                            <li
                              key={idx}
                              className="pt-2.5 first:pt-0 text-xs font-light text-muted leading-relaxed"
                            >
                              <span className="block">{tweet}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-border">
                        <button
                          type="button"
                          onClick={() => handleCopy(copyKey, joined)}
                          className="flex-1 min-h-[44px] px-3 rounded-full border border-border hover:border-ink text-xs text-ink inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          {copied ? (
                            <Check className="w-3.5 h-3.5 text-ink" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copied ? 'Copied' : 'Copy thread'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab('threads');
                            applyThreadPreset(thread.slug);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="min-h-[44px] px-3.5 rounded-full bg-ink text-white hover:opacity-88 text-xs cursor-pointer"
                        >
                          Load
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
