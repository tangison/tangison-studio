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
  variant?: 'light' | 'ink';
}

export const PricingTiersGrid: React.FC<PricingTiersGridProps> = ({
  tiers,
  compact = false,
  variant = 'light',
}) => {
  const reducedMotion = useReducedMotion();
  const isInk = variant === 'ink';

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

  const cardSurface = isInk
    ? 'bg-ink border-white/15 hover:border-white/45 text-white'
    : 'bg-surface-soft border-border hover:border-ink text-ink';
  const mutedText = isInk ? 'text-muted-on-ink' : 'text-muted';
  const dividerClass = isInk ? 'border-white/15' : 'border-border';
  const primaryBtn = isInk
    ? 'bg-white text-ink hover:opacity-88'
    : 'bg-ink text-white hover:opacity-88';
  const secondaryBtn = isInk
    ? 'bg-transparent text-white border border-white/25 hover:border-white'
    : 'bg-surface text-ink border border-border hover:border-ink';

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
            )} rounded-md p-6 flex flex-col justify-between gap-6 border transition-colors duration-250 ease-[var(--ease-studio)] ${cardSurface}`}
          >
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  {tier.badge && (
                    <span className={`text-[11px] font-mono uppercase tracking-[0.12em] ${isInk ? 'text-white' : 'text-ink'}`}>
                      {tier.badge}
                    </span>
                  )}
                  <p className={`text-xs font-mono uppercase tracking-[0.06em] ${mutedText}`}>
                    {tier.cadence}
                  </p>
                </div>

                <h2 className="font-editorial text-xl font-normal mt-2">
                  {tier.name}
                </h2>

                <p className="font-editorial text-2xl sm:text-[26px] font-normal mt-3 tabular-nums">
                  {tier.priceLabel}
                </p>

                <p className={`text-sm font-light mt-2 leading-relaxed ${mutedText}`}>{tier.summary}</p>
              </div>

              {!compact && (
                <ul className={`space-y-2 pt-3 border-t ${dividerClass} text-xs font-light`}>
                  {tier.deliverablesIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isInk ? 'text-white' : 'text-ink'}`}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <p className={`text-xs font-light pt-2 border-t ${dividerClass} ${mutedText}`}>
                <span className={`font-medium ${isInk ? 'text-white' : 'text-ink'}`}>For:</span> {tier.idealFor}
              </p>
            </div>

            <div className={`space-y-4 pt-4 border-t ${dividerClass}`}>
              {!compact && (
                <dl className="space-y-1 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className={mutedText}>Warranty</dt>
                    <dd className="font-medium text-right">{tier.supportSla}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className={mutedText}>Reviews</dt>
                    <dd className="font-medium text-right">{tier.revisionRounds}</dd>
                  </div>
                </dl>
              )}

              <Link
                href={`/contact?tier=${tier.id}`}
                className={`collins-btn w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full text-xs font-medium ${
                  isStarter ? primaryBtn : secondaryBtn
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
