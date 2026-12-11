'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { Check } from 'lucide-react';
import type { PricingTier } from '@/lib/site';
import { CollinsArrow } from './CollinsArrow';
import { STUDIO_EASE } from './MotionReveal';

interface PricingTiersGridProps {
  tiers: PricingTier[];
  compact?: boolean;
}

export const PricingTiersGrid: React.FC<PricingTiersGridProps> = ({
  tiers,
  compact = false,
}) => {
  const reducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.06,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: reducedMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0.18 : 0.45,
        ease: STUDIO_EASE,
      },
    },
  };

  const getSpanClass = (idx: number, total: number): string => {
    if (total === 5) {
      if (idx === 0) return 'md:col-span-2 lg:col-span-2';
      if (idx < 3) return 'lg:col-span-2';
      return 'lg:col-span-3';
    }
    return 'lg:col-span-2';
  };

  return (
    <motion.div
      data-testid="pricing-tiers-grid"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5"
    >
      {tiers.map((tier, idx) => {
        const isStarter = tier.id === 'sme-pack';
        return (
          <motion.article
            key={tier.id}
            id={tier.id}
            data-tier-id={tier.id}
            variants={cardVariants}
            className={`${getSpanClass(
              idx,
              tiers.length
            )} rounded-2xl bg-white p-6 flex flex-col justify-between gap-6 border transition-[transform,border-color,box-shadow] duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_14px_30px_rgba(20,7,0,0.06)] ${
              isStarter
                ? 'border-[#0f766e]/40 border-t-2 border-t-[#0f766e] hover:border-[#0f766e]'
                : 'border-[#e3e3dc] hover:border-[#0f766e]/50'
            }`}
          >
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  {tier.badge && (
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0f766e]">
                      {tier.badge}
                    </span>
                  )}
                  <p className="text-xs font-medium uppercase tracking-[0.08em] text-[#5e5855]">
                    {tier.cadence}
                  </p>
                </div>

                <h2 className="font-editorial text-xl font-medium text-[#140700] mt-2">
                  {tier.name}
                </h2>

                <p className="font-editorial text-2xl sm:text-[26px] font-semibold text-[#0f766e] mt-3 tabular-nums">
                  {tier.priceLabel}
                </p>

                <p className="text-sm text-[#5e5855] mt-2 leading-relaxed">{tier.summary}</p>
              </div>

              {!compact && (
                <ul className="space-y-2 pt-3 border-t border-[#e3e3dc] text-xs text-[#140700]/90">
                  {tier.deliverablesIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="w-3.5 h-3.5 text-[#0f766e] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <p className="text-xs text-[#5e5855] pt-2 border-t border-[#e3e3dc]/70">
                <span className="font-medium text-[#140700]">For:</span> {tier.idealFor}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#e3e3dc]">
              {!compact && (
                <dl className="space-y-1 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#5e5855]">Warranty</dt>
                    <dd className="font-medium text-[#140700] text-right">{tier.supportSla}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#5e5855]">Reviews</dt>
                    <dd className="font-medium text-[#140700] text-right">{tier.revisionRounds}</dd>
                  </div>
                </dl>
              )}

              <Link
                href={`/contact?tier=${tier.id}`}
                className={`collins-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full text-xs font-medium ${
                  isStarter
                    ? 'bg-[#0f766e] text-white hover:bg-[#115e59]'
                    : 'bg-[#140700] text-white hover:bg-[#0f766e]'
                }`}
              >
                <span>{tier.ctaLabel ?? 'Scope this tier'}</span>
                <CollinsArrow direction="right" className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.article>
        );
      })}
    </motion.div>
  );
};
