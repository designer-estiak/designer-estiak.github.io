import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const ring = ringRef.current;
    if (!ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      ring.style.opacity = '1';
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, [role="button"], input, textarea, select'));
      ring.dataset.active = interactive ? 'true' : 'false';
    };

    const onLeave = () => {
      ring.style.opacity = '0';
    };

    const animate = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      ring.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      data-active="false"
      className="pointer-events-none fixed left-0 top-0 z-40 hidden h-7 w-7 rounded-full border border-[#FF6B24]/45 opacity-0 transition-[width,height,border-color,opacity] duration-200 md:block data-[active=true]:h-10 data-[active=true]:w-10 data-[active=true]:border-[#FF6B24]"
    />
  );
}
