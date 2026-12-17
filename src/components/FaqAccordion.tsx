'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqEntry } from '@/lib/site';

interface FaqAccordionProps {
  items: FaqEntry[];
  defaultOpenId?: string;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items, defaultOpenId }) => {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#d0d0c8] border-t border-b border-[#d0d0c8]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-trigger-${item.id}`;

        return (
          <div key={item.id} className="py-1">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <span className="font-editorial text-lg sm:text-xl font-normal text-[#140700] group-hover:text-[#0f766e] transition-colors duration-200 ease-[var(--ease-out)]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#5e5855] shrink-0 transition-transform duration-200 ease-[var(--ease-out)] ${
                  isOpen ? 'rotate-180 text-[#0f766e]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-[220ms] ease-[var(--ease-out)] motion-reduce:transition-opacity ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-5 pr-6 text-sm sm:text-base font-light text-[#5e5855] leading-relaxed">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
