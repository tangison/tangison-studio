'use client';

import React, { useState } from 'react';
import { ArrowRight, Download, Grid3X3, Layers, Loader2 } from 'lucide-react';
import {
  PUZZLE_ASSETS,
  PUZZLE_CANVAS,
  PUZZLE_PLATFORM_SPECS,
  PUZZLE_THEMES,
  PUZZLE_TILES,
  type PuzzleTheme,
  type PuzzleViewMode,
} from '@/content/puzzleGrid';

function resolveFont(cssVar: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  const val = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  return val || fallback;
}

function drawRoundedRect(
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

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  radius: number,
  alignTop = false
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, radius);
  ctx.clip();
  const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * scale;
  const dh = img.naturalHeight * scale;
  const dx = x + (w - dw) / 2;
  const dy = alignTop ? y : y + (h - dh) / 2;
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('PNG export failed.'));
    }, 'image/png');
  });
}

function drawGridBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cols: number,
  rows: number,
  lineColor: string
) {
  ctx.save();
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2;
  const stepX = w / (cols * 4);
  const stepY = h / (rows * 4);
  for (let x = stepX; x < w; x += stepX) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = stepY; y < h; y += stepY) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCrosshair(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
  ctx.stroke();
  ctx.restore();
}

function drawMasterBoardCanvas(
  mode: PuzzleViewMode,
  themeKey: PuzzleTheme,
  mobileImg: HTMLImageElement | null,
  desktopImg: HTMLImageElement | null
): HTMLCanvasElement {
  const palette = PUZZLE_THEMES[themeKey];
  const scale = 0.5;
  const tileW = PUZZLE_CANVAS.tileWidth * scale; // 540
  const tileH = PUZZLE_CANVAS.tileHeight * scale; // 675
  const cols = mode === 'grid' ? 3 : 6;
  const rows = mode === 'grid' ? 2 : 1;
  const width = cols * tileW;
  const height = rows * tileH;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable.');

  const serif = resolveFont('--font-radley', 'Georgia, serif');
  const sans = resolveFont('--font-jakarta', 'system-ui, sans-serif');
  const mono = resolveFont('--font-mono-code', 'ui-monospace, monospace');

  ctx.fillStyle = palette.tileBg;
  ctx.fillRect(0, 0, width, height);

  drawGridBackground(ctx, width, height, cols, rows, palette.gridLine);

  const pad = 42;
  const drawTileMeta = (c: number, r: number, label: string, sub: string) => {
    const x = c * tileW;
    const y = r * tileH;
    ctx.fillStyle = palette.muted;
    ctx.font = `500 13px ${mono}`;
    ctx.fillText(label.toUpperCase(), x + pad, y + 48);
    ctx.fillText(sub, x + pad, y + tileH - 36);
  };

  // Continuous flowing curve across row 0 (tiles 1-3)
  ctx.save();
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, tileH * 0.58);
  ctx.bezierCurveTo(
    tileW * 0.85,
    tileH * 0.58,
    tileW * 1.15,
    tileH * 0.34,
    tileW * 2.1,
    tileH * 0.48
  );
  ctx.bezierCurveTo(
    tileW * 2.55,
    tileH * 0.54,
    tileW * 2.8,
    tileH * 0.44,
    tileW * 3,
    tileH * 0.44
  );
  ctx.stroke();
  ctx.restore();

  // Tile 1: Statement (bridging cleanly into Tile 2)
  drawTileMeta(0, 0, 'The Tangison Studio', 'Windhoek, Namibia');
  ctx.fillStyle = palette.fg;
  ctx.font = `400 72px ${serif}`;
  ctx.fillText('Rethinking', pad, 290);
  ctx.fillText('the system', pad, 366);
  ctx.fillStyle = palette.muted;
  ctx.font = `300 20px ${sans}`;
  ctx.fillText('Identity, software, and search', pad, 426);
  ctx.fillText('built as one working file.', pad, 456);

  // Tile 2 & 3 seam: Mobile phone straddling tile 2 -> 3
  drawTileMeta(1, 0, 'Mobile first', '390px verified');
  drawTileMeta(2, 0, 'Architecture', 'Seamless delivery');

  const phoneW = 240;
  const phoneH = 440;
  const phoneX = tileW * 2 - phoneW / 2;
  const phoneY = 128;

  ctx.save();
  ctx.fillStyle = palette.deviceStroke;
  drawRoundedRect(ctx, phoneX, phoneY, phoneW, phoneH, 34);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, phoneX + 9, phoneY + 9, phoneW - 18, phoneH - 18, 26);
  ctx.fill();
  if (mobileImg) {
    drawCover(ctx, mobileImg, phoneX + 9, phoneY + 9, phoneW - 18, phoneH - 18, 26, true);
  }
  ctx.fillStyle = palette.deviceStroke;
  drawRoundedRect(ctx, phoneX + phoneW / 2 - 34, phoneY + 18, 68, 14, 7);
  ctx.fill();
  ctx.restore();

  // Landscape tablet frame on Tile 3
  const tabW = 316;
  const tabH = 212;
  const tabX = tileW * 2 + 168;
  const tabY = 232;
  ctx.save();
  ctx.fillStyle = palette.deviceStroke;
  drawRoundedRect(ctx, tabX, tabY, tabW, tabH, 18);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, tabX + 8, tabY + 8, tabW - 16, tabH - 16, 12);
  ctx.fill();
  if (desktopImg) {
    drawCover(ctx, desktopImg, tabX + 8, tabY + 8, tabW - 16, tabH - 16, 12, true);
  }
  ctx.restore();

  ctx.fillStyle = palette.fg;
  ctx.font = `400 22px ${sans}`;
  ctx.fillText('Seamless architecture', tileW * 2 + 168, tabY + tabH + 46);
  drawCrosshair(ctx, tileW * 2 + 64, 118, 14, palette.border);
  drawCrosshair(ctx, tileW * 2 + 340, 560, 14, palette.border);

  // Row 2 positions (either row 1 cols 0-2 in grid, or row 0 cols 3-5 in strip)
  const t4 = mode === 'grid' ? { c: 0, r: 1 } : { c: 3, r: 0 };
  const t5 = mode === 'grid' ? { c: 1, r: 1 } : { c: 4, r: 0 };
  const t6 = mode === 'grid' ? { c: 2, r: 1 } : { c: 5, r: 0 };

  // Subtle connecting baseline across tiles 4-6
  const baseRowY = t4.r * tileH + tileH * 0.62;
  ctx.save();
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(t4.c * tileW, baseRowY);
  ctx.lineTo((t6.c + 1) * tileW, baseRowY);
  ctx.stroke();
  ctx.restore();

  // Tile 4: Process
  const x4 = t4.c * tileW;
  const y4 = t4.r * tileH;
  drawTileMeta(t4.c, t4.r, 'Process', 'Brief to handover');
  ctx.fillStyle = palette.fg;
  ctx.font = `400 50px ${serif}`;
  ctx.fillText('Grid and', x4 + pad, y4 + 210);
  ctx.fillText('type discipline', x4 + pad, y4 + 266);
  const steps = ['Discovery and scope', 'Editorial grid & type', 'Build and QA at 390px', 'Handover and schema'];
  ctx.font = `300 19px ${sans}`;
  steps.forEach((step, idx) => {
    const sy = y4 + 344 + idx * 46;
    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x4 + pad, sy + 14);
    ctx.lineTo(x4 + tileW - pad, sy + 14);
    ctx.stroke();
    ctx.fillStyle = idx === 0 ? palette.accent : palette.muted;
    ctx.fillRect(x4 + pad, sy - 9, 8, 8);
    ctx.fillStyle = palette.fg;
    ctx.fillText(step, x4 + pad + 20, sy);
  });

  // Tile 5: Verified archive proof
  const x5 = t5.c * tileW;
  const y5 = t5.r * tileH;
  drawTileMeta(t5.c, t5.r, 'Archive scope', 'Verified records');
  ctx.fillStyle = palette.fg;
  ctx.font = `400 108px ${serif}`;
  ctx.fillText('29', x5 + pad, y5 + 240);
  ctx.font = `400 26px ${sans}`;
  ctx.fillText('Live client sites', x5 + pad, y5 + 286);
  ctx.fillStyle = palette.muted;
  ctx.font = `300 18px ${sans}`;
  ctx.fillText('Maintained across Namibia', x5 + pad, y5 + 318);

  const facts = [
    ['AA', 'Contrast verified'],
    ['100%', 'Client repo handover'],
    ['NA', 'CC/2026/10147'],
  ];
  facts.forEach(([stat, desc], i) => {
    const fy = y5 + 382 + i * 62;
    ctx.fillStyle = palette.cardBg;
    drawRoundedRect(ctx, x5 + pad, fy - 24, tileW - pad * 2, 48, 8);
    ctx.fill();
    ctx.fillStyle = palette.fg;
    ctx.font = `600 18px ${mono}`;
    ctx.fillText(stat, x5 + pad + 16, fy + 6);
    ctx.fillStyle = palette.muted;
    ctx.font = `300 18px ${sans}`;
    ctx.fillText(desc, x5 + pad + 92, fy + 6);
  });

  // Tile 6: Direct Outcome / CTA
  const x6 = t6.c * tileW;
  const y6 = t6.r * tileH;
  drawTileMeta(t6.c, t6.r, 'Outcome', 'studio.tangison.com');
  ctx.fillStyle = palette.fg;
  ctx.font = `400 64px ${serif}`;
  ctx.fillText('Building', x6 + pad, y6 + 266);
  ctx.fillText('what lasts.', x6 + pad, y6 + 336);
  ctx.fillStyle = palette.muted;
  ctx.font = `300 20px ${sans}`;
  ctx.fillText('Tangison Technologies CC', x6 + pad, y6 + 398);
  ctx.fillStyle = palette.accent;
  ctx.font = `500 18px ${mono}`;
  ctx.fillText('Explore case archive ->', x6 + pad, y6 + 474);

  // Subtle tile dividers on full board export
  ctx.save();
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = 1.5;
  for (let c = 1; c < cols; c++) {
    ctx.beginPath();
    ctx.moveTo(c * tileW, 0);
    ctx.lineTo(c * tileW, height);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    ctx.beginPath();
    ctx.moveTo(0, r * tileH);
    ctx.lineTo(width, r * tileH);
    ctx.stroke();
  }
  ctx.restore();

  return canvas;
}

