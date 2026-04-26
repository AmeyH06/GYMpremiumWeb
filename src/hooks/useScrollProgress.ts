'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface ScrollProgressOptions {
  clamp?: boolean;
}

export function useScrollProgress(
  ref: React.RefObject<HTMLElement | null>,
  options: ScrollProgressOptions = { clamp: true }
): number {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);

  const updateProgress = useCallback(() => {
    if (!ref.current) return;

    const element = ref.current;
    const rect = element.getBoundingClientRect();
    const elementTop = rect.top;
    const elementHeight = rect.height;
    const windowHeight = window.innerHeight;

    let raw = -elementTop / (elementHeight - windowHeight);

    if (options.clamp) {
      raw = Math.max(0, Math.min(1, raw));
    }

    setProgress(raw);
    rafRef.current = requestAnimationFrame(updateProgress);
  }, [ref, options.clamp]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(updateProgress);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateProgress]);

  return progress;
}
