import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface PreloaderProps {
  enabled: boolean;
  brandName: string;
}

const PRELOADER_SESSION_KEY = 'eh_intro_played_v1';

export function Preloader({ enabled, brandName }: PreloaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (!enabled || typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.location.hash.includes('/admin')) return false;
    return !window.sessionStorage.getItem(PRELOADER_SESSION_KEY);
  });

  useEffect(() => {
    if (!visible) return;
    if (shouldReduceMotion) {
      setVisible(false);
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    }, 1250);

    return () => window.clearTimeout(timer);
  }, [visible, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090807] overflow-hidden"
        >
          <motion.div
            className="pointer-events-none absolute h-72 w-72 rounded-full blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,107,36,0.28) 0%, rgba(201,74,28,0.12) 45%, transparent 72%)',
            }}
            initial={{ scale: 0.65, opacity: 0 }}
            animate={{ scale: 1.15, opacity: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center gap-4"
          >
            <div className="flex h-16 w-16 items-center justify-center border border-[#FF6B24]/40 bg-[#15100E]">
              <span className="font-serif-editorial italic text-2xl font-semibold tracking-wider text-[#F8F4F0]">
                EH
              </span>
            </div>
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.35em' }}
              animate={{ opacity: 1, letterSpacing: '0.24em' }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs font-medium uppercase text-[#A69A92]"
            >
              {brandName}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
