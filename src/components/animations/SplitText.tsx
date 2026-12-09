import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  highlightWord?: string;
  highlightClassName?: string;
}

export function SplitText({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
  highlightWord,
  highlightClassName = 'font-serif-editorial italic text-[#FF6B24] font-medium',
}: SplitTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');

  if (shouldReduceMotion) {
    return (
      <span className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, '');
          const isHighlight = highlightWord && clean.toLowerCase() === highlightWord.toLowerCase();
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <span className={isHighlight ? highlightClassName : undefined}>{word}</span>
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </span>
    );
  }

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '');
        const isHighlight = highlightWord && clean.toLowerCase() === highlightWord.toLowerCase();
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="inline-block overflow-hidden align-bottom">
              <motion.span
                className={`inline-block ${isHighlight ? highlightClassName : ''}`}
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.72,
                  delay: delay + idx * stagger,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </span>
  );
}