export const PuzzleGridStudio: React.FC = () => {
  const [viewMode, setViewMode] = useState<PuzzleViewMode>('grid');
  const [theme, setTheme] = useState<PuzzleTheme>('paper');
  const [showSeams, setShowSeams] = useState(true);
  const [showUploadOrder, setShowUploadOrder] = useState(true);
  const [exportState, setExportState] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const palette = PUZZLE_THEMES[theme];

  const handleExportOverview = async () => {
    setExportState('overview');
    setErrorMsg(null);
    try {
      const [mob, desk] = await Promise.all([
        loadImg(PUZZLE_ASSETS.mobileCapture),
        loadImg(PUZZLE_ASSETS.desktopCapture),
      ]);
      const canvas = drawMasterBoardCanvas(viewMode, theme, mob, desk);
      const blob = await canvasToBlob(canvas);
      const name =
        viewMode === 'grid'
          ? `tangison-puzzle-overview-${theme}.png`
          : `tangison-linkedin-seamless-strip-${theme}.png`;
      downloadBlob(blob, name);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to export overview PNG.');
    } finally {
      setExportState(null);
    }
  };

  const handleExportTiles = async () => {
    setExportState('tiles');
    setErrorMsg(null);
    try {
      const [mob, desk] = await Promise.all([
        loadImg(PUZZLE_ASSETS.mobileCapture),
        loadImg(PUZZLE_ASSETS.desktopCapture),
      ]);
      const master = drawMasterBoardCanvas(viewMode, theme, mob, desk);
      const sliceW = 540;
      const sliceH = 675;
      const outW = PUZZLE_CANVAS.tileWidth;
      const outH = PUZZLE_CANVAS.tileHeight;

      const sorted = [...PUZZLE_TILES].sort((a, b) => a.uploadStep - b.uploadStep);
      for (let i = 0; i < sorted.length; i++) {
        const tile = sorted[i];
        const sx = viewMode === 'grid' ? tile.col * sliceW : (tile.position - 1) * sliceW;
        const sy = viewMode === 'grid' ? tile.row * sliceH : 0;

        const sliceCanvas = document.createElement('canvas');
        sliceCanvas.width = outW;
        sliceCanvas.height = outH;
        const sctx = sliceCanvas.getContext('2d');
        if (!sctx) continue;
        sctx.drawImage(master, sx, sy, sliceW, sliceH, 0, 0, outW, outH);
        const blob = await canvasToBlob(sliceCanvas);
        const label =
          viewMode === 'grid'
            ? `tangison-ig-upload-${tile.uploadStep}-of-6-tile-${tile.position}.png`
            : `tangison-linkedin-slide-${tile.position}-of-6.png`;
        downloadBlob(blob, label);
        await new Promise((r) => setTimeout(r, 120));
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to export tile slices.');
    } finally {
      setExportState(null);
    }
  };

  const renderTileBadge = (position: number) => {
    if (!showUploadOrder) return null;
    const spec = PUZZLE_TILES.find((t) => t.position === position);
    if (!spec) return null;
    return (
      <span
        className="absolute top-2.5 right-2.5 z-30 px-2 py-0.5 text-[10px] font-mono tabular-nums border"
        style={{
          backgroundColor: palette.tileBg,
          color: palette.fg,
          borderColor: palette.border,
        }}
      >
        {viewMode === 'grid' ? `Post #${spec.uploadStep}` : `Slide ${spec.position}`}
      </span>
    );
  };

  const tileTopRowContent = (
    <div
      className="relative grid grid-cols-3 w-full"
      style={{
        backgroundColor: palette.tileBg,
        color: palette.fg,
      }}
    >
      {/* Continuous subtle Swiss grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(to right, ${palette.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${palette.gridLine} 1px, transparent 1px)`,
          backgroundSize: '8.333% 25%',
        }}
      />

      {/* Continuous flowing curve across tiles 1 -> 2 -> 3 */}
      <svg
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full z-10"
        aria-hidden="true"
      >
        <path
          d="M 0 290 C 340 290, 460 160, 840 240 C 1010 278, 1110 220, 1200 220"
          fill="none"
          stroke={palette.accent}
          strokeWidth="2"
        />
      </svg>

      {/* Mobile phone straddling seam between Tile 2 and Tile 3 */}
      <div
        className="pointer-events-none absolute z-20 left-[66.666%] top-[18%] -translate-x-1/2 w-[15.5%] aspect-[9/19] rounded-[18px] sm:rounded-[24px] p-[4px] sm:p-[6px] shadow-[0_18px_40px_rgba(0,0,0,0.16)]"
        style={{ backgroundColor: palette.deviceStroke }}
        aria-hidden="true"
      >
        <div className="w-full h-full rounded-[14px] sm:rounded-[18px] overflow-hidden bg-white relative">
          <img
            src={PUZZLE_ASSETS.mobileCapture}
            alt="Truly Tours Namibia mobile screen capture"
            className="w-full h-full object-cover object-top"
          />
          <div
            className="absolute top-1.5 left-1/2 -translate-x-1/2 w-[38%] h-[7px] rounded-full"
            style={{ backgroundColor: palette.deviceStroke }}
          />
        </div>
      </div>

      {/* Tile 1 */}
      <div
        className={`relative aspect-[4/5] p-4 sm:p-6 md:p-7 flex flex-col justify-between z-10 ${
          showSeams ? 'border-r' : ''
        }`}
        style={{ borderColor: palette.border }}
      >
        {renderTileBadge(1)}
        <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider" style={{ color: palette.muted }}>
          The Tangison Studio
        </p>
        <div className="relative z-20">
          <h3 className="font-editorial text-[clamp(24px,3.6vw,52px)] leading-[0.98] tracking-[-0.02em] font-normal whitespace-nowrap">
            Rethinking
            <br />
            the system
          </h3>
          <p className="mt-3 text-[11px] sm:text-xs font-light leading-relaxed max-w-[200px]" style={{ color: palette.muted }}>
            Identity, code, and search built as one working file.
          </p>
        </div>
        <p className="text-[10px] sm:text-[11px] font-mono" style={{ color: palette.muted }}>
          Windhoek, Namibia
        </p>
      </div>

      {/* Tile 2 */}
      <div
        className={`relative aspect-[4/5] p-4 sm:p-6 md:p-7 flex flex-col justify-between ${
          showSeams ? 'border-r' : ''
        }`}
        style={{ borderColor: palette.border }}
      >
        {renderTileBadge(2)}
        <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider" style={{ color: palette.muted }}>
          Mobile first
        </p>
        <div className="mt-auto">
          <p className="font-editorial text-[clamp(24px,3.4vw,46px)] leading-none" style={{ color: palette.fg }}>
            390px
          </p>
          <p className="mt-1 text-[10px] sm:text-xs font-light" style={{ color: palette.muted }}>
            Checked before launch
          </p>
        </div>
      </div>

      {/* Tile 3 */}
      <div className="relative aspect-[4/5] p-4 sm:p-6 md:p-7 flex flex-col justify-between overflow-hidden">
        {renderTileBadge(3)}
        <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider" style={{ color: palette.muted }}>
          Architecture
        </p>
        <div className="pl-[26%] sm:pl-[28%] my-auto">
          <div
            className="w-full aspect-[16/10] rounded-lg p-[3px] sm:p-[4px] shadow-[0_12px_28px_rgba(0,0,0,0.14)]"
            style={{ backgroundColor: palette.deviceStroke }}
          >
            <img
              src={PUZZLE_ASSETS.desktopCapture}
              alt="Oryx Institute web interface capture"
              className="w-full h-full object-cover object-top rounded-[5px] bg-white"
            />
          </div>
          <p className="mt-2.5 text-[10px] sm:text-xs font-normal" style={{ color: palette.fg }}>
            Seamless delivery
          </p>
        </div>
        <p className="text-[10px] sm:text-[11px] font-mono text-right" style={{ color: palette.muted }}>
          Web and brand
        </p>
      </div>
    </div>
  );

  const tileBottomRowContent = (
    <div
      className={`relative grid grid-cols-3 w-full ${viewMode === 'grid' && showSeams ? 'border-t' : ''}`}
      style={{
        backgroundColor: palette.tileBg,
        color: palette.fg,
        borderColor: palette.border,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(to right, ${palette.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${palette.gridLine} 1px, transparent 1px)`,
          backgroundSize: '8.333% 25%',
        }}
      />

      {/* Tile 4: Process */}
      <div
        className={`relative aspect-[4/5] p-4 sm:p-6 md:p-7 flex flex-col justify-between z-10 ${
          showSeams ? 'border-r' : ''
        }`}
        style={{ borderColor: palette.border }}
      >
        {renderTileBadge(4)}
        <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider" style={{ color: palette.muted }}>
          Process
        </p>
        <div className="space-y-2.5 sm:space-y-3 my-auto">
          <h3 className="font-editorial text-[clamp(20px,2.5vw,34px)] leading-[1.04] font-normal">
            Grid and type discipline
          </h3>
          <ul className="space-y-1.5 text-[10px] sm:text-xs font-light">
            {['Discovery and scope', 'Editorial grid & type', 'Build and QA at 390px', 'Handover and schema'].map(
              (item, idx) => (
                <li
                  key={item}
                  className="flex items-center gap-2 pb-1.5 border-b"
                  style={{ borderColor: palette.border }}
                >
                  <span
                    className="w-1.5 h-1.5 shrink-0"
                    style={{ backgroundColor: idx === 0 ? palette.accent : palette.muted }}
                  />
                  <span>{item}</span>
                </li>
              )
            )}
          </ul>
        </div>
        <p className="text-[10px] sm:text-[11px] font-mono" style={{ color: palette.muted }}>
          Brief to handover
        </p>
      </div>

      {/* Tile 5: Verified archive scope */}
      <div
        className={`relative aspect-[4/5] p-4 sm:p-6 md:p-7 flex flex-col justify-between z-10 ${
          showSeams ? 'border-r' : ''
        }`}
        style={{ borderColor: palette.border }}
      >
        {renderTileBadge(5)}
        <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider" style={{ color: palette.muted }}>
          Archive scope
        </p>
        <div className="space-y-2.5 sm:space-y-3 my-auto">
          <div>
            <p className="font-editorial text-[clamp(30px,4vw,58px)] leading-none tabular-nums">
              29
            </p>
            <p className="mt-1 text-[11px] sm:text-xs font-normal">Live client sites</p>
          </div>
          <div className="space-y-1.5">
            {[
              ['AA', 'Contrast verified'],
              ['100%', 'Client repo handover'],
              ['NA', 'CC/2026/10147'],
            ].map(([code, desc]) => (
              <div
                key={code}
                className="flex items-center gap-2.5 px-2.5 py-1.5 text-[10px] sm:text-[11px]"
                style={{ backgroundColor: palette.cardBg }}
              >
                <span className="font-mono font-semibold shrink-0">{code}</span>
                <span className="font-light truncate" style={{ color: palette.muted }}>
                  {desc}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-[10px] sm:text-[11px] font-mono" style={{ color: palette.muted }}>
          Verified records
        </p>
      </div>

      {/* Tile 6: Direct action */}
      <div className="relative aspect-[4/5] p-4 sm:p-6 md:p-7 flex flex-col justify-between z-10">
        {renderTileBadge(6)}
        <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider" style={{ color: palette.muted }}>
          Outcome
        </p>
        <div className="my-auto space-y-2.5 sm:space-y-3">
          <h3 className="font-editorial text-[clamp(24px,3.2vw,46px)] leading-[1.0] tracking-[-0.02em] font-normal">
            Building
            <br />
            what lasts.
          </h3>
          <p className="text-[11px] sm:text-xs font-light" style={{ color: palette.muted }}>
            Tangison Technologies CC
          </p>
          <p
            className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-medium pt-1"
            style={{ color: palette.accent }}
          >
            <span>Explore case archive</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </p>
        </div>
        <p className="text-[10px] sm:text-[11px] font-mono" style={{ color: palette.muted }}>
          studio.tangison.com
        </p>
      </div>
    </div>
  );

  return (
    <section
      aria-labelledby="puzzle-grid-heading"
      className="space-y-8 border-t border-b border-border py-12"
      data-testid="puzzle-grid-studio"
    >
      {/* Header + Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider text-muted">
            Seamless 6-tile system
          </p>
          <h2
            id="puzzle-grid-heading"
            className="font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.02em] leading-[1.06]"
          >
            6-Tile Puzzle Grid
          </h2>
          <p className="text-sm sm:text-base font-light text-muted leading-relaxed">
            One master artboard built for Instagram&apos;s 3×2 profile grid, flipped horizontally into a 6-slide LinkedIn PDF carousel, and exported un-sliced for Facebook albums and Google Business Profile.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            data-testid="puzzle-mode-grid"
            className={`min-h-[40px] px-4 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-ink text-white font-normal'
                : 'border border-border text-muted hover:border-ink hover:text-ink font-light'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Instagram 3×2 grid</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('strip')}
            data-testid="puzzle-mode-strip"
            className={`min-h-[40px] px-4 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer ${
              viewMode === 'strip'
                ? 'bg-ink text-white font-normal'
                : 'border border-border text-muted hover:border-ink hover:text-ink font-light'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>LinkedIn 6-slide strip</span>
          </button>
        </div>
      </div>

      {/* Theme + Guide Toggles + Export Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-3.5">
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
          <div className="inline-flex items-center gap-1.5">
            {(['paper', 'ink'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheme(t)}
                className={`min-h-[34px] px-3 text-xs border transition-colors cursor-pointer ${
                  theme === t
                    ? 'border-ink bg-ink text-white'
                    : 'border-border text-muted hover:border-ink hover:text-ink'
                }`}
              >
                {PUZZLE_THEMES[t].label}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-muted cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showSeams}
              onChange={(e) => setShowSeams(e.target.checked)}
              className="accent-ink"
            />
            <span>Show seam guides</span>
          </label>

          <label className="inline-flex items-center gap-2 text-xs text-muted cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showUploadOrder}
              onChange={(e) => setShowUploadOrder(e.target.checked)}
              className="accent-ink"
            />
            <span>{viewMode === 'grid' ? 'Show upload order (6 to 1)' : 'Show slide numbers'}</span>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={exportState !== null}
            onClick={handleExportOverview}
            className="min-h-[38px] px-4 text-xs font-medium border border-ink text-ink hover:bg-ink hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {exportState === 'overview' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{viewMode === 'grid' ? 'Download overview PNG' : 'Download strip PNG'}</span>
          </button>

          <button
            type="button"
            disabled={exportState !== null}
            onClick={handleExportTiles}
            className="min-h-[38px] px-4 text-xs font-medium bg-ink text-white hover:opacity-90 transition-opacity inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            {exportState === 'tiles' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{viewMode === 'grid' ? 'Export 6 IG tiles (1080×1350)' : 'Export 6 LinkedIn slides'}</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <p role="alert" className="text-xs text-ink border border-ink px-3 py-2 bg-surface">
          {errorMsg}
        </p>
      )}

      {/* Seamless Interactive Artboard */}
      <div className="w-full overflow-x-auto border border-border" style={{ backgroundColor: palette.bg }}>
        {viewMode === 'grid' ? (
          <div className="min-w-[680px] w-full">
            {tileTopRowContent}
            {tileBottomRowContent}
          </div>
        ) : (
          <div className="min-w-[1360px] grid grid-cols-2">
            <div className={showSeams ? 'border-r' : ''} style={{ borderColor: palette.border }}>
              {tileTopRowContent}
            </div>
            <div>{tileBottomRowContent}</div>
          </div>
        )}
      </div>

      <p className="text-xs font-mono text-muted flex flex-wrap items-center justify-between gap-2">
        <span>
          {viewMode === 'grid'
            ? `Master spec: ${PUZZLE_CANVAS.gridWidth} × ${PUZZLE_CANVAS.gridHeight} px (six 1080 × 1350 px 4:5 tiles)`
            : `Master spec: ${PUZZLE_CANVAS.stripWidth} × ${PUZZLE_CANVAS.stripHeight} px (six 1080 × 1350 px seamless slides)`}
        </span>
        <span>
          {viewMode === 'grid'
            ? 'Upload order on Instagram: Post #1 (bottom right) through Post #6 (top left)'
            : 'Scroll horizontally to inspect all 6 seamless LinkedIn slides'}
        </span>
      </p>

      {/* Four-Platform Adaptation Spec */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
        {PUZZLE_PLATFORM_SPECS.map((spec) => (
          <div key={spec.id} className="p-5 border-r border-b border-border space-y-2">
            <p className="text-xs font-mono text-muted">{spec.dimensions}</p>
            <h3 className="text-base font-medium text-ink">{spec.platform}</h3>
            <p className="text-xs text-ink font-normal">{spec.layout}</p>
            <p className="text-xs text-muted font-light leading-relaxed">{spec.guidance}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
