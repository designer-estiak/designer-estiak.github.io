import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface AuroraGlowProps {
  variant?: 'hero' | 'contact' | 'subtle';
  className?: string;
}

export function AuroraGlow({ variant = 'hero', className = '' }: AuroraGlowProps) {
  const shouldReduceMotion = useReducedMotion();

  if (variant === 'contact') {
    return (
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
        <motion.div
          className="absolute -bottom-36 left-1/2 -translate-x-1/2 h-[420px] w-[760px] rounded-full blur-[130px]"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 107, 36, 0.28) 0%, rgba(201, 74, 28, 0.14) 45%, rgba(9, 8, 7, 0) 75%)',
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.07, 1], opacity: [0.8, 1, 0.8] }
          }
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        className="absolute -left-24 top-1/4 h-[460px] w-[520px] rounded-full blur-[125px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 107, 36, 0.24) 0%, rgba(201, 74, 28, 0.14) 42%, rgba(9, 8, 7, 0) 72%)',
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 18, 0], y: [0, -14, 0], opacity: [0.85, 1, 0.85] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute right-0 bottom-0 h-[360px] w-[420px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(201, 74, 28, 0.12) 0%, rgba(9, 8, 7, 0) 70%)',
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -16, 0], y: [0, 12, 0] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}
