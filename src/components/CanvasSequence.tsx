'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useImagePreloader } from '@/hooks/useImagePreloader';
import { useScrollProgress } from '@/hooks/useScrollProgress';

interface CanvasSequenceProps {
  sequencePath: string;
  frameCount: number;
  className?: string;
  backgroundColor?: string;
  children?: React.ReactNode;
  scrollHeight?: string;
}

export default function CanvasSequence({
  sequencePath,
  frameCount,
  className = '',
  backgroundColor = '#050505',
  children,
  scrollHeight = 'h-[400vh]',
}: CanvasSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(-1);
  const { images, loaded } = useImagePreloader(sequencePath, frameCount);
  const progress = useScrollProgress(containerRef);

  const renderFrame = useCallback(() => {
    if (!canvasRef.current || !images.length) return;

    const frameIndex = Math.min(
      Math.max(0, Math.floor(progress * (frameCount - 1))),
      frameCount - 1
    );

    if (frameIndex === lastFrameRef.current) return;
    lastFrameRef.current = frameIndex;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    }

    const img = images[frameIndex];
    if (img && img.complete && img.naturalWidth > 0) {
      const scale = Math.max(rect.width / img.naturalWidth, rect.height / img.naturalHeight);
      const x = (rect.width - img.naturalWidth * scale) / 2;
      const y = (rect.height - img.naturalHeight * scale) / 2;

      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale);
    }
  }, [images, progress, frameCount]);

  useEffect(() => {
    const animate = () => {
      renderFrame();
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [renderFrame]);

  return (
    <div ref={containerRef} className={`relative ${scrollHeight} ${className}`}>
      <div
        className="canvas-sequence-container"
        style={{ backgroundColor }}
      >
        <canvas
          ref={canvasRef}
          className="canvas-sequence-canvas"
          role="img"
          aria-label="Animated product showcase"
        />

        {!loaded && (
          <div
            className="absolute inset-0 flex items-center justify-center z-20"
            style={{ backgroundColor }}
          >
            <div className="spinner" />
          </div>
        )}

        {children && (
          <div className="absolute inset-0 z-10">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
