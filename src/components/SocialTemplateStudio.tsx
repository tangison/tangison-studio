'use client';

import React, { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, Download, Image as ImageIcon } from 'lucide-react';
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

type StudioTab = 'carousel' | 'linkedin' | 'threads';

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
  const [activeTab, setActiveTab] = useState<StudioTab>('carousel');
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
    } else {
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

      // Background fill
      ctx.fillStyle = themeTokens.bg;
      ctx.fillRect(0, 0, w, h);

      // Top metadata hairline row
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
        // Two-column editorial split for 16:9 X cards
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
        drawRoundedRectPath(ctx, imgX, imgY, imgW, availH, 16);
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
          const imgTop = Math.max(cursorY + 20, contentTop + Math.round((footerRuleY - contentTop) * 0.42));
          const imgH = footerRuleY - imgTop - 28;
          if (imgH > 120) {
            ctx.save();
            drawRoundedRectPath(ctx, pad, imgTop, textW, imgH, 18);
            ctx.clip();
            drawImageCover(ctx, loadedImg, pad, imgTop, textW, imgH, selectedAsset.cropZoom ?? 1);
            ctx.restore();
          }
        }
      }

      // Footer rule + signoff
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
      ctx.fillText(footnote.trim() && footnote.trim() !== 'studio.tangison.com' ? `${footnote.trim()}  |  studio.tangison.com` : 'studio.tangison.com', w - pad, footerTextY);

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
    <div className="space-y-16">
      {/* Mode switcher */}
      <div className="border-b border-border flex flex-wrap items-center justify-between gap-4 pb-4">
        <div role="tablist" aria-label="Social campaign formats" className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'carousel', label: 'Carousel deck (5)' },
              { id: 'linkedin', label: 'LinkedIn posts (3)' },
              { id: 'threads', label: 'X threads (3)' },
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
          {dim.width} × {dim.height} px
        </p>
      </div>

      {/* Interactive Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Live Branded Post Canvas */}
        <div className="lg:col-span-7 space-y-4">
          <div className="w-full max-w-[600px] mx-auto lg:mx-0">
            <div
              data-testid="social-preview-canvas"
              className={`w-full ${aspectClass} rounded-2xl overflow-hidden border border-border flex flex-col justify-between p-[7.5%] transition-colors duration-200`}
              style={{
                backgroundColor: themeTokens.bg,
                color: themeTokens.fg,
              }}
            >
              {/* Top hairline row */}
              <div
                className="flex items-center justify-between gap-4 pb-3 border-b text-[11px] sm:text-xs font-mono"
                style={{ borderColor: themeTokens.rule, color: themeTokens.muted }}
              >
                <span className="truncate">{kicker || 'The Tangison Studio'}</span>
                <span className="shrink-0 tabular-nums">{indexLabel}</span>
              </div>

              {/* Center composition */}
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
                  <div className="col-span-5 h-full max-h-[210px] rounded-xl overflow-hidden relative">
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
                    <div className="flex-1 min-h-[120px] rounded-xl overflow-hidden relative">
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

              {/* Bottom hairline lockup */}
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
                  {footnote && footnote !== 'studio.tangison.com' ? `${footnote} | studio.tangison.com` : 'studio.tangison.com'}
                </span>
              </div>
            </div>

            {/* Carousel slide stepper when active */}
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

            {/* Quick preset pickers for LinkedIn / X */}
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

        {/* Right: Template Controls */}
        <div className="lg:col-span-5 rounded-2xl border border-border bg-white p-5 sm:p-6 space-y-6">
          {/* Format selector */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-muted">
              Export format
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(SOCIAL_DIMENSIONS) as SocialAspect[]).map((key) => {
                const active = aspect === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setAspect(key)}
                    className={`min-h-[44px] px-2 rounded-xl border text-xs transition-colors cursor-pointer ${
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
            <p className="text-[11px] text-muted font-light">
              {dim.hint}
            </p>
          </div>

          {/* Surface theme */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-muted">
              Brand surface
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(SOCIAL_THEME_STYLES) as SocialTheme[]).map((key) => {
                const t = SOCIAL_THEME_STYLES[key];
                const active = theme === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTheme(key)}
                    className={`min-h-[44px] px-2.5 rounded-xl border text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'border-ink ring-1 ring-ink font-medium text-ink'
                        : 'border-border text-muted hover:border-ink'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: t.bg }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asset selector */}
          <div className="space-y-2">
            <label htmlFor="social-asset-select" className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Visual asset</span>
            </label>
            <select
              id="social-asset-select"
              value={assetId}
              onChange={(e) => setAssetId(e.target.value)}
              className="w-full min-h-[44px] px-3 rounded-xl border border-border bg-white text-sm text-ink focus:outline-none focus:border-ink"
            >
              {SOCIAL_ASSET_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Editable text fields */}
          <div className="space-y-3 pt-1 border-t border-border">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="social-kicker" className="block text-xs font-medium text-muted mb-1">
                  Kicker
                </label>
                <input
                  id="social-kicker"
                  type="text"
                  value={kicker}
                  onChange={(e) => setKicker(e.target.value)}
                  className="w-full min-h-[40px] px-3 rounded-lg border border-border bg-white text-xs text-ink focus:outline-none focus:border-ink"
                />
              </div>
              <div>
                <label htmlFor="social-index" className="block text-xs font-medium text-muted mb-1">
                  Marker
                </label>
                <input
                  id="social-index"
                  type="text"
                  value={indexLabel}
                  onChange={(e) => setIndexLabel(e.target.value)}
                  className="w-full min-h-[40px] px-3 rounded-lg border border-border bg-white text-xs font-mono text-ink focus:outline-none focus:border-ink"
                />
              </div>
            </div>

            <div>
              <label htmlFor="social-headline" className="block text-xs font-medium text-muted mb-1">
                Headline (Radley 400)
              </label>
              <input
                id="social-headline"
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-lg border border-border bg-white text-sm text-ink focus:outline-none focus:border-ink"
              />
            </div>

            <div>
              <label htmlFor="social-body" className="block text-xs font-medium text-muted mb-1">
                Supporting note (Plus Jakarta Sans)
              </label>
              <textarea
                id="social-body"
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-white text-sm text-ink focus:outline-none focus:border-ink resize-y"
              />
            </div>

            <div>
              <label htmlFor="social-footnote" className="block text-xs font-medium text-muted mb-1">
                Footer note
              </label>
              <input
                id="social-footnote"
                type="text"
                value={footnote}
                onChange={(e) => setFootnote(e.target.value)}
                className="w-full min-h-[40px] px-3 rounded-lg border border-border bg-white text-xs font-mono text-ink focus:outline-none focus:border-ink"
              />
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={exporting}
              data-testid="social-download-png"
              className="w-full min-h-[48px] px-5 rounded-full bg-ink text-white hover:bg-ink disabled:opacity-60 text-sm font-normal inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>{exporting ? 'Rendering PNG…' : `Download PNG (${dim.width}×${dim.height})`}</span>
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
      <section aria-labelledby="linkedin-library-heading" className="space-y-6 pt-6 border-t border-border">
        <div>
          <p className="text-xs font-mono text-muted">linkedin/</p>
          <h2 id="linkedin-library-heading" className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1">
            LinkedIn campaign posts
          </h2>
          <p className="text-sm font-light text-muted mt-1.5 max-w-2xl">
            Plain, factual posts paired with our archival studio collage plates. Zero emojis and zero filler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LINKEDIN_POSTS.map((post) => {
            const copyKey = `li-${post.slug}`;
            const copied = copiedKey === copyKey;
            return (
              <article
                key={post.slug}
                className="flex flex-col rounded-2xl border border-border bg-white overflow-hidden"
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
                      {copied ? <Check className="w-3.5 h-3.5 text-ink" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy post'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('linkedin');
                        applyLinkedInPreset(post.slug);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="min-h-[44px] px-3.5 rounded-full bg-ink text-white hover:bg-ink text-xs cursor-pointer"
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

      <section aria-labelledby="threads-library-heading" className="space-y-6 pt-6 border-t border-border">
        <div>
          <p className="text-xs font-mono text-muted">tweets/</p>
          <h2 id="threads-library-heading" className="font-editorial text-3xl sm:text-4xl font-normal text-ink mt-1">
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
                className="flex flex-col rounded-2xl border border-border bg-white overflow-hidden"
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
                      <span className="font-mono tabular-nums">{thread.tweets.length} tweets</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-normal leading-tight text-ink">
                      {thread.title}
                    </h3>
                    <ol className="space-y-2.5 divide-y divide-border">
                      {thread.tweets.slice(0, 3).map((tweet, idx) => (
                        <li key={idx} className="pt-2.5 first:pt-0 text-xs font-light text-muted leading-relaxed">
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
                      {copied ? <Check className="w-3.5 h-3.5 text-ink" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy thread'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('threads');
                        applyThreadPreset(thread.slug);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="min-h-[44px] px-3.5 rounded-full bg-ink text-white hover:bg-ink text-xs cursor-pointer"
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
  );
};
