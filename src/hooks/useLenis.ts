'use client';

import { createContext, useContext } from 'react';

interface LenisInstance {
  scrollTo: (target: number | string | HTMLElement, options?: Record<string, unknown>) => void;
  on: (event: string, callback: (e: { scroll: number; velocity: number }) => void) => void;
  destroy: () => void;
  raf: (time: number) => void;
}

const LenisContext = createContext<LenisInstance | null>(null);

export function useLenis(): LenisInstance | null {
  return useContext(LenisContext);
}

export { LenisContext };
export type { LenisInstance };
