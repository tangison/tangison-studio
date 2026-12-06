import React from 'react';
import { TANGISON_CONTACT } from '../data/studioData';
import { CollinsArrow } from './CollinsArrow';
import type { AppRoute } from './Header';

interface NotFoundViewProps {
  attemptedPath?: string;
  onNavigate: (route: AppRoute) => void;
  onOpenInquiry: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({
  attemptedPath,
  onNavigate,
  onOpenInquiry,
}) => {
  return (
    <section className="bg-[#f8f8f7] text-[#140700] pt-28 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 md:px-12 min-h-[72vh] flex items-center">
      <div className="max-w-[760px] mx-auto w-full">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#0f766e]">
          Error 404 · Page Not Found
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl leading-[1.04] tracking-[-0.03em] font-medium mt-3">
          This route does not exist on The Tangison Studio.
        </h1>
        <p className="text-base text-[#5e5855] mt-5 max-w-xl leading-relaxed">
          {attemptedPath ? (
            <>
              We could not locate <code className="text-[#140700] font-medium">{attemptedPath}</code>.{' '}
            </>
          ) : null}
          It may have been moved or renamed during our site rebuild. Jump back to our flagship studio
          index or navigate directly to any active section below.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            className="collins-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#140700] text-[#f8f8f7] text-xs font-medium hover:bg-[#0d9488] cursor-pointer"
          >
            <span>Return Home</span>
            <CollinsArrow direction="right" className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'case-studies' })}
            className="collins-btn px-5 py-3 rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] hover:border-[#140700] cursor-pointer"
          >
            Our Work
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'programs' })}
            className="collins-btn px-5 py-3 rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] hover:border-[#140700] cursor-pointer"
          >
            Capabilities
          </button>
          <button
            type="button"
            onClick={onOpenInquiry}
            className="collins-btn px-5 py-3 rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] hover:border-[#140700] cursor-pointer"
          >
            Work with us
          </button>
        </div>

        <p className="text-xs text-[#5e5855] mt-10 pt-6 border-t border-[#d0d0c8]">
          Need assistance finding an archived case study or document? Email{' '}
          <a
            href={`mailto:${TANGISON_CONTACT.email}`}
            className="underline text-[#140700] hover:text-[#0d9488]"
          >
            {TANGISON_CONTACT.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
};
