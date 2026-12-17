import React from 'react';
import Image from 'next/image';
import { getLogoSurfaceClasses } from '@/lib/studioLogic';
import type { WorkLogo } from '@/lib/workManifest';

interface ClientLogoMarkProps {
  name: string;
  logo: WorkLogo;
  size?: 'sm' | 'md' | 'lg';
  fillCell?: boolean;
  grayscaleOnRest?: boolean;
  decorative?: boolean;
}

export const ClientLogoMark: React.FC<ClientLogoMarkProps> = ({
  name,
  logo,
  size = 'md',
  fillCell = false,
  grayscaleOnRest = false,
  decorative = true,
}) => {
  const { surfaceClass } = getLogoSurfaceClasses(logo);

  const boxDims = fillCell
    ? 'w-full h-14 px-3.5 py-2.5'
    : size === 'sm'
    ? 'h-10 px-2.5 py-1.5 max-w-[140px]'
    : size === 'lg'
    ? 'h-14 px-4 py-2 max-w-[220px]'
    : 'h-12 px-3 py-1.5 max-w-[175px]';

  if (!logo.found || !logo.path) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg border px-3 py-1.5 text-xs font-semibold tracking-[-0.02em] bg-[#140700]/85 border-white/20 text-[#f8f8f7] ${
          fillCell ? 'w-full h-14' : ''
        } ${grayscaleOnRest ? 'opacity-80 group-hover:opacity-100 transition-opacity' : ''}`}
      >
        {name}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl border shrink-0 transition-[background-color,border-color,opacity] duration-200 ease-[var(--ease-out)] ${boxDims} ${surfaceClass}`}
    >
      <Image
        src={logo.path}
        alt={decorative ? '' : name}
        width={logo.width}
        height={logo.height}
        unoptimized={logo.type === 'svg'}
        className={`h-full w-auto max-w-full object-contain transition-[filter,opacity] duration-250 ease-[var(--ease-out)] ${
          grayscaleOnRest
            ? 'saturate-[0.2] contrast-[1.18] opacity-90 group-hover:saturate-100 group-hover:contrast-100 group-hover:opacity-100 group-focus-visible:saturate-100 group-focus-visible:contrast-100 group-focus-visible:opacity-100'
            : ''
        }`}
      />
    </span>
  );
};
