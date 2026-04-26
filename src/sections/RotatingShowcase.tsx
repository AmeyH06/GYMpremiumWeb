'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export default function RotatingShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef(false);
  const lastFrameRef = useRef(-1);
  const progress = useScrollProgress(containerRef);
  const FRAME_COUNT = 155;

  useEffect(() => {
    if (loadedRef.current) return;
    const imgs: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/sequence-3/frame-${String(i).padStart(3, '0')}.jpg`;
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

  const titleOpacity = progress < 0.25
    ? progress / 0.15
    : progress < 0.5
    ? 1
    : progress < 0.6
    ? 1 - (progress - 0.5) / 0.1
    : 0;

  const subtitleOpacity = progress >= 0.15 && progress < 0.55
    ? progress < 0.25 ? (progress - 0.15) / 0.1 : progress < 0.5 ? 1 : 1 - (progress - 0.5) / 0.05
    : 0;

  return (
    <div ref={containerRef} className="relative h-[300vh]">
      <div className="canvas-sequence-container" style={{ backgroundColor: '#6b6b6b' }}>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="360-degree anatomical figure rotation"
        />

        {/* Text Overlay */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
          <h2
            className="text-5xl md:text-6xl lg:text-8xl font-light text-white tracking-widest uppercase mb-6 drop-shadow-2xl"
            style={{ opacity: Math.min(1, titleOpacity) }}
          >
            The Human Machine
          </h2>
          <p
            className="text-white/60 text-lg max-w-lg drop-shadow-lg"
            style={{ opacity: Math.min(1, subtitleOpacity) }}
          >
            Every muscle. Every fiber. Engineered for performance.
          </p>
        </div>

        {/* Bottom gradient for transition to dark */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 z-20 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent, #050505)',
            opacity: progress > 0.85 ? (progress - 0.85) / 0.15 : 0,
          }}
        />
      </div>
    </div>
  );
}
