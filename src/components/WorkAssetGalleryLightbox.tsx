'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { WorkAsset } from '@/lib/workManifest';

interface WorkAssetGalleryLightboxProps {
  clientName: string;
  assets: WorkAsset[];
}

export const WorkAssetGalleryLightbox: React.FC<WorkAssetGalleryLightboxProps> = ({
  clientName,
  assets,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastOpenedIdxRef = useRef<number>(0);

  useEffect(() => {
    if (activeIndex !== null) {
      lastOpenedIdxRef.current = activeIndex;
      window.requestAnimationFrame(() => closeBtnRef.current?.focus());
    } else {
      triggerRefs.current[lastOpenedIdxRef.current]?.focus();
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveIndex((idx) => (idx === null ? 0 : (idx + 1) % assets.length));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveIndex((idx) =>
          idx === null ? 0 : (idx - 1 + assets.length) % assets.length
        );
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, assets.length]);

  if (assets.length === 0) return null;

  const activeAsset = activeIndex !== null ? assets[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {assets.map((asset, idx) => (
          <button
            key={asset.path}
            ref={(el) => {
              triggerRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Open full preview ${idx + 1} of ${clientName}`}
            className="group relative aspect-[16/11] w-full rounded-xl overflow-hidden bg-[#1a130e] border border-white/12 hover:border-white/40 transition-colors duration-200 ease-[var(--ease-out)] cursor-pointer focus-visible:outline-2 focus-visible:outline-white text-left"
          >
            <Image
              src={asset.path}
              alt={`${clientName} production visual ${idx + 1}`}
              width={asset.width}
              height={asset.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
              loading="lazy"
              className="w-full h-full object-cover [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03] transition-transform duration-300 ease-[var(--ease-out)]"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/75 text-white text-[11px] font-medium opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 max-md:opacity-100 transition-opacity">
              <Expand className="w-3 h-3" aria-hidden="true" />
              <span>View full</span>
            </span>
          </button>
        ))}
      </div>

      {activeAsset && activeIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${clientName} asset lightbox`}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="flex items-center justify-between gap-4 max-w-[1280px] mx-auto w-full">
            <p className="text-xs sm:text-sm text-white/85 font-medium tabular-nums">
              {clientName} · Visual {activeIndex + 1} of {assets.length} ({activeAsset.width} ×{' '}
              {activeAsset.height})
            </p>
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close lightbox"
              onClick={() => setActiveIndex(null)}
              className="p-2.5 min-h-[44px] min-w-[44px] rounded-full bg-white/12 text-white hover:bg-white hover:text-[#140700] transition-colors cursor-pointer inline-flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 my-4 flex items-center justify-center min-h-0 max-w-[1280px] mx-auto w-full">
            <Image
              src={activeAsset.path}
              alt={`${clientName} full-size asset ${activeIndex + 1}`}
              width={activeAsset.width}
              height={activeAsset.height}
              sizes="95vw"
              priority
              className="max-h-[75dvh] w-auto max-w-full object-contain rounded-lg"
            />
          </div>

          {assets.length > 1 && (
            <div className="flex items-center justify-center gap-3 max-w-[1280px] mx-auto w-full">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + assets.length) % assets.length)
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full border border-white/25 text-xs font-medium text-white hover:bg-white hover:text-[#140700] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => setActiveIndex((activeIndex + 1) % assets.length)}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-full border border-white/25 text-xs font-medium text-white hover:bg-white hover:text-[#140700] transition-colors cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
};
