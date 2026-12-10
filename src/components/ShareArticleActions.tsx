'use client';

import React, { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { SITE_URL } from '@/lib/site';

interface ShareArticleActionsProps {
  slug: string;
  title: string;
}

export const ShareArticleActions: React.FC<ShareArticleActionsProps> = ({ slug, title }) => {
  const [copied, setCopied] = useState(false);
  const articleUrl = `${SITE_URL}/insights/${slug}`;
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy link to ${title}`}
        className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] hover:border-[#140700] transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#0f766e]" aria-hidden="true" />
            <span>Link copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Copy link</span>
          </>
        )}
      </button>
      <a
        href={linkedinHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full border border-[#d0d0c8] bg-white text-xs font-medium text-[#140700] hover:border-[#0f766e] hover:text-[#0f766e] transition-colors"
      >
        <span>Share on LinkedIn</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </div>
  );
};
