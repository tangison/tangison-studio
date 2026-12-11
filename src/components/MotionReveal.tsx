'use client';

import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';

export const STUDIO_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  mount?: boolean;
}

export const MotionReveal: React.FC<MotionRevealProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.5,
  y = 20,
  mount = false,
}) => {
  const reducedMotion = useReducedMotion();
  const effectiveY = reducedMotion ? 0 : y;
  const effectiveDuration = reducedMotion ? 0.18 : duration;

  if (mount) {
    return (
      <motion.div
        initial={{ opacity: 0, y: effectiveY }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: effectiveDuration, delay: reducedMotion ? 0 : delay, ease: STUDIO_EASE }}
        style={{ willChange: reducedMotion ? 'opacity' : 'transform, opacity' }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: effectiveY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: effectiveDuration, delay: reducedMotion ? 0 : delay, ease: STUDIO_EASE }}
      style={{ willChange: reducedMotion ? 'opacity' : 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface MotionStaggerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  amount?: number;
}

export const MotionStagger: React.FC<MotionStaggerProps> = ({
  children,
  className = '',
  staggerDelay = 0.06,
  delayChildren = 0,
  amount = 0.12,
}) => {
  const reducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reducedMotion ? 0 : staggerDelay,
        delayChildren: reducedMotion ? 0 : delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface MotionStaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
}

export const MotionStaggerItem: React.FC<MotionStaggerItemProps> = ({
  children,
  className = '',
  y = 18,
  duration = 0.45,
}) => {
  const reducedMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: reducedMotion ? { opacity: 0, y: 0 } : { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0.18 : duration,
        ease: STUDIO_EASE,
      },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      style={{ willChange: reducedMotion ? 'opacity' : 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
