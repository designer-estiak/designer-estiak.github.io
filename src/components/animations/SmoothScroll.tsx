import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

let activeLenis: Lenis | null = null;

/**
 * Smoothly scrolls to a target element or selector using the active Lenis instance,
 * falling back cleanly to native scrolling when reduced motion is enabled.
 */
export function smoothScrollTo(
  target: string | HTMLElement,
  options?: { offset?: number; duration?: number }
): void {
  const element =
    typeof target === 'string'
      ? (document.getElementById(target.replace(/^#/, '')) ??
        (document.querySelector(target) as HTMLElement | null))
      : target;

  if (!element) return;

  if (activeLenis) {
    activeLenis.scrollTo(element, {
      offset: options?.offset ?? 0,
      duration: options?.duration ?? 1.15,
    });
    return;
  }

  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function SmoothScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      return undefined;
    }

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.1,
      anchors: true,
    });

    activeLenis = lenis;

    return () => {
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      lenis.destroy();
    };
  }, []);

  // Scroll to top cleanly when switching routes (e.g., #/ <-> #/admin)
  useEffect(() => {
    if (activeLenis) {
      activeLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}
