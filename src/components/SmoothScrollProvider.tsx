'use client';

import { useEffect, useRef, useState, ReactNode } from 'react';
import { LenisContext } from '@/hooks/useLenis';
import type { LenisInstance } from '@/hooks/useLenis';

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export default function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [lenis, setLenis] = useState<LenisInstance | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let lenisInstance: LenisInstance | null = null;

    const initLenis = async () => {
      try {
        const Lenis = (await import('@studio-freight/lenis')).default;
        lenisInstance = new Lenis({
          lerp: 0.08,
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 2,
        }) as unknown as LenisInstance;

        setLenis(lenisInstance);

        const raf = (time: number) => {
          lenisInstance?.raf(time);
          rafRef.current = requestAnimationFrame(raf);
        };

        rafRef.current = requestAnimationFrame(raf);
      } catch (error) {
        console.warn('Lenis initialization failed, falling back to native scroll:', error);
      }
    };

    initLenis();

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      lenisInstance?.destroy();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      {children}
    </LenisContext.Provider>
  );
}
