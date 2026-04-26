'use client';

import { useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

const WHATSAPP_URL = 'https://wa.me/9867234716?text=Hello, I\'d like to know more about membership plans / book a trial session.';

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(containerRef);

  const textOpacity = progress < 0.15
    ? Math.min(1, progress / 0.1)
    : progress < 0.5
    ? 1 - ((progress - 0.15) / 0.35) * 0.7
    : progress < 0.65
    ? 0.3 - ((progress - 0.5) / 0.15) * 0.3
    : 0;

  return (
    <div ref={containerRef} id="hero" className="relative h-[400vh]">
      <div className="canvas-sequence-container" style={{ backgroundColor: '#651818' }}>
        {/* Canvas Sequence */}
        <CanvasSequenceInner progress={progress} />

        {/* Overlay Content */}
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6"
          style={{ opacity: textOpacity, pointerEvents: textOpacity > 0.1 ? 'auto' : 'none' }}
        >
          <motion.p
            className="text-sm tracking-[0.3em] uppercase text-white/60 mb-6"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Premium Fitness Redefined
          </motion.p>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-9xl font-light tracking-widest uppercase text-white mb-8 max-w-5xl leading-tight"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.42, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Transform Your Body. Elevate Your Life.
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-white/70 max-w-xl mb-12"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.54, ease: [0.25, 0.1, 0.25, 1] }}
          >
            Elite training. World-class equipment. Unmatched results.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 pointer-events-auto"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.66, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <button
              onClick={() => document.getElementById('membership')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
              aria-label="Join our gym"
            >
              Join Now
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline"
              aria-label="Book a free trial session"
            >
              Free Trial
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp flex items-center gap-2 justify-center"
              aria-label="Contact us on WhatsApp"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </motion.div>
        </div>

        {/* Gradient overlay at bottom for transition */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 z-20 pointer-events-none"
          style={{
            background: `linear-gradient(to bottom, transparent, ${progress > 0.85 ? '#050505' : '#651818'})`,
            opacity: progress > 0.7 ? (progress - 0.7) / 0.3 : 0,
          }}
        />
      </div>
    </div>
  );
}

function CanvasSequenceInner({ progress }: { progress: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastFrameRef = useRef(-1);
  const FRAME_COUNT = 120;

  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/sequence-1/frame-${String(i).padStart(3, '0')}.jpg`;
      imgs.push(img);
    }
    imagesRef.current = imgs;
  }, []);

  const renderFrame = useCallback(() => {
    if (!canvasRef.current || !imagesRef.current.length) return;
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

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      role="img"
      aria-label="Premium dumbbell rolling showcase"
    />
  );
}
