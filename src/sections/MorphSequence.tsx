'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export default function MorphSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef(false);
  const lastFrameRef = useRef(-1);
  const progress = useScrollProgress(containerRef);
  const FRAME_COUNT = 77;

  useEffect(() => {
    if (loadedRef.current) return;
    const imgs: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/sequence-2/frame-${String(i).padStart(3, '0')}.jpg`;
      imgs.push(img);
    }
    imagesRef.current = imgs;
    loadedRef.current = true;
  }, []);

  const renderFrame = useCallback(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frameIndex = Math.min(
      Math.max(0, Math.floor(progress * (FRAME_COUNT - 1))),
      FRAME_COUNT - 1
    );

    if (frameIndex === lastFrameRef.current) return;
    lastFrameRef.current = frameIndex;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    }

    const img = imagesRef.current[frameIndex];
    if (img && img.complete && img.naturalWidth > 0) {
      const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
      const x = (rect.width - img.naturalWidth * scale) / 2;
      const y = (rect.height - img.naturalHeight * scale) / 2;
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
    }
  }, [progress]);

  useEffect(() => {
    let raf: number;
    const animate = () => {
      renderFrame();
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [renderFrame]);

  // Text overlay calculations
  const titleOpacity = progress < 0.2
    ? progress / 0.2
    : progress < 0.4
    ? 1
    : progress < 0.5
    ? 1 - (progress - 0.4) / 0.1
    : 0;

  const subtitleOpacity = progress >= 0.2 && progress < 0.5
    ? progress < 0.3 ? (progress - 0.2) / 0.1 : progress < 0.45 ? 1 : 1 - (progress - 0.45) / 0.05
    : 0;

  return (
    <div ref={containerRef} className="relative h-[350vh]">
      <div className="canvas-sequence-container" style={{ backgroundColor: '#651818' }}>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Anatomical bicep curl demonstration"
        />

        {/* Text Overlay */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
          <h2
            className="text-4xl md:text-5xl lg:text-7xl font-light text-white tracking-widest uppercase mb-6 transition-opacity"
            style={{ opacity: titleOpacity }}
          >
            Science Meets Strength
          </h2>
          <p
            className="text-lg text-white/60 max-w-md mx-auto transition-opacity"
            style={{ opacity: subtitleOpacity }}
          >
            Every rep engineered for maximum hypertrophy
          </p>
        </div>

        {/* Bottom gradient for transition to beige */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 z-20 pointer-events-none transition-opacity duration-1000"
          style={{
            background: `linear-gradient(to bottom, transparent, #afa08a)`,
            opacity: progress > 0.9 ? (progress - 0.9) / 0.1 : 0,
          }}
        />
      </div>
    </div>
  );
}
